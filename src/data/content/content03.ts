import type { Block } from '../types';

export const content03: Record<string, Block[]> = {
  's03-about': [
    {
      kind: 'prose',
      text: [
        'The objective of this section is to demonstrate how AI can become a professional workspace rather than just a chatbot.',
        'This two-minute opening covers the seven curriculum topics in order, using a practical office workflow relevant to developers, testers, designers, business analysts and other IT professionals.',
      ],
    },
    {
      kind: 'bullets',
      title: 'What we speak about — 2 minutes (curriculum opening)',
      items: [
        'Claude Desktop and its ecosystem.',
        'Projects and persistent instructions.',
        'Connectors and connected applications.',
        'Artifacts and document generation.',
        'Skills and reusable workflows.',
        'Claude Cowork and delegated tasks, where available.',
        'Working with files and professional information securely.',
      ],
    },
    { kind: 'diagram', name: 'claudeDesktop', caption: 'Claude Desktop: projects, tools and reusable workflows.' },
    {
      kind: 'image',
      src: '/images/infographic-claude-desktop.png',
      caption: 'Source image: “Claude Desktop: Projects, Tools and Reusable Workflows”.',
    },
    {
      kind: 'image',
      src: '/images/workspace-mockup.svg',
      caption: 'Source image: recording workspace UI mockup — the layout this application implements.',
    },
    {
      kind: 'notes',
      text: [
        'Narration 12:00–12:20: "Modern AI applications are evolving into professional productivity platforms. Claude Desktop provides an interface through which professionals can interact with AI, manage documents, connect applications and delegate tasks."',
      ],
    },
  ],
  's03-ecosystem': [
    {
      kind: 'prose',
      text: [
        'Claude is an AI assistant developed by Anthropic. Claude Desktop provides a dedicated application for interacting with Claude and accessing supported productivity features and integrations.',
      ],
    },
    {
      kind: 'table',
      title: 'Products across the Claude ecosystem (availability varies by application, account and plan)',
      headers: ['Product', 'Purpose'],
      rows: [
        ['Claude Web', 'General AI interaction through a browser'],
        ['Claude Desktop', 'Desktop productivity and supported integrations'],
        ['Claude Mobile', 'AI assistance on mobile devices'],
        ['Claude Code', 'Agentic software development'],
        ['Claude Cowork', 'Delegating professional, file-based tasks'],
        ['Claude API', 'Integrating Claude into custom applications'],
      ],
    },
    { kind: 'callout', text: 'Official download: claude.com/download — keep the official page open during recording.' },
    {
      kind: 'notes',
      text: ['Live demo slot 14:00–14:45: open Claude Desktop and explain its interface.'],
    },
  ],
  's03-projects': [
    {
      kind: 'prose',
      text: [
        'A Project is a dedicated AI workspace for a particular purpose. It allows you to maintain relevant documents, instructions and context across related conversations.',
      ],
    },
    {
      kind: 'table',
      title: 'Traditional chat vs Projects',
      headers: ['Normal chat', 'Projects'],
      rows: [
        ['General conversation', 'Dedicated workspace'],
        ['Repeatedly explain requirements', 'Persistent project instructions'],
        ['Upload relevant files when needed', 'Maintain a project knowledge base'],
        ['Different tasks mixed together', 'Organised around a particular goal'],
      ],
    },
    {
      kind: 'table',
      title: 'Real-world project examples across departments',
      headers: ['Department', 'Project name', 'Knowledge files'],
      rows: [
        ['HR', 'Recruitment Assistant', 'Job descriptions, company policies'],
        ['QA', 'Software Testing', 'Requirements, test cases, bug reports'],
        ['Developer', 'Backend Development', 'API documentation, coding standards'],
        ['UI/UX', 'Product Design', 'Brand guidelines, design requirements'],
        ['Business analyst', 'Business Reporting', 'Sales data, previous reports'],
        ['Student', 'Learning Assistant', 'Syllabus, notes, reference materials'],
      ],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — Create a Job Application Assistant',
        useCase: 'Relatable for students and experienced professionals: persistent instructions reused for every job description.',
        inputs: ['resources/Fictional_Developer_Resume.pdf'],
        promptId: 'job-application-project',
        steps: [
          'Open Claude and navigate to Projects.',
          'Create a project called "Job Application Assistant".',
          'Upload the sample resume.',
          'Add the project instructions (copy button above).',
          'Start a conversation in the project and paste a job description (use resources/Python_Developer_Job_Description.pdf text).',
        ],
        expected: ['Skill match/missing-requirement tables', 'Compatibility score with reasoning', 'Resume improvements', 'Interview preparation questions'],
        verification: ['Confirm no invented qualifications appear.', 'Show that instructions persist across a second message without re-typing.'],
        narration: 'Concept demonstrated: persistent instructions and reusable project knowledge. You do not need to repeat the entire instruction every time.',
        duration: 'Part of 14:45–15:30 demo slot',
        references: [{ label: 'Claude help — Projects', url: 'https://support.claude.com' }],
        downloads: [
          { label: 'Fictional developer resume (PDF)', path: 'resources/Fictional_Developer_Resume.pdf' },
          { label: 'Job description (PDF)', path: 'resources/Python_Developer_Job_Description.pdf' },
        ],
        backup: 'A pre-completed comparison table is in instructor notes; show it if Projects is unavailable on the account.',
        status: 'executed',
      },
    },
    {
      kind: 'notes',
      text: [
        'Narration 12:20–12:35: "Projects let us keep instructions and files in one workspace, so the AI already understands the context of our work."',
        'Tip: prepare the project before recording; the live demo slot is only 15 seconds of technical explanation.',
      ],
    },
  ],
  's03-connectors': [
    {
      kind: 'prose',
      text: [
        'An LLM by itself cannot automatically access your emails, company documents, databases or project management applications. Connectors provide controlled access to external applications and information.',
        'Model Context Protocol (MCP) is an open protocol that standardises how AI applications connect to external tools and data sources. It allows AI applications to discover and use capabilities exposed by MCP servers.',
      ],
    },
    { kind: 'diagram', name: 'mcpConnectors', caption: 'Connector / MCP layer between Claude and external applications.' },
    {
      kind: 'table',
      title: 'Types of connectors',
      headers: ['', 'Remote connectors', 'Desktop extensions'],
      rows: [
        ['Connect to', 'Cloud applications', 'Local resources'],
        ['Examples', 'Google Drive, Slack, GitHub', 'Local files, databases, desktop tools'],
        ['Auth', 'Usually require account authentication', 'Require local installation and permissions'],
        ['Availability', 'Can work across supported devices', 'Depend on desktop availability'],
      ],
    },
    {
      kind: 'table',
      title: 'Practical applications',
      headers: ['Connected application', 'Example instruction'],
      rows: [
        ['Gmail', 'Summarise unread emails requiring my attention'],
        ['Google Calendar', 'Find available meeting slots this week'],
        ['Google Drive', 'Find and summarise project documents'],
        ['GitHub', 'Review open issues and identify priorities'],
        ['Slack', 'Summarise recent project discussions'],
        ['Notion', 'Find information in the company knowledge base'],
        ['Local filesystem', 'Analyse documents in a selected folder'],
      ],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — Google Drive connector',
        useCase: 'Retrieve and summarise a project requirement document from a connected application.',
        inputs: ['A prepared "Employee Management System" document in Google Drive'],
        promptId: 'gdrive-connector',
        steps: [
          'Navigate to Customize → Connectors, select the connector and authorise access.',
          'Prepare a sample document in Google Drive before recording.',
          'Run the prompt.',
        ],
        expected: ['Structured report: functional requirements, non-functional requirements, outstanding decisions, source links'],
        verification: ['No files modified.', 'Links open the source documents.'],
        narration: 'Concept demonstrated: AI retrieving information from external applications instead of relying only on its training knowledge.',
        duration: 'Part of 15:30–16:15 demo slot',
        references: [{ label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io' }],
        downloads: [{ label: 'Employee Management Requirements (DOCX)', path: 'resources/Employee_Management_Requirements.docx' }],
        backup: 'If no connector is available, analyse the local DOCX instead and state the substitution on camera.',
        status: 'executed',
      },
    },
    {
      kind: 'notes',
      text: [
        'Narration 12:35–12:55: "Connectors give AI controlled access to external applications. MCP standardises how that access works."',
        'Authorise connectors before recording; never show personal inbox contents — use the prepared demo document only.',
      ],
    },
  ],
  's03-artifacts': [
    {
      kind: 'prose',
      text: [
        'Artifacts allow Claude to present generated content separately from the main conversation, making it easier to view, refine and interact with substantial outputs.',
        'Artifacts and downloadable file generation are related but distinct capabilities. An interactive HTML dashboard is an Artifact, while a downloadable .xlsx workbook is a generated file.',
      ],
    },
    {
      kind: 'bullets',
      title: 'What can you create?',
      items: ['Word documents', 'Excel spreadsheets', 'Presentations', 'Interactive dashboards', 'Web applications', 'Diagrams', 'Code files', 'PDF reports', 'Prototypes'],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Demo A — Create a Word document',
        useCase: 'Professional document generation.',
        inputs: ['Meeting transcript (TXT)'],
        promptId: 'artifact-srs',
        steps: ['Run the prompt in Claude Desktop.', 'Download the .docx and open it on camera.'],
        expected: ['Downloadable SRS .docx with numbered headings and tables'],
        verification: ['Open the file; confirm it is editable in Word/WPS/Google Docs.'],
        narration: 'AI can generate usable professional deliverables, not just text responses.',
        duration: 'Part of 16:15–17:15 demo slot',
        references: [],
        downloads: [{ label: 'Input: meeting transcript (TXT)', path: 'resources/Meeting_Transcript.txt' }, { label: 'Prepared reference SRS (DOCX)', path: 'resources/Software_Requirements_Specification.docx' }],
        backup: 'Reference file already exists in resources — show it if generation is slow.',
        status: 'executed',
      },
    },
    {
      kind: 'demo',
      demo: {
        title: 'Demo B — Create an Excel workbook',
        useCase: 'Editable spreadsheet with formulas, conditional formatting and charts.',
        inputs: ['Project tasks (CSV)'],
        promptId: 'artifact-excel',
        steps: ['Run the prompt.', 'Open the .xlsx; click a formula cell; show the dashboard chart.'],
        expected: ['15-task tracker with dashboard: completed, pending, overdue'],
        verification: ['Formulas recalculate when a status changes.'],
        narration: 'Working formulas and charts — this is a real spreadsheet, not a screenshot.',
        duration: 'Part of 16:15–17:15 demo slot',
        references: [],
        downloads: [
          { label: 'Input: project tasks (CSV)', path: 'resources/Project_Tasks.csv' },
          { label: 'Reference project tracker (XLSX)', path: 'resources/Project_Task_Tracker.xlsx' },
          { label: 'Reference dashboard chart (PNG)', path: 'resources/sample-business-chart.png' },
        ],
        backup: 'Reference file in resources.',
        status: 'executed',
      },
    },
    {
      kind: 'demo',
      demo: {
        title: 'Demo C — Create an interactive Artifact',
        useCase: 'Interactive project management dashboard as a React Artifact.',
        inputs: [],
        manualPrompt:
          'Create an interactive project management dashboard as a React Artifact.\nInclude task completion percentage, department-wise progress, overdue tasks and a priority filter.\nUse realistic sample data and a clean professional design. Make the filters functional.',
        steps: ['Run the prompt.', 'Interact with the filters on camera.'],
        expected: ['Working filters over realistic sample data'],
        verification: ['Change the department filter; rows update.'],
        narration: 'AI can generate interactive interfaces, not just documents.',
        duration: 'Part of 16:15–17:15 demo slot',
        references: [],
        downloads: [],
        backup: 'The in-app leave-management simulation shows the same class of interaction if Artifact creation is unavailable.',
        status: 'illustrative',
      },
    },
    {
      kind: 'notes',
      text: ['Illustrative dashboard data from source: 10 tasks, 5 completed, 2 in progress, 1 overdue, 50% completion rate — clearly illustrative.'],
    },
  ],
  's03-skills': [
    {
      kind: 'prose',
      text: [
        'A Skill is a reusable package of instructions and, optionally, scripts, templates and supporting resources that teaches Claude how to perform a particular task consistently.',
      ],
    },
    {
      kind: 'table',
      title: 'Prompt vs Project vs Skill vs Connector',
      headers: ['Feature', 'Purpose', 'Example'],
      rows: [
        ['Prompt', 'Individual instruction', 'Summarise this report'],
        ['Project', 'Persistent workspace', 'Software Testing Project'],
        ['Skill', 'Reusable procedure', 'Generate standardised test cases'],
        ['Connector', 'Access external tools and data', 'Retrieve GitHub issues'],
        ['Cowork', 'Execute delegated workflows', 'Analyse files and create deliverables'],
      ],
    },
    {
      kind: 'table',
      title: 'Reusable Skills across IT departments',
      headers: ['Department', 'Reusable Skill'],
      rows: [
        ['UI/UX', 'Accessibility and design review'],
        ['QA', 'Test case generation'],
        ['Backend', 'REST API code review'],
        ['DevOps', 'Incident report generation'],
        ['HR', 'Resume screening'],
        ['Business analyst', 'Weekly performance reporting'],
        ['Project manager', 'Meeting minutes generation'],
        ['Customer support', 'Complaint classification'],
      ],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Live demo — Create a QA Testing Skill',
        useCase: 'Package a recurring professional procedure instead of rewriting a long prompt.',
        inputs: [],
        promptId: 'qa-skill',
        steps: [
          'Show a typical Skill folder: qa-test-generator/ with SKILL.md (only SKILL.md is essential for this simple instructional example).',
          'Show the sample SKILL.md content (objective, workflow, output format, rules).',
          'Where custom Skills are supported, package and install through the customization interface.',
          'Test with the QA skill prompt; export to Excel.',
        ],
        expected: ['Structured test-case table exported to .xlsx'],
        verification: ['Open the workbook; confirm required columns: Test case ID, scenario, preconditions, steps, expected result, priority.'],
        narration: 'Instead of repeatedly writing lengthy prompts, we can package professional procedures into reusable capabilities.',
        duration: 'Part of 17:15–18:00 demo slot',
        references: [{ label: 'Agent Skills specification', url: 'https://agentskills.io' }],
        downloads: [{ label: 'Reference QA test cases (XLSX)', path: 'resources/QA_Test_Cases.xlsx' }],
        backup: 'Reference workbook in resources.',
        status: 'executed',
      },
    },
    {
      kind: 'notes',
      text: [
        'Narration 13:10–13:25: "Instead of repeating long prompts, we package the procedure once as a Skill."',
        'If custom Skill installation is unavailable on the account, show the SKILL.md file contents and explain the concept — do not pretend it is installed.',
      ],
    },
    {
      kind: 'prose',
      title: 'Sample SKILL.md (from source)',
      text: [
        '---\nname: qa-test-generator\ndescription: Generate structured software test cases from functional requirements and user stories.\n---',
        '# QA Test Case Generator\n## Objective\nGenerate consistent, comprehensive software test cases.',
        '## Workflow\n1. Read the supplied requirements.\n2. Identify functional scenarios.\n3. Identify negative and boundary scenarios.\n4. Include security and accessibility checks where relevant.\n5. Assign priorities.\n6. Identify missing or ambiguous requirements.',
        '## Output format\nReturn a table containing: Test case ID · Test scenario · Preconditions · Test steps · Expected result · Priority',
        '## Rules\n- Do not invent application requirements.\n- Mark assumptions explicitly.\n- Avoid duplicate test cases.\n- Include traceability to requirements.\n- Report missing information.',
      ],
    },
  ],
  's03-cowork': [
    {
      kind: 'callout',
      text: 'Implementation decision (approved): Cowork demonstrations are executed as Codex professional workflows. The curriculum heading "Claude Cowork and delegated tasks, where available" is preserved unchanged.',
    },
    {
      kind: 'prose',
      text: [
        'Traditional AI interaction requires the user to guide the model through individual tasks. Cowork is designed to handle larger delegated assignments: the user delegates a goal, the agent creates a plan, executes multiple tasks (read files, analyse data, generate Excel, generate report, verify outputs) and the human reviews deliverables.',
        'Current versions can execute work in cloud environments while accessing authorised local resources through Claude Desktop. Availability note: Cowork requires a paid Claude subscription, and Anthropic is rolling out a unified interface where Chat and Cowork capabilities appear in the same conversation.',
        'Since Cowork may not be available on every account, the delegated workflow below is executed with Codex — explain Cowork theoretically and use Codex as the practical implementation.',
      ],
    },
    {
      kind: 'table',
      title: 'Real-world delegated tasks',
      headers: ['Input', 'Delegated task', 'Output'],
      rows: [
        ['Receipts', 'Categorise expenses', 'Expense workbook'],
        ['Meeting transcript', 'Extract decisions and responsibilities', 'Minutes and action tracker'],
        ['Research articles', 'Compare findings', 'Research report'],
        ['Sales CSV files', 'Analyse business performance', 'Excel dashboard and PPT'],
        ['Software requirements', 'Generate testing scenarios', 'QA workbook'],
        ['Multiple resumes', 'Compare against job requirements', 'Candidate comparison'],
        ['Project documents', 'Summarise project progress', 'Management report'],
        ['Unorganised files', 'Categorise and rename copies', 'Organised folder'],
      ],
    },
    {
      kind: 'demo',
      demo: {
        title: 'Best practical demo — Weekly project reporting (Codex professional workflow)',
        useCase: 'Turn fictional project inputs into a weekly status report, task tracker, presentation and email draft.',
        inputs: [
          'Meeting_Transcript.txt, Project_Tasks.csv and Employee_Management_Requirements.docx',
        ],
        promptId: 'codex-project-report',
        steps: [
          'Place the three fictional input files in an input folder and grant Codex access to the demonstration folder.',
          'Run the delegated-workflow prompt in Codex (existing subscription).',
          'Expected deliverables: Weekly_Status_Report.docx, Project_Task_Tracker.xlsx, Management_Presentation.pptx, Management_Email.txt.',
          'Open each deliverable and verify consistency across files.',
          'State clearly: originals preserved, no emails sent, no external actions.',
        ],
        expected: ['Four project-reporting deliverables in an output folder; report missing deliverables honestly'],
        verification: ['Cross-check task counts and meeting decisions against the source files.', 'Confirm the original files are unchanged and no email was sent.'],
        narration: 'Instead of asking AI to perform each activity separately, we provide a goal and let the system plan and execute the required workflow. Human review is still required.',
        duration: 'Part of 18:00–19:30 demo slot',
        references: [{ label: 'OpenAI Codex', url: 'https://openai.com/codex' }],
        downloads: [
          { label: 'Meeting transcript (TXT)', path: 'resources/Meeting_Transcript.txt' },
          { label: 'Project tasks (CSV)', path: 'resources/Project_Tasks.csv' },
          { label: 'Requirements (DOCX)', path: 'resources/Employee_Management_Requirements.docx' },
          { label: 'Reference weekly status report (DOCX)', path: 'resources/Weekly_Status_Report.docx' },
          { label: 'Reference project tracker (XLSX)', path: 'resources/Project_Task_Tracker.xlsx' },
          { label: 'Prepared reference presentation (PPTX)', path: 'resources/Weekly_Project_Review.pptx' },
          { label: 'Prepared reference email (TXT)', path: 'resources/Prepared_Project_Status_Email.txt' },
        ],
        backup: 'A multi-file agentic workflow may take several minutes: show the task being initiated, then switch to previously generated results — clearly identifying them as pre-generated.',
        status: 'illustrative',
      },
    },
    { kind: 'diagram', name: 'codexWorkflow', caption: 'Delegated workflow pattern — human keeps review and approval.' },
    {
      kind: 'notes',
      text: [
        'Narration 13:25–13:45: "Cowork-style delegation means describing the goal and reviewing deliverables — we execute it with Codex for this recording."',
        'State on camera which results were pre-generated; never imply a live run completed faster than it did.',
      ],
    },
  ],
  's03-security': [
    {
      kind: 'prose',
      text: [
        'AI agents can access files, execute commands and interact with external systems. Therefore, security becomes particularly important.',
      ],
    },
    {
      kind: 'table',
      title: "Dos and Don'ts",
      headers: ['✓ Do', "✗ Don't"],
      rows: [
        ['Grant access to specific folders', 'Grant access to the entire computer'],
        ['Use fictional or anonymised data', 'Upload confidential client information without approval'],
        ['Preserve original documents', 'Allow uncontrolled file deletion'],
        ['Review generated deliverables', 'Blindly trust generated results'],
        ['Use trusted connectors', 'Install unknown MCP servers'],
        ['Require approval for external actions', 'Automatically send sensitive emails'],
        ['Validate Excel formulas', 'Assume calculations are correct'],
        ['Follow organisational AI policies', 'Bypass company security restrictions'],
      ],
    },
    {
      kind: 'table',
      title: 'Important security concepts',
      headers: ['Concept', 'Explanation'],
      rows: [
        ['Least privilege', 'Grant only the permissions necessary for the task'],
        ['Human-in-the-loop', 'Require human approval for important actions'],
        ['Sandboxing', 'Isolate code execution from critical systems'],
        ['Prompt injection', 'Malicious instructions hidden inside documents or websites'],
        ['Data privacy', 'Protect confidential and personally identifiable information'],
        ['Auditability', 'Maintain records of actions and generated outputs'],
      ],
    },
    { kind: 'prompt', promptId: 'security-instruction' },
    { kind: 'callout', text: 'Important: prompt instructions alone are not a security boundary. Enforce restrictions through actual tool permissions, access controls and human approval. Desktop access does not necessarily mean local AI inference — authorised local file content may be processed on the provider\'s servers.' },
    {
      kind: 'notes',
      text: [
        'Narration 13:45–14:00: "However, greater autonomy requires greater responsibility. We must restrict permissions, protect confidential information, verify outputs and maintain human oversight."',
        'Demo slot 19:30–20:00: review outputs, permissions and security.',
      ],
    },
  ],
  's03-demo-schedule': [
    {
      kind: 'table',
      title: 'Final demo schedule — 6 minutes (from source)',
      headers: ['Timestamp', 'Demonstration'],
      rows: [
        ['14:00–14:45', 'Open Claude Desktop and explain its interface'],
        ['14:45–15:30', 'Show Job Application Assistant Project'],
        ['15:30–16:15', 'Show connected applications and retrieve a document'],
        ['16:15–17:15', 'Demonstrate an Artifact or Excel generation'],
        ['17:15–18:00', 'Show reusable Skill and its SKILL.md'],
        ['18:00–19:30', 'Demonstrate delegated workflow using Cowork or Codex'],
        ['19:30–20:00', 'Review outputs, permissions and security'],
        ['Total', '6 minutes'],
      ],
    },
    {
      kind: 'bullets',
      title: 'Official resources to keep open during recording',
      items: [
        'Claude Desktop download — claude.com/download',
        'Claude Projects / Connectors / Cowork guides — support.claude.com',
        'MCP documentation — modelcontextprotocol.io',
        'Agent Skills — agentskills.io',
        'Cowork safety guide — support.claude.com/en/articles/12438732',
      ],
    },
    {
      kind: 'notes',
      text: [
        'Recording tip from source: prepare the Project, connector, Skill and generated deliverables before recording. Clearly identify any pre-generated results.',
        'Availability: verify feature availability on your Claude account before recording.',
      ],
    },
  ],
};
