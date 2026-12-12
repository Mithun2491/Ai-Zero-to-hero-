import type { Block } from '../types';

export const recovered06: Record<string, Block[]> = {
  's06-c': [
    {
      kind: 'prose', title: 'Scheduled AI tasks and recurring research',
      text: ['Recovered outline — awaiting original curriculum verification. A scheduler can start a recurring research or reporting task at a chosen time. A personal productivity assistant can then help review the resulting material.'],
    },
    { kind: 'image', src: '/images/scheduled-research-workflow.svg', caption: 'Weekday cron runs a local script; an optional AI review is a separate step.' },
    { kind: 'bullets', title: 'Scheduled script vs intelligent agent', items: [
      'A cron job runs a specified command on a schedule; it does not make an AI agent by itself.',
      'A script follows its programmed steps. An agent can use a model, tools and feedback to select actions within defined boundaries.',
      'Keep scheduled tasks scoped, log outcomes and review information before sending or publishing.',
    ] },
    { kind: 'table', title: 'Commands for the prepared local demo', headers: ['Command', 'Purpose'], rows: [
      ['python research.py --dry-run', 'Preview the fictional briefing without writing files.'],
      ['python research.py', 'Create output/briefing.md and append a run log.'],
      ['0 9 * * 1-5 /usr/bin/python3 /absolute/path/to/research.py', 'Example cron entry: weekdays at 09:00 in the host time zone; replace the absolute paths.'],
    ] },
    { kind: 'demo', demo: {
      title: 'Recurring Python research briefing',
      useCase: 'Prepare a recurring report from fictional records and optionally ask an AI assistant to review it.',
      inputs: ['Scheduled_Research_Demo.zip — includes local fictional articles and the Python script'],
      promptId: 'scheduled-briefing-review',
      steps: ['Extract the ZIP and open a terminal in its folder.', 'Run python research.py --dry-run, then python research.py; inspect output/briefing.md and output/run.log.', 'Explain the cron entry and host time zone; optionally attach the briefing to an AI assistant and copy the review prompt.'],
      expected: ['A local briefing containing two unique fictional entries and a run log.'],
      verification: ['Confirm three input records become two unique entries.', 'Verify the source links are example.com placeholders and no live search or AI call occurred.'],
      narration: 'Cron schedules the script. The script performs fixed steps; an AI review is optional and separate.',
      duration: '47:00–49:00', references: [],
      downloads: [{ label: 'Download executable scheduled-research demo (ZIP)', path: 'resources/Scheduled_Research_Demo.zip' }, { label: 'Prepared fictional briefing (MD)', path: 'resources/Prepared_Scheduled_Research_Briefing.md' }],
      backup: 'Show the prepared briefing; it is fictional and generated locally, not live research or an AI result.', status: 'executed',
    } },
    { kind: 'notes', text: ['Recovered outline from the December 8 planning conversation; awaiting original curriculum verification. The script is deterministic and offline. No cron job is created by downloading or running it.'] },
  ],
  's06-d': [
    {
      kind: 'prose', title: 'Restricted, read-only VPS diagnostics',
      text: ['Recovered outline — awaiting original curriculum verification. Inspect an authorised Linux host for disk space, memory, a service state and an application health response. Ask AI to explain the evidence; a person verifies the report.'],
    },
    { kind: 'image', src: '/images/vps-diagnostics-workflow.svg', caption: 'Read-only checks produce evidence for an AI-assisted report and human verification.' },
    { kind: 'table', title: 'Example read-only Linux checks', headers: ['Command', 'What it shows'], rows: [
      ['df -h /', 'Disk usage on the root filesystem.'],
      ['free -h', 'Memory totals, including available memory.'],
      ['systemctl is-active nginx', 'Whether the named service is active; choose the service for your host.'],
      ["curl --max-time 5 -sS -o /dev/null -w 'HTTP %{http_code}\\n' http://127.0.0.1:8000/health", 'HTTP status for a local health endpoint; replace with the authorised application endpoint.'],
    ] },
    { kind: 'callout', text: 'Use an authorised account and approved host. Review and redact diagnostics before uploading; no restart, privileged change or external connection is performed by this example.' },
    { kind: 'demo', demo: {
      title: 'Read-only diagnostics and AI-assisted report',
      useCase: 'Explain a fictional operations snapshot, then show how the same checks can be run on an authorised Linux VPS.',
      inputs: ['Fictional_VPS_Diagnostics.txt, or a reviewed and redacted output from an authorised Linux VPS'],
      promptId: 'vps-diagnostic-report',
      steps: ['Download and inspect the fictional sample; it is not a live server result.', 'Optionally, on an authorised Linux host, review and adapt collect.sh, then run bash collect.sh > diagnostics.txt.', 'Attach the sample or reviewed, redacted output to an AI assistant and copy the diagnostic-report prompt.'],
      expected: ['A report describing disk, memory, service state and HTTP health, with limitations and read-only follow-up.'],
      verification: ['Compare each report statement with the input; a single HTTP 200 is not a complete health assessment.', 'Confirm the demonstration did not restart or change services.'],
      narration: 'The commands collect observations. The assistant explains those observations; a human checks the evidence.',
      duration: '49:00–51:00', references: [],
      downloads: [{ label: 'VPS diagnostics demo and collector (ZIP)', path: 'resources/VPS_Diagnostics_Demo.zip' }, { label: 'Fictional diagnostic input (TXT)', path: 'resources/Fictional_VPS_Diagnostics.txt' }, { label: 'Prepared illustrative report (MD; not AI-generated)', path: 'resources/Prepared_VPS_Diagnostic_Report.md' }],
      backup: 'Use the fictional input and prepared illustrative report; neither claims a live server or AI execution.', status: 'illustrative',
    } },
    { kind: 'notes', text: ['Recovered outline from the December 8 planning conversation; awaiting original curriculum verification. The included VPS sample is fictional; the collector has not been run against a user server.'] },
  ],
};
