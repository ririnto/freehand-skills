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
            gone = dest / 'missing skill'
            gone.symlink_to(SKILLS / gone.name)
            hidden = dest / '.missing skill'
            hidden.symlink_to('../missing target')
            local_file = dest / 'notes.txt'
            local_file.write_text('keep')
            live = dest / 'live link'
            live.symlink_to(local_file.name)
            for _ in range(2):
                subprocess.run([ROOT / 'install.sh'], cwd=home, check=True)
            self.assertFalse(gone.is_symlink())
            self.assertTrue(hidden.is_symlink())
            self.assertTrue(live.is_symlink())
            self.assertEqual(local_file.read_text(), 'keep')
            expected = {f.parent.name for f in SKILLS.glob('*/SKILL.md')}
            reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
            commands = usercommands.available(home, project=False, taken=reserved)
            self.assertEqual({c['name'] for c in commands if c['kind'] == 'skill'}, expected)
            context = session.context_block(home, project=False, mcp_names=[])
            for name in sorted(expected):
                with self.subTest(skill=name):
                    path = dest / name / 'SKILL.md'
                    self.assertEqual(path.resolve(strict=True), SKILLS / name / 'SKILL.md')
                    header = session.front_matter(path.read_text())
                    self.assertEqual(header['name'], name)
                    self.assertTrue(header['description'])
                    self.assertEqual(str(path) in context, header.get('disable-model-invocation') != 'true')
                    message = usercommands.expand(home, f'/{name} example task', project=False, taken=reserved)
                    self.assertIn(str(path), message)
                    self.assertTrue(message.endswith('example task'))

    def test_installed_skills_include_their_own_support_files(self):
        with TemporaryDirectory() as tmp, patch.dict(os.environ, {'FREEHAND_HOME': tmp}):
            home = Path(tmp)
            subprocess.run([ROOT / 'install.sh'], cwd=home, check=True)
            paths = (
                'no-comments/references/comment-sicko.md',
                'development/playbooks/bug-fix.md',
                'development/references/project-changes.md',
                'development/assets/nodejs/oxlint.config.sample.ts',
                'development/assets/markdown/rules/prose-format.ts',
                'development/assets/markdown/rules/no-box-drawing.ts',
                'poteto-mode/playbooks/bug-fix.md',
                'diagnosing-bugs/scripts/hitl-loop.template.sh',
                'wizard/template.sh',
            )
            for relative in paths:
                with self.subTest(file=relative):
                    path = home / 'skills' / relative
                    self.assertEqual(path.resolve(strict=True), SKILLS / relative)
            self.assertTrue(os.access(home / 'skills/show-me-your-work/scripts/log.sh', os.X_OK))

    def test_installer_proofs_are_local_to_this_trusted_checkout(self):
        reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
        with TemporaryDirectory() as tmp, patch.dict(os.environ, {'FREEHAND_HOME': tmp}):
            subprocess.run([ROOT / 'install.sh'], check=True)
            name = '/formal-verification'
            self.assertIsNone(usercommands.expand(ROOT, name, project=False, taken=reserved))
            message = usercommands.expand(ROOT, name, project=True, taken=reserved)
            local = ROOT / '.freehand/skills/formal-verification/SKILL.md'
            self.assertIn(str(local), message)

    def test_installer_preserves_the_targets_formal_verification_skill(self):
        with TemporaryDirectory() as tmp:
            dest = Path(tmp)
            local = dest / 'formal-verification'
            local.mkdir()
            skill = local / 'SKILL.md'
            skill.write_text('project verification')
            subprocess.run([ROOT / 'install.sh', dest], check=True)
            self.assertEqual(skill.read_text(), 'project verification')
            self.assertTrue((dest / 'poteto-mode').is_symlink())
            owned = dest / 'custom skill'
            owned.symlink_to(dest / 'formal-verification')
            missing = dest / 'missing skill'
            missing.symlink_to('missing target')
            subprocess.run([ROOT / 'install.sh', dest], check=True)
            self.assertEqual(owned.readlink(), dest / 'formal-verification')
            self.assertTrue(missing.is_symlink())
            for _ in range(2):
                subprocess.run([ROOT / 'install.sh', '--uninstall', dest], check=True)
            self.assertEqual(set(dest.iterdir()), {owned, missing, local})
            self.assertEqual(skill.read_text(), 'project verification')

    def test_installer_repoints_existing_links_without_touching_their_targets(self):
        with TemporaryDirectory(prefix='skill checkout ') as tmp:
            home = Path(tmp)
            old = home / 'prior checkout' / 'poteto-mode'
            old.mkdir(parents=True)
            prior = old / 'SKILL.md'
            prior.write_text('previous skill')
            dest = home / 'skills'
            dest.mkdir()
            link = dest / old.name
            link.symlink_to(old)
            subprocess.run([ROOT / 'install.sh', dest], check=True)
            self.assertEqual(link.readlink(), SKILLS / old.name)
            self.assertEqual(prior.read_text(), 'previous skill')
            self.assertFalse((old / old.name).exists())

    def test_relative_install_destination_ignores_cdpath(self):
        with TemporaryDirectory() as tmp:
            home = Path(tmp)
            elsewhere = home / 'elsewhere'
            other_skills = elsewhere / 'skills'
            other_skills.mkdir(parents=True)
            with patch.dict(os.environ, {'CDPATH': str(elsewhere)}):
                subprocess.run([ROOT / 'install.sh', 'skills'], cwd=home, check=True)
            self.assertEqual((home / 'skills/poteto-mode').readlink(), SKILLS / 'poteto-mode')
            self.assertEqual(list(other_skills.iterdir()), [])

    def test_collision(self):
        with TemporaryDirectory() as tmp:
            dest = Path(tmp)
            conflict = dest / 'tdd'
            conflict.write_text('user content')
            result = subprocess.run([ROOT / 'install.sh', dest], capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(list(dest.iterdir()), [conflict])
            self.assertEqual(conflict.read_text(), 'user content')
