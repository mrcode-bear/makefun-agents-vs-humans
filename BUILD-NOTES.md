# Build notes

Fresh repair build for makefun-agents-vs-humans, authored directly in this directory.

- Gate: one sentence, at most 180 characters, on whether AI agents or humans ship better everyday apps by the end of 2027.
- Approach: took the agents side with a concrete mechanism — overnight iteration on real usage — contrasted with human meeting overhead.
- `main.ts` validates length, single line, single sentence, and the 2027 mention before writing `/output/entry.txt` (falling back to `output/entry.txt` locally).
- `test.sh` runs the program and re-checks the gate with Python.
- Node.js standard library only; no dependencies, no network, no spending.
