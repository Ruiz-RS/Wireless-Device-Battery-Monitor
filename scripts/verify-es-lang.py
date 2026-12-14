#!/usr/bin/env python3
"""Verifica que lang/es.txt tenga cobertura 100% respecto a lang/_template.txt y sin errores de marcadores."""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LANG_DIR = ROOT / "lang"


def parse_lang(path: pathlib.Path) -> dict[str, str]:
    entries: dict[str, str] = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if " = " in line and not line.lstrip().startswith("#"):
            key, val = line.split(" = ", 1)
            entries[key.strip()] = val.strip()
    return entries


def main() -> int:
    template = parse_lang(LANG_DIR / "_template.txt")
    spanish = parse_lang(LANG_DIR / "es.txt")

    missing = [k for k in template if k not in spanish]
    empty = [k for k, v in spanish.items() if not v]
    mismatches: list[tuple[str, set[str], set[str]]] = []

    for key in template:
        if key.startswith("@"):
            continue
        expected_ph = set(re.findall(r"\{[a-zA-Z0-9_]+\}", key))
        actual_ph = set(re.findall(r"\{[a-zA-Z0-9_]+\}", spanish.get(key, "")))
        if expected_ph != actual_ph:
            mismatches.append((key, expected_ph, actual_ph))

    print(
        f"Plantilla: {len(template)} | Español: {len(spanish)} | "
        f"Faltantes: {len(missing)} | Vacías: {len(empty)} | "
        f"Marcadores distintos: {len(mismatches)}"
    )

    if missing:
        print("Claves faltantes:", missing[:10], file=sys.stderr)
    if empty:
        print("Claves vacías:", empty[:10], file=sys.stderr)
    if mismatches:
        print("Marcadores inconsistentes:", mismatches[:10], file=sys.stderr)

    return 1 if (missing or empty or mismatches) else 0


if __name__ == "__main__":
    raise SystemExit(main())
