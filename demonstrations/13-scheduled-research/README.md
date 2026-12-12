# Scheduled research briefing — local simulation

This executable, deterministic workflow reads fictional local records, removes duplicate IDs, and creates a Markdown briefing. It does not browse the web, call an AI model, or schedule itself. `prompt.md` is an optional live AI review; sign-in and execution are the presenter's manual steps.

From this directory:

```text
python research.py --dry-run
python research.py
python -m unittest -v
```

The first command writes nothing. The second writes `output/briefing.md` and appends to `output/run.log`; rerunning replaces the briefing from the current input, so duplicate input IDs do not accumulate. Inspect both files. The links and stories are explicitly fictional.

Linux cron example (replace both absolute paths; cron uses the host timezone):

```text
0 9 * * 1-5 /usr/bin/python3 /absolute/path/to/demonstrations/13-scheduled-research/research.py
```

On Windows, create a Task Scheduler task with a weekday trigger, set the action program to the full path to `python.exe`, and set its argument to the full path to `research.py`. Review the configured account and time zone before enabling it. No task is created by this demo.
