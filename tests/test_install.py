"""Run with the Python environment containing FreeHand."""
import os
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from freehand import server, session, ui, usercommands

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / 'skills'


class Installation(unittest.TestCase):
    def test_commands(self):
        with TemporaryDirectory(prefix='skill home ') as tmp, patch.dict(os.environ, {'FREEHAND_HOME': tmp}):
            home = Path(tmp)
            dest = home / 'skills'
            dest.mkdir()
            old = dest / 'formal-verification'
            old.symlink_to(SKILLS / old.name)
            for _ in range(2):
                subprocess.run([ROOT / 'install.sh'], cwd=home, check=True)
            self.assertFalse(old.is_symlink())
            expected = {f.parent.name for f in SKILLS.glob('*/SKILL.md')}
            reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
            commands = usercommands.available(home, project=False, taken=reserved)
            self.assertEqual({c['name'] for c in commands if c['kind'] == 'skill'}, expected)
            context = session.context_block(home, project=False, mcp_names=[])
            for name in sorted(expected):
                with self.subTest(skill=name):
                    path = dest / name / 'SKILL.md'
                    self.assertEqual(path.resolve(strict=True), SKILLS / name / 'SKILL.md')
                    self.assertEqual(str(path) in context, name == 'poteto-mode')
                    message = usercommands.expand(home, f'/{name} example task', project=False, taken=reserved)
                    self.assertIn(str(path), message)
                    self.assertTrue(message.endswith('example task'))

    def test_collision(self):
        with TemporaryDirectory() as tmp:
            dest = Path(tmp)
            conflict = dest / 'tdd'
            conflict.write_text('user content')
            result = subprocess.run([ROOT / 'install.sh', dest], capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(list(dest.iterdir()), [conflict])
            self.assertEqual(conflict.read_text(), 'user content')
