"""Check the installed distribution through the FreeHand CLI."""

import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory


root = Path(__file__).resolve().parents[1]
freehand = Path(sys.executable).with_name("freehand")

with TemporaryDirectory(prefix="freehand discovery ") as temporary:
    home = Path(temporary).resolve()
    dest = home / ".freehand" / "skills"
    env = {"HOME": str(home), "PATH": os.defpath}
    subprocess.run([root / "install.sh"], cwd=home, env=env, check=True, timeout=30)
    result = subprocess.run(
        [freehand, "skills"],
        cwd=home,
        env=env,
        capture_output=True,
        encoding="utf-8",
        timeout=30,
    )
    if result.returncode != 0:
        sys.exit(result.stdout + result.stderr or f"FreeHand exited {result.returncode}.")
    paths = (Path(line.strip()) for line in result.stdout.splitlines())
    discovered = {
        file for file in paths if file.is_absolute() and file.name == "SKILL.md"
    }
    skills = root / "skills"
    expected = {dest / file.relative_to(skills) for file in skills.glob("*/SKILL.md")}
    if not expected or discovered != expected:
        missing = sorted(map(str, expected - discovered))
        extra = sorted(map(str, discovered - expected))
        sys.exit(f"Skill discovery differs. Missing {missing}. Unexpected {extra}.")
    print(f"FreeHand discovered all {len(expected)} installed skills.")
