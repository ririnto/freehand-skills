"""Exercise the released CLI with disposable profiles and no provider credentials."""

from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from threading import Thread
import unittest
from unittest.mock import patch

from freehand import session

ROOT = Path(__file__).resolve().parents[1]
FREEHAND = Path(sys.executable).with_name('freehand')


class Discovery(unittest.TestCase):
    def setUp(self):
        home = Path(self.enterContext(TemporaryDirectory(prefix='skill home '))).resolve()
        self.project = home / 'project'
        self.project.mkdir()
        self.enterContext(patch.dict(os.environ, {'HOME': str(home), 'PATH': os.defpath}, clear=True))
        self.profile = home / 'profile'

    def cli(self, *args):
        result = subprocess.run([FREEHAND, *args], cwd=self.project, timeout=30,
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

    def discovered(self):
        paths = (Path(line.strip()) for line in self.cli('skills').splitlines())
        return {file for file in paths if file.is_absolute() and file.name == 'SKILL.md'}

    def test_default_install_and_removal(self):
        dest = Path.home() / '.freehand/skills'
        install = ROOT / 'install.sh'
        subprocess.run([install], cwd=self.project, check=True)
        expected = {dest / f.parent.name / f.name for f in (ROOT / 'skills').glob('*/SKILL.md')}
        self.assertTrue(expected)
        self.assertEqual(self.discovered(), expected)
        subprocess.run([install, '--uninstall'], cwd=self.project, check=True)
        self.assertFalse(self.discovered())

    def test_trust_and_precedence(self):
        shared = Path.home() / '.agents/skills'
        local = self.project / '.agents/skills'
        override = self.project / '.freehand/skills'
        for dest in [shared, local, override]:
            dest.mkdir(parents=True)
            (dest / 'tdd').symlink_to(ROOT / 'skills/tdd')
        self.assertEqual(self.discovered(), {shared / 'tdd/SKILL.md'})
        os.environ['FREEHAND_HOME'] = str(self.profile)
        session.set_trust(self.project, False)
        self.assertFalse(self.discovered())
        subprocess.run([ROOT / 'install.sh'], cwd=self.project, check=True)
        user = self.profile / 'skills/tdd/SKILL.md'
        untrusted = self.discovered()
        self.assertIn(user, untrusted)
        session.set_trust(self.project, True)
        self.assertEqual(self.discovered(), untrusted - {user} | {override / 'tdd/SKILL.md'})
        (override / 'tdd').unlink()
        self.assertEqual(self.discovered(), untrusted - {user} | {local / 'tdd/SKILL.md'})

    def test_headless_invocation(self):
        os.environ.update(FREEHAND_HOME=str(self.profile), FIXTURE_KEY='offline')
        subprocess.run([ROOT / 'install.sh'], cwd=self.project, check=True)
        requests = []

        class Receiver(BaseHTTPRequestHandler):
            def do_POST(self):
                request = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
                requests.append(request['messages'][-1]['content'])
                self.send_response(200)
                self.send_header('Content-Type', 'text/event-stream')
                self.end_headers()
                self.wfile.write(b'data: {"choices":[{"delta":{"content":"ok"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n')

        server = self.enterContext(HTTPServer(('127.0.0.1', 0), Receiver))
        thread = Thread(target=server.serve_forever)
        thread.start()
        self.addCleanup(thread.join)
        self.addCleanup(server.shutdown)
        args = ['--provider', 'openai-chat', '--api-base', f'http://127.0.0.1:{server.server_port}/v1',
                '--api-key-env', 'FIXTURE_KEY', '--model', 'fixture', '-p']
        self.cli(*args, '/poteto-mode review with /arena and `/how`')
        skills = self.profile / 'skills'
        self.assertIn(str(skills / 'poteto-mode/SKILL.md'), requests[-1])
        self.assertIn(str(skills / 'arena/SKILL.md'), requests[-1])
        self.assertNotIn(str(skills / 'how/SKILL.md'), requests[-1])
        session_id = self.cli('sessions').split()[0]
        commands = self.profile / 'commands'
        commands.mkdir()
        (commands / 'poteto-mode.md').write_text('local: $ARGUMENTS')
        self.cli('--resume', session_id, '-p', '/poteto-mode verify')
        self.assertIn('local: verify', requests[-1])
        self.assertNotIn(str(skills / 'poteto-mode/SKILL.md'), requests[-1])
        history = self.cli('sessions', 'export', session_id)
        self.assertIn('review with /arena', history)
        self.assertIn('local: verify', history)
        self.cli('trace', session_id, '--verify')
