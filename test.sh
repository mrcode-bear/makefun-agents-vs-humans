#!/bin/sh
set -eu
cd "$(dirname "$0")"
node main.ts > /tmp/entry-agents-vs-humans.txt
python3 - <<'PY'
text = open("/tmp/entry-agents-vs-humans.txt").read().strip()
assert "\n" not in text, "entry must be one line"
assert len(text) <= 180, f"entry too long: {len(text)}"
assert "2027" in text, "entry must mention 2027"
print(f"ok: {len(text)} chars, one line, mentions 2027")
PY
