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
            retired = {'formal-verification', 'main-agent-contract', 'subagent-context'}
            for name in retired:
                (dest / name).symlink_to(SKILLS / name)
            for _ in range(2):
                subprocess.run([ROOT / 'install.sh'], cwd=home, check=True)
            for name in retired:
                self.assertFalse((dest / name).is_symlink())
                self.assertFalse((dest / name).exists())
            expected = {f.parent.name for f in SKILLS.glob('*/SKILL.md')}
            reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
            commands = usercommands.available(home, project=False, taken=reserved)
            self.assertEqual({c['name'] for c in commands if c['kind'] == 'skill'}, expected)
            context = session.context_block(home, project=False, mcp_names=[])
            for name in sorted(expected):
                with self.subTest(skill=name):
                    path = dest / name / 'SKILL.md'
                    self.assertEqual(path.resolve(strict=True), SKILLS / name / 'SKILL.md')
                    header = path.read_text().split('---', 2)[1].splitlines()
                    self.assertEqual(str(path) in context, 'disable-model-invocation: true' not in header)
                    message = usercommands.expand(home, f'/{name} example task', project=False, taken=reserved)
                    self.assertIn(str(path), message)
                    self.assertTrue(message.endswith('example task'))

    def test_explicit_commands_offer_matching_support_without_router(self):
        routes = {
            'implement': '../development/SKILL.md',
            'implement-spec': '../implement/SKILL.md',
            'development': '../create-formal-verification-skill/SKILL.md',
            'create-formal-verification-skill': '../statechart/SKILL.md',
            'pr': '../development/references/runtime-formal-evidence.md',
            'delivery': '../pr/SKILL.md',
            'tdd': '../code-review/SKILL.md',
        }
        reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
        with TemporaryDirectory() as tmp, patch.dict(os.environ, {'FREEHAND_HOME': tmp}):
            home = Path(tmp)
            subprocess.run([ROOT / 'install.sh'], cwd=home, check=True)
            for name, relative in routes.items():
                with self.subTest(skill=name):
                    entry = home / 'skills' / name / 'SKILL.md'
                    expanded = usercommands.expand(home, f'/{name} work on this change', project=False, taken=reserved)
                    self.assertIn(str(entry), expanded)
                    self.assertNotIn('poteto-mode', expanded)
                    self.assertIn(f']({relative})', entry.read_text())
                    target = (entry.parent / relative).resolve(strict=True)
                    self.assertEqual(target, (SKILLS / name / relative).resolve(strict=True))

    def test_creator_ships_without_a_generated_skill(self):
        reserved = {*ui.COMMANDS, *server.PAGE_COMMANDS}
        with TemporaryDirectory() as tmp, patch.dict(os.environ, {'FREEHAND_HOME': tmp}):
            commands = usercommands.available(ROOT, project=True, taken=reserved)
            names = {command['name'] for command in commands}
            self.assertIn('create-formal-verification-skill', names)
            self.assertNotIn('formal-verification', names)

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
            owned = dest / 'subagent-context'
            owned.symlink_to(dest / 'formal-verification')
            subprocess.run([ROOT / 'install.sh', dest], check=True)
            self.assertEqual(owned.readlink(), dest / 'formal-verification')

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
