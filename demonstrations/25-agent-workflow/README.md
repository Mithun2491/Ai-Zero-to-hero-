# Agent workflow — deterministic local demonstration

This is a fixed-rule tool loop, not a model-driven agent. It receives an objective, routes supported requests to a local read-only task tool, inspects and records the result, updates state, and stops at a fixed step limit. Data is fictional. No network, credentials, or external AI are used.

Run from this folder:

```text
python agent.py
python -m unittest -v
```

Inspect `input/tasks.json` and `output/execution.json`: the output must list NS-101 and NS-103, include `list_open_tasks` and its observed count, and report `complete`. The test also checks an unsupported objective and the step limit. `prompt.md` is optional for a real assistant; execute it separately and label any response as a live external result only if actually obtained.
