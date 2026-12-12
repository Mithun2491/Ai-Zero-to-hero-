"""Generate demonstration resources under public/resources/ and public/prompts/.

Run from the repository root:  python scripts/generate_resources.py

All sample data belongs to the fictional company "Northstar Technologies".
Every file is reproducible; re-running overwrites previous output.
"""

from __future__ import annotations

import csv
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "public" / "resources"
PROMPTS = ROOT / "public" / "prompts"

# --------------------------------------------------------------------------
# Shared data — Northstar Technologies (fictional)
# --------------------------------------------------------------------------

TASKS = [
    ("T-001", "Design review for onboarding flow", "Design", "Meera Iyer", "Completed", "High", "2026-11-07", 12),
    ("T-002", "Employee API endpoint", "Engineering", "Asha Menon", "Completed", "High", "2026-11-10", 16),
    ("T-003", "Write regression test pack", "QA", "Rahul Verma", "Completed", "Medium", "2026-11-12", 10),
    ("T-004", "Migrate staging database", "Engineering", "Dev Patel", "Completed", "High", "2026-11-14", 8),
    ("T-005", "Publish release notes 2.4", "Support", "Kabir Singh", "Completed", "Low", "2026-11-15", 3),
    ("T-006", "Leave module UI polish", "Design", "Meera Iyer", "In progress", "Medium", "2026-11-21", 6),
    ("T-007", "Search filter performance pass", "Engineering", "Asha Menon", "In progress", "Medium", "2026-11-24", 5),
    ("T-008", "Accessibility audit round 2", "QA", "Rahul Verma", "In progress", "High", "2026-11-26", 4),
    ("T-009", "Customer FAQ refresh", "Support", "Kabir Singh", "Pending", "Low", "2026-11-28", 0),
    ("T-010", "Sales deck data update", "Sales", "Joel Mathew", "Pending", "Medium", "2026-11-30", 0),
    ("T-011", "Fix flaky auth test", "QA", "Sara Khan", "Overdue", "High", "2026-11-05", 7),
    ("T-012", "Deprecate legacy endpoint", "Engineering", "Dev Patel", "Overdue", "Medium", "2026-11-08", 2),
    ("T-013", "Onboarding email sequence", "Sales", "Joel Mathew", "Pending", "Low", "2026-12-05", 0),
    ("T-014", "Dashboard chart polish", "Design", "Meera Iyer", "Pending", "Medium", "2026-12-03", 0),
    ("T-015", "Quarterly security review", "Engineering", "Asha Menon", "In progress", "High", "2026-12-01", 9),
]

EMPLOYEES = [
    ("E-1001", "Asha Menon", "asha@northstar.example", "Engineering", "Active", "2023-04-12", 95000),
    ("E-1002", "Rahul Verma", "rahul@northstar.example", "QA", "On leave", "2022-11-02", 78000),
    ("E-1003", "Priya Nair", "priya@northstar.example", "Engineering", "Active", "2024-01-22", 92000),
    ("E-1004", "Kabir Singh", "kabir@northstar.example", "Support", "Active", "2021-07-30", 64000),
    ("E-1005", "Meera Iyer", "meera@northstar.example", "Design", "Active", "2023-09-05", 81000),
    ("E-1006", "Joel Mathew", "joel@northstar.example", "Sales", "Inactive", "2020-02-18", 70000),
    ("E-1007", "Sara Khan", "sara@northstar.example", "QA", "Active", "2024-06-01", 76000),
    ("E-1008", "Dev Patel", "dev@northstar.example", "Engineering", "On leave", "2022-03-14", 88000),
    ("E-1009", "Nisha Rao", "nisha@northstar.example", "Design", "Active", "2024-08-19", 79000),
    ("E-1010", "Vikram Shah", "vikram@northstar.example", "Sales", "Active", "2023-01-09", 72000),
    ("E-1011", "Tara Bose", "tara@northstar.example", "Support", "Active", "2024-03-11", 61000),
    ("E-1012", "Imran Sheikh", "imran@northstar.example", "Engineering", "Active", "2021-05-27", 97000),
    ("E-1013", "Leah Thomas", "leah@northstar.example", "QA", "Active", "2023-12-04", 77000),
    ("E-1014", "Rohan Gupta", "rohan@northstar.example", "Sales", "Active", "2022-06-15", 74000),
    ("E-1015", "Anita Desai", "anita@northstar.example", "Design", "On leave", "2021-10-01", 83000),
    ("E-1016", "George Mathew", "george@northstar.example", "Support", "Active", "2023-07-21", 63000),
    ("E-1017", "Isha Kapoor", "isha@northstar.example", "Engineering", "Active", "2024-10-14", 90000),
    ("E-1018", "Farhan Ali", "farhan@northstar.example", "QA", "Active", "2022-02-08", 75000),
    ("E-1019", "Divya Menon", "divya@northstar.example", "Sales", "Active", "2024-05-20", 71000),
    ("E-1020", "Peter Dsouza", "peter@northstar.example", "Support", "Inactive", "2020-09-13", 60000),
]

SALES = [
    ("Jan", "North", 118000), ("Jan", "South", 96000), ("Jan", "East", 87000), ("Jan", "West", 102000),
    ("Feb", "North", 121000), ("Feb", "South", 101000), ("Feb", "East", 90000), ("Feb", "West", 108000),
    ("Mar", "North", 127000), ("Mar", "South", 105000), ("Mar", "East", 94000), ("Mar", "West", 111000),
    ("Apr", "North", 124000), ("Apr", "South", 99000), ("Apr", "East", 97000), ("Apr", "West", 115000),
    ("May", "North", 132000), ("May", "South", 108000), ("May", "East", 101000), ("May", "West", 119000),
    ("Jun", "North", 138000), ("Jun", "South", 112000), ("Jun", "East", 104000), ("Jun", "West", 123000),
    ("Jul", "North", 135000), ("Jul", "South", 110000), ("Jul", "East", 99000), ("Jul", "West", 121000),
    ("Aug", "North", 141000), ("Aug", "South", 115000), ("Aug", "East", 107000), ("Aug", "West", 128000),
    ("Sep", "North", 147000), ("Sep", "South", 119000), ("Sep", "East", 111000), ("Sep", "West", 131000),
    ("Oct", "North", 152000), ("Oct", "South", 122000), ("Oct", "East", 115000), ("Oct", "West", 136000),
    ("Nov", "North", 158000), ("Nov", "South", 127000), ("Nov", "East", 118000), ("Nov", "West", 140000),
    ("Dec", "North", 165000), ("Dec", "South", 133000), ("Dec", "East", 124000), ("Dec", "West", 147000),
]

LEADS = [
    ("BrightPath Logistics", "Logistics", "220", "Bengaluru", "Uses spreadsheets for dispatch", "https://example.com/brightpath", 8),
    ("Coral Creek Retail", "Retail", "480", "Chennai", "Asked about inventory AI", "https://example.com/coralcreek", 7),
    ("Hexafield Labs", "Biotech", "95", "Hyderabad", "Publishes weekly research digests", "https://example.com/hexafield", 9),
    ("NovaLedger Financial", "Fintech", "310", "Mumbai", "Compliance-heavy reporting", "https://example.com/novaledger", 8),
    ("OrbitServe BPO", "Services", "1,200", "Pune", "High-volume ticket triage", "https://example.com/orbitserve", 7),
    ("Pinecrest Schools", "Education", "150", "Kochi", "Parent communication pain points", "https://example.com/pinecrest", 6),
    ("QuarryStone Infra", "Construction", "640", "Delhi", "Site-report digitisation", "https://example.com/quarrystone", 7),
    ("Riverbend Foods", "Manufacturing", "870", "Coimbatore", "Quality-check automation interest", "https://example.com/riverbend", 8),
    ("Sunrise Clinics", "Healthcare", "260", "Chennai", "Appointment no-show analysis", "https://example.com/sunriseclinics", 9),
    ("Tundra Warehousing", "Logistics", "410", "Ahmedabad", "Cold-chain alerting", "https://example.com/tundra", 6),
]


def write_text(rel: str, content: str) -> None:
    path = RES / rel if not rel.startswith("prompts/") else ROOT / "public" / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8", newline="\n")
    print("wrote", path.relative_to(ROOT))


# --------------------------------------------------------------------------
# Text / CSV resources
# --------------------------------------------------------------------------

def build_text_resources() -> None:
    write_text(
        "Meeting_Transcript.txt",
        """Northstar Technologies — Weekly Project Sync
Date: 11 November 2026, 10:00-10:45 IST
Attendees: Asha Menon (Engineering), Meera Iyer (Design), Rahul Verma (QA),
Kabir Singh (Support), Joel Mathew (Sales), Priya Nair (Engineering)

Asha: Thanks everyone. The employee API endpoint shipped on Monday, so T-002 is
closed. Search filter performance is still in progress; the index on the email
column helped, but the combined filter path is still slow on large lists.

Meera: Design review for the onboarding flow finished last week. T-001 closed.
I have started the leave module UI polish - T-006 - and I need final copy for
the empty states by Friday.

Rahul: Regression pack for 2.4 is done - T-003 closed. One problem: the auth
test has been flaky three runs in a row, so I opened T-011 as overdue. It blocks
our confidence in the nightly suite.

Kabir: Release notes published - T-005 closed. Customers are asking about the
new filters, so the FAQ refresh T-009 is now a priority for next week.

Joel: Sales deck data update T-010 is pending; I need December numbers from
Finance before I can finish. Onboarding email sequence T-013 can wait until the
deck is done.

Priya: Deprecating the legacy endpoint T-012 is overdue because two internal
scripts still call it. Dev is on leave this week, so I will pick it up.

Decisions:
1. Priya takes over T-012 from Dev and targets 26 November.
2. Rahul and Asha pair on the flaky auth test T-011 before Friday.
3. FAQ refresh T-009 moves ahead of the sales deck for Support.
4. Release 2.4.1 stays scoped to bug fixes only - no new features.

Action items:
- Priya - migrate internal scripts off the legacy endpoint - 26 Nov
- Rahul - stabilise flaky auth test with Asha - 14 Nov
- Kabir - draft FAQ refresh using new filter behaviour - 21 Nov
- Meera - request empty-state copy from Joel - 14 Nov
- Joel - chase Finance for December sales figures - 18 Nov

Next sync: 18 November 2026, 10:00 IST.
""",
    )

    write_text(
        "Lead_Research_Brief.txt",
        """LEAD RESEARCH BRIEF — Northstar Technologies (fictional)
Prepared for: Business Development team

Ideal customer profile
- Company size: 100-1,500 employees
- Industries (priority order): logistics, healthcare, fintech, retail, manufacturing
- Region: India
- Signal: publicly stated interest in automation, AI adoption, or manual-process pain

Must have for every row
- Company name, industry, employee estimate, city
- One concrete reason they fit (from a public source)
- Source link for that reason (must open in a browser)
- Suggested contact role (title only — NEVER invent personal emails)

Scoring
- 9-10: strong fit + clear signal
- 7-8: good fit, signal indirect
- 6: partial fit, needs qualificationDeliverable
- Ranked table, top 10 leads, plus a CSV export
- Short summary: patterns across the list and suggested next action

Hard rules
- Do not fabricate companies, people, emails, numbers or quotes
- If a claim cannot be sourced, leave the cell empty and say why
- Every source link must be checked before the list is delivered
""",
    )

    write_text(
        "Client_Requirement_Email.txt",
        """From: deepa.menon@brightpath.example
To: accounts@northstar.example
Subject: Requirement: weekly dispatch summary for our ops dashboard

Hi Northstar team,

We are evaluating your reporting add-on for our dispatch operations. Before we
can proceed with procurement, we need confirmation of the following:

1. Can the weekly summary be delivered as both PDF and XLSX?
2. Does the report include on-time percentage and average delay in minutes?
3. What is the turnaround time from data cut-off to report delivery?
4. Is there an API endpoint we can pull the same data from?
5. What are the costs for 250 seats on an annual contract?

Our data cut-off is Saturday 18:00 IST. We would like a sample report based on
one week of fictional data before the commercial conversation.

Could you respond by Thursday? Our operations review is on Friday morning.

Regards,
Deepa Menon
Head of Operations, BrightPath Logistics (fictional)
""",
    )

    write_text(
        "Sample_Business_Email.txt",
        """Subject: Follow-up — Employee Management System demo, next steps

Hi Priya,

Thank you for your time this morning. As agreed, here is a short recap:

- We demonstrated search and department filters on the employee list.
- Your team asked about bulk CSV import; that is a phase-2 item.
- Rahul will send the regression test results by Wednesday.

Could you confirm the seat count (250) and your target go-live date? Once we
have both, I will send the commercial proposal within one business day.

Best regards,
Asha Menon
Account Engineering, Northstar Technologies (fictional)
""",
    )

    # CSV resources
    res_dir = RES
    res_dir.mkdir(parents=True, exist_ok=True)
    with (res_dir / "Project_Tasks.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["task_id", "title", "department", "assignee", "status", "priority", "due_date", "hours_spent"])
        w.writerows(TASKS)
    print("wrote public/resources/Project_Tasks.csv")

    with (res_dir / "Employee_Master.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["employee_id", "name", "email", "department", "status", "joined_on", "annual_salary_inr"])
        w.writerows(EMPLOYEES)
    print("wrote public/resources/Employee_Master.csv")

    dirty = [
        ["order_id", "customer ", " amount ", "region", "order_date", "notes"],
        ["1001", "BrightPath", "12500.50", "north", "2026-10-02", "extra spaces in header"],
        ["1002", "Coral Creek", "N/A", "south", "2026-10-03", "missing amount"],
        ["1003", "Hexafield", "8800", "East ", "2026-10-05", "trailing space in region"],
        ["1004", "NovaLedger", "15200.75", "west", "10/06/2026", "US date format"],
        ["1005", "orbitserve", "9900", "NORTH", "2026-10-07", "inconsistent case"],
        ["1006", "Pinecrest", "4300.10", "east", "2026-10-08", ""],
        ["1007", "QuarryStone", "22000", "west", "2026-10-09", "large outlier - verify"],
        ["1008", "Riverbend", "-", "south", "2026-10-11", "dash instead of number"],
        ["1009", "Sunrise", "6750.00", "north", "2026-10-12", ""],
        ["1010", "Tundra", "5400", "West", "2026-10-13", "capitalisation differs"],
    ]
    with (res_dir / "Sales_Data_Cleaning_Issues.csv").open("w", newline="", encoding="utf-8") as f:
        csv.writer(f).writerows(dirty)
    print("wrote public/resources/Sales_Data_Cleaning_Issues.csv")

    # Section 05 / F resources
    write_text(
        "Lovable_Initial_Prompt.txt",
        """Build an internal Leave Management web app for a 200-person company.

Who it is for: employees requesting leave and managers approving it.

Must have
1. Request form: employee name, leave type (casual/sick/earned), start date,
   end date, reason (max 200 characters).
2. List of my requests with status: Pending / Approved / Rejected.
3. Manager view: pending requests with Approve and Reject buttons.
4. Balance display: casual 10, sick 12, earned 15 days per year.
5. Simple role switch between Employee and Manager for the demo.

Constraints
- Clean professional look, warm neutral palette (avoid neon/purple gradients).
- Accessible: labels on every input, visible focus states, keyboard usable.
- No real authentication - a demo role toggle is fine.
- Use sample data so the app works on first load.
""",
    )

    write_text(
        "Lovable_Component_Update_Prompt.txt",
        """Add a department filter to the leave request list.

Requirements
- Dropdown with: All departments, Engineering, QA, Design, Support, Sales.
- Filtering applies immediately when the dropdown changes.
- Show the filtered count under the list, e.g. "4 of 12 requests".
- Reset link clears the filter and the search box together.
- Keep existing styling; no redesign.
""",
    )

    write_text(
        "Lovable_Design_Refinement_Prompt.txt",
        """Refine the leave app for accessibility and clarity:

1. Every input gets a visible label (placeholder alone is not enough).
2. Focus states must be visible on all buttons and inputs (2px outline).
3. Status badges need text, not just colour (Pending/Approved/Rejected words).
4. Error message when end date is before start date: "End date must be on or
   after the start date."
5. Increase body text to at least 16px and check contrast on badges.
""",
    )

    write_text(
        "Browser_Verification_Prompt.txt",
        """Verify the leave management app in the browser and report evidence.

Check each item and paste the exact result:
1. Open the app. Does the request form render without console errors?
2. Submit a valid request. Does it appear in "My requests" as Pending?
3. Switch to Manager. Does the request show in the pending queue?
4. Approve it. Does the status change to Approved in both views?
5. Set end date before start date. Is the error message shown?
6. Apply the department filter. Does the count update?
7. Tab through the form. Are focus indicators visible?

Report format: table with Check | Result (Pass/Fail) | Evidence (text or URL).
Do not claim a pass without evidence from the running page.
""",
    )

    write_text(
        "Employee_Leave_Management_Requirements.md",
        """# Employee Leave Management — Requirements (fictional)

Company: Northstar Technologies (200 employees)

## Functional
- FR1 Employees can request casual, sick and earned leave.
- FR2 Request captures type, start date, end date and reason (max 200 chars).
- FR3 End date must be on or after start date.
- FR4 Balances: casual 10, sick 12, earned 15 days per calendar year.
- FR5 Managers can approve or reject pending requests with a comment.
- FR6 Employees see status of every request they submitted.
- FR7 Department filter and text search on the request list.

## Non-functional
- NFR1 Keyboard accessible; visible focus on all controls.
- NFR2 Body text >= 16px; badge colours backed by text labels.
- NFR3 Demo build uses local sample data only - no real personal data.

## Out of scope
- Payroll integration, half-day leave, carry-forward logic.
""",
    )

    write_text(
        "Antigravity_Objective_Prompt.txt",
        """Objective: add search and department/status filters to the employee list in
this repository, without changing any other behaviour.

Acceptance criteria
1. GET / with ?q= filters case-insensitively over name and email.
2. ?department= and ?status= filter exactly; empty values mean "all".
3. Filters combine with AND logic and survive in the URL (shareable links).
4. The list shows a result count.
5. All existing behaviour and tests keep passing.

Plan first: reply with the files you intend to change and the test you will run.
Do not edit files until the plan is approved.
""",
    )

    write_text(
        "Antigravity_Verify_Prompt.txt",
        """Verify your own work with evidence before reporting success.

Provide:
1. The exact test command you ran and its full output tail (pass counts).
2. The list of files you changed (git status --short).
3. Manual check: three example URLs and what each returned.
4. Anything you did NOT do, or assumptions you made.

If any acceptance criterion is unmet, say so plainly instead of claiming done.
""",
    )

    write_text(
        "Sample_Outreach_Email.txt",
        """Subject: Quick idea for Northstar's dispatch reporting (example)

Hi Deepa,

I noticed BrightPath's operations team runs weekly dispatch reviews. Companies
in a similar position usually spend 3-4 hours assembling the same summary by
hand.

We built a sample report showing on-time percentage, average delay and
exception counts from one week of fictional data. Happy to walk you through it
in 15 minutes this week.

Would Thursday 11:00 or Friday 15:00 work?

Best,
Joel Mathew
Northstar Technologies (fictional)
""",
    )

    write_text(
        "Personal_Knowledge_Base_Sample.md",
        """# Second-brain sample notes (fictional)

## Weekly review template
- Wins: what shipped, what was learned
- Blockers: what needs a decision from whom
- Next week: top 3 outcomes only

## Meeting capture template
- Context: project, attendees
- Decisions: numbered, with owner
- Actions: owner + date, no undated todos

## Prompt log
- 2026-11-03 grounded handbook summarisation - worked when I pasted the policy
- 2026-11-05 ungrounded policy question - model invented a number, now I always attach the source
""",
    )


# --------------------------------------------------------------------------
# DOCX resources
# --------------------------------------------------------------------------

def build_docx_resources() -> None:
    from docx import Document
    from docx.shared import Pt

    def heading(doc: Document, text: str, level: int = 1) -> None:
        doc.add_heading(text, level=level)

    def para(doc: Document, text: str) -> None:
        p = doc.add_paragraph(text)
        p.paragraph_format.space_after = Pt(6)

    def table(doc: Document, headers: list[str], rows: list[list[str]]) -> None:
        t = doc.add_table(rows=1, cols=len(headers))
        t.style = "Table Grid"
        for i, h in enumerate(headers):
            t.rows[0].cells[i].text = h
        for row in rows:
            cells = t.add_row().cells
            for i, val in enumerate(row):
                cells[i].text = val

    # Employee_Management_Requirements.docx
    doc = Document()
    heading(doc, "Employee Management System — Requirements")
    para(doc, "Project: EMS-104 · Company: Northstar Technologies (fictional) · Status: Draft for review")
    heading(doc, "1. Functional requirements", 2)
    table(
        doc,
        ["ID", "Requirement", "Priority"],
        [
            ["FR-01", "List all employees with name, email, department, status and join date.", "High"],
            ["FR-02", "Search employees by partial name or email (case-insensitive).", "High"],
            ["FR-03", "Filter the list by department and by status.", "High"],
            ["FR-04", "Filters combine with AND and are reflected in the URL.", "Medium"],
            ["FR-05", "Show a result count above the list.", "Medium"],
            ["FR-06", "Seed command loads 8 fictional demo employees.", "Low"],
        ],
    )
    heading(doc, "2. Non-functional requirements", 2)
    table(
        doc,
        ["ID", "Requirement"],
        [
            ["NFR-01", "List page responds in under 500 ms for 5,000 employees."],
            ["NFR-02", "Keyboard accessible; usable without a mouse."],
            ["NFR-03", "No real personal data — fictional Northstar data only."],
        ],
    )
    heading(doc, "3. Open questions", 2)
    for q in [
        "Should inactive employees be excluded from search by default?",
        "Do we need export-to-CSV of the filtered list in this phase?",
        "Who owns approval when a manager is on leave?",
    ]:
        doc.add_paragraph(q, style="List Bullet")
    doc.save(RES / "Employee_Management_Requirements.docx")
    print("wrote public/resources/Employee_Management_Requirements.docx")

    # Software_Requirements_Specification.docx
    doc = Document()
    heading(doc, "Software Requirements Specification")
    para(doc, "Employee Management System (EMS) · Version 1.0 · Northstar Technologies (fictional)")
    heading(doc, "1. Introduction", 2)
    heading(doc, "1.1 Purpose", 3)
    para(doc, "This SRS specifies requirements for the EMS employee list module, including search and filtering.")
    heading(doc, "1.2 Scope", 3)
    para(doc, "In scope: employee listing, search, filters, seeding. Out of scope: payroll, recruitment, benefits.")
    heading(doc, "2. Overall description", 2)
    para(doc, "The EMS is a Django web application used by HR and team leads to find employees quickly.")
    heading(doc, "3. Specific requirements", 2)
    heading(doc, "3.1 Functional", 3)
    table(
        doc,
        ["ID", "Requirement", "Acceptance criteria"],
        [
            ["FR-01", "Employee list", "Renders all employees sorted by name."],
            ["FR-02", "Search", "?q= matches name or email, case-insensitive."],
            ["FR-03", "Department filter", "Exact match; empty means all."],
            ["FR-04", "Status filter", "Exact match; empty means all."],
            ["FR-05", "Combined filters", "AND logic; state preserved in URL."],
        ],
    )
    heading(doc, "3.2 Non-functional", 3)
    table(
        doc,
        ["ID", "Requirement"],
        [
            ["NFR-01", "Page load < 500 ms at 5,000 rows."],
            ["NFR-02", "WCAG 2.1 AA contrast on status badges."],
            ["NFR-03", "All automated tests pass before merge."],
        ],
    )
    heading(doc, "4. Verification", 2)
    para(doc, "pytest suite covering search, each filter, combined filters and empty results.")
    doc.save(RES / "Software_Requirements_Specification.docx")
    print("wrote public/resources/Software_Requirements_Specification.docx")

    # Weekly_Status_Report.docx
    completed = [t for t in TASKS if t[4] == "Completed"]
    in_progress = [t for t in TASKS if t[4] == "In progress"]
    overdue = [t for t in TASKS if t[4] == "Overdue"]
    pending = [t for t in TASKS if t[4] == "Pending"]

    doc = Document()
    heading(doc, "Weekly Status Report — Week of 10 November 2026")
    para(doc, "Project: EMS 2.4 · Prepared by: Asha Menon · Northstar Technologies (fictional)")
    heading(doc, "1. Summary", 2)
    para(
        doc,
        f"15 tracked tasks: {len(completed)} completed, {len(in_progress)} in progress, "
        f"{len(pending)} pending, {len(overdue)} overdue. Overall completion "
        f"{round(len(completed) / len(TASKS) * 100)}%.",
    )
    heading(doc, "2. Completed this week", 2)
    for t in completed:
        doc.add_paragraph(f"{t[0]} — {t[1]} ({t[2]}, {t[7]}h)", style="List Bullet")
    heading(doc, "3. In progress", 2)
    for t in in_progress:
        doc.add_paragraph(f"{t[0]} — {t[1]} — due {t[6]}", style="List Bullet")
    heading(doc, "4. Risks and overdue items", 2)
    for t in overdue:
        doc.add_paragraph(f"{t[0]} — {t[1]} — due {t[6]} — owner {t[3]}", style="List Bullet")
    heading(doc, "5. Decisions needed", 2)
    doc.add_paragraph("Approve scope cut for 2.4.1 (bug fixes only).", style="List Bullet")
    doc.add_paragraph("Confirm owner for legacy endpoint migration after Dev returns.", style="List Bullet")
    heading(doc, "6. Next week", 2)
    for t in pending[:4]:
        doc.add_paragraph(f"{t[0]} — {t[1]}", style="List Bullet")
    doc.save(RES / "Weekly_Status_Report.docx")
    print("wrote public/resources/Weekly_Status_Report.docx")

    # Meeting_Notes.docx
    doc = Document()
    heading(doc, "Meeting Notes — Weekly Project Sync")
    para(doc, "11 November 2026 · See Meeting_Transcript.txt for the full transcript.")
    heading(doc, "Decisions", 2)
    for d in [
        "Priya takes over T-1012 from Dev, target 26 November.",
        "Rahul and Asha pair on flaky auth test before Friday.",
        "FAQ refresh moves ahead of the sales deck for Support.",
        "Release 2.4.1 scoped to bug fixes only.",
    ]:
        doc.add_paragraph(d, style="List Number")
    heading(doc, "Action items", 2)
    table(
        doc,
        ["Owner", "Action", "Due"],
        [
            ["Priya", "Migrate scripts off legacy endpoint", "26 Nov"],
            ["Rahul", "Stabilise flaky auth test with Asha", "14 Nov"],
            ["Kabir", "Draft FAQ refresh", "21 Nov"],
            ["Joel", "Chase Finance for December figures", "18 Nov"],
        ],
    )
    doc.save(RES / "Meeting_Notes.docx")
    print("wrote public/resources/Meeting_Notes.docx")

    # Project_Proposal.docx
    doc = Document()
    heading(doc, "Project Proposal — Employee Management System Phase 2")
    para(doc, "Prepared for: Leadership review · Northstar Technologies (fictional)")
    heading(doc, "Background", 2)
    para(doc, "Phase 1 shipped employee listing. This proposal covers search, filters, CSV import and reporting.")
    heading(doc, "Objectives", 2)
    for o in [
        "Reduce time-to-find-employee from minutes to seconds.",
        "Provide shareable filtered views for HR workflows.",
        "Deliver a tested, reviewed implementation.",
    ]:
        doc.add_paragraph(o, style="List Bullet")
    heading(doc, "Estimated effort", 2)
    table(doc, ["Workstream", "Estimate"], [["Search + filters", "3 days"], ["CSV import", "5 days"], ["Reporting", "4 days"], ["Testing + review", "3 days"]])
    doc.save(RES / "Project_Proposal.docx")
    print("wrote public/resources/Project_Proposal.docx")


# --------------------------------------------------------------------------
# PDF resources (reportlab)
# --------------------------------------------------------------------------

def build_pdf_resources() -> None:
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import getSampleStyleSheet
    from reportlab.lib.units import mm
    from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

    styles = getSampleStyleSheet()
    ACCENT = colors.HexColor("#B56E50")
    BORDER = colors.HexColor("#D8D7D2")

    def make(path: Path, title: str) -> SimpleDocTemplate:
        doc = SimpleDocTemplate(str(path), pagesize=A4, title=title)
        return doc

    def h1(text: str) -> Paragraph:
        p = Paragraph(f'<font color="#B56E50"><b>{text}</b></font>', styles["Heading1"])
        return p

    def h2(text: str) -> Paragraph:
        return Paragraph(f"<b>{text}</b>", styles["Heading2"])

    def body(text: str) -> Paragraph:
        return Paragraph(text, styles["BodyText"])

    def styled_table(headers: list[str], rows: list[list[str]], widths: list[float] | None = None) -> Table:
        t = Table([headers] + rows, colWidths=widths, hAlign="LEFT")
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EFEEE9")),
                    ("GRID", (0, 0), (-1, -1), 0.6, BORDER),
                    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                    ("FONTSIZE", (0, 0), (-1, -1), 8.5),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#FBFAF7")]),
                ]
            )
        )
        return t

    # Employee_Handbook.pdf — grounded prompting source of truth
    path = RES / "Employee_Handbook.pdf"
    doc = make(path, "Northstar Employee Handbook")
    story = [
        h1("Northstar Technologies — Employee Handbook 2026"),
        body("Fictional document for masterclass demonstrations. All policies below are made up for teaching purposes."),
        Spacer(1, 6 * mm),
        h2("1. Leave policy"),
        body(
            "1.1 Casual leave: 10 days per calendar year, accrued monthly, minimum 1 day, maximum 3 consecutive days. "
            "1.2 Sick leave: 12 days per year; a medical certificate is required for absences of 3 or more consecutive days. "
            "1.3 Earned leave: 15 days per year, carry-forward capped at 5 days, encashment not permitted. "
            "1.4 Leave must be requested at least 2 working days in advance except for sick leave. "
            "1.5 Public holidays: 11 days per year as published in the annual calendar."
        ),
        Spacer(1, 4 * mm),
        h2("2. Expenses and reimbursement"),
        body(
            "2.1 Claims must be submitted within 30 days of the expense date; later claims require VP approval. "
            "2.2 Domestic travel: economy class, per-diem of INR 2,500 per day for cities with cost-of-living tier A, "
            "INR 1,800 for tier B. 2.3 Meals capped at INR 700 per day. 2.4 Approval limit: manager up to INR 25,000; "
            "director up to INR 1,00,000; above that requires CFO sign-off."
        ),
        Spacer(1, 4 * mm),
        h2("3. Information security"),
        body(
            "3.1 Company data must not be stored on personal cloud accounts. "
            "3.2 Customer data may only be accessed through approved systems; exports require ticket approval. "
            "3.3 Passwords: 14 characters minimum, rotate every 180 days, MFA required for all external access. "
            "3.4 Lost devices must be reported to IT within 2 hours."
        ),
        Spacer(1, 4 * mm),
        h2("4. Working hours"),
        body(
            "4.1 Core hours 10:30–16:30 local time. 4.2 Weekly hours target: 45. "
            "4.3 Overtime above 12 hours per week requires prior manager approval."
        ),
    ]
    doc.build(story)
    print("wrote public/resources/Employee_Handbook.pdf")

    # Fictional_Developer_Resume.pdf
    path = RES / "Fictional_Developer_Resume.pdf"
    doc = make(path, "Arjun Mehta — Resume")
    story = [
        h1("Arjun Mehta — Python / Django Developer"),
        body("arjun.mehta@portfolio.example · +91 98xxxxxx01 · Bengaluru, India · github.com/arjunmehta-example"),
        Spacer(1, 4 * mm),
        h2("Summary"),
        body(
            "Backend developer with 4 years of experience building Django REST APIs, data pipelines and internal tools. "
            "Comfortable owning features end to end: schema design, implementation, tests and deployment."
        ),
        Spacer(1, 3 * mm),
        h2("Experience"),
        body(
            "<b>Software Engineer — Pixelwave Systems (2023–present)</b><br/>"
            "• Built Django REST endpoints serving 2M requests/day with p95 latency under 180 ms.<br/>"
            "• Cut nightly batch runtime 40% by replacing N+1 queries with targeted aggregates.<br/>"
            "• Introduced pytest coverage gates; suite grew from 60 to 410 tests.<br/>"
            "• Mentored two juniors on code review practices."
        ),
        body(
            "<b>Junior Developer — CodeCraft Labs (2021–2023)</b><br/>"
            "• Delivered internal admin tools using Django + PostgreSQL.<br/>"
            "• Wrote data-migration scripts for a 500k-row customer table with zero downtime."
        ),
        Spacer(1, 3 * mm),
        h2("Skills"),
        body(
            "Python, Django, Django REST Framework, PostgreSQL, Redis, Celery, Docker, "
            "GitHub Actions, pytest, HTML/CSS, basic React."
        ),
        Spacer(1, 3 * mm),
        h2("Education"),
        body("B.E. Computer Science — Visvesvaraya Technological University (2021)."),
        Spacer(1, 3 * mm),
        h2("Projects"),
        body(
            "• LeaveTrack — open-source leave tracker in Django with iCal export (github.com/arjunmehta-example/leavetrack).<br/>"
            "• SQL Coach — interactive SQL practice site, 8k monthly visitors."
        ),
    ]
    doc.build(story)
    print("wrote public/resources/Fictional_Developer_Resume.pdf")

    # Python_Developer_Job_Description.pdf
    path = RES / "Python_Developer_Job_Description.pdf"
    doc = make(path, "Python Developer Job Description")
    story = [
        h1("Python Developer (Django) — Northstar Technologies"),
        body("Location: Bengaluru (hybrid) · Type: Full-time · Experience: 3–5 years · Fictional posting for demonstration."),
        Spacer(1, 4 * mm),
        h2("Role"),
        body(
            "Own backend features for our employee management and reporting products: design APIs, write clean tested "
            "code, and work with design and QA to ship weekly."
        ),
        Spacer(1, 3 * mm),
        h2("Must have"),
        body(
            "• 3+ years of professional Python; strong Django and Django REST Framework.<br/>"
            "• Solid SQL (PostgreSQL) including query optimisation and indexes.<br/>"
            "• Test discipline: pytest, fixtures, CI pipelines.<br/>"
            "• Experience with Git-based workflows and code review.<br/>"
            "• Comfortable debugging production issues from logs and metrics."
        ),
        Spacer(1, 3 * mm),
        h2("Good to have"),
        body(
            "• Celery/Redis background jobs. • Docker and GitHub Actions. "
            "• Exposure to React or server-rendered templates. • Prior work on search/filter performance."
        ),
        Spacer(1, 3 * mm),
        h2("Interview process"),
        body(
            "1) Portfolio screen (30 min) 2) Practical Django task (take-home, 3 hours) "
            "3) Technical discussion (60 min) 4) Culture fit (30 min)."
        ),
        Spacer(1, 3 * mm),
        h2("How to apply"),
        body("Send your resume and a link to one project you are proud of. Mention 'EMS' in the subject line."),
    ]
    doc.build(story)
    print("wrote public/resources/Python_Developer_Job_Description.pdf")

    # Company_Profile.pdf + Sample_Invoice.pdf + Expense_Receipts.pdf (secondary)
    path = RES / "Company_Profile.pdf"
    doc = make(path, "Northstar Company Profile")
    story = [
        h1("Northstar Technologies — Company Profile"),
        body("Fictional company used across all masterclass demonstrations."),
        Spacer(1, 4 * mm),
        styled_table(
            ["Fact", "Value"],
            [
                ["Founded", "2016"],
                ["Headquarters", "Bengaluru, India"],
                ["Employees", "200"],
                ["Products", "Employee Management System, Reporting Add-on"],
                ["Industries served", "Logistics, retail, healthcare, education"],
                ["Annual revenue (FY26)", "INR 42 crore (fictional)"],
            ],
            [45 * mm, 110 * mm],
        ),
    ]
    doc.build(story)
    print("wrote public/resources/Company_Profile.pdf")

    path = RES / "Sample_Invoice.pdf"
    doc = make(path, "Sample Invoice")
    story = [
        h1("INVOICE NS-2026-0417"),
        body("Northstar Technologies (fictional) → BrightPath Logistics (fictional)"),
        Spacer(1, 4 * mm),
        styled_table(
            ["Item", "Qty", "Rate (INR)", "Amount (INR)"],
            [
                ["EMS annual licence — 250 seats", "1", "420000", "420000"],
                ["Onboarding workshop (half day)", "2", "35000", "70000"],
                ["Priority support add-on", "1", "48000", "48000"],
                ["GST 18%", "", "", "96840"],
                ["Total", "", "", "634840"],
            ],
            [70 * mm, 20 * mm, 30 * mm, 30 * mm],
        ),
        Spacer(1, 4 * mm),
        body("Payment terms: 30 days. Due date: 15 December 2026."),
    ]
    doc.build(story)
    print("wrote public/resources/Sample_Invoice.pdf")

    path = RES / "Expense_Receipts.pdf"
    doc = make(path, "Expense Receipts")
    story = [h1("Expense Receipts — November 2026"), Spacer(1, 3 * mm)]
    receipts = [
        ("R-8841", "2026-11-03", "Cab — airport to office", "640"),
        ("R-8842", "2026-11-04", "Client lunch — Coral Creek", "1,850"),
        ("R-8843", "2026-11-07", "Conference ticket — AI Summit", "4,999"),
        ("R-8844", "2026-11-09", "Team dinner — sprint close", "3,260"),
        ("R-8845", "2026-11-12", "Stationery and whiteboard markers", "745"),
    ]
    story.append(styled_table(["Receipt", "Date", "Description", "Amount (INR)"], [list(r) for r in receipts], [25 * mm, 28 * mm, 75 * mm, 30 * mm]))
# --------------------------------------------------------------------------
# XLSX resources
# --------------------------------------------------------------------------

def build_xlsx_resources() -> None:
    from openpyxl import Workbook
    from openpyxl.chart import BarChart, PieChart, Reference
    from openpyxl.formatting.rule import CellIsRule
    from openpyxl.styles import Font, PatternFill
    from openpyxl.utils import get_column_letter

    HEAD_FILL = PatternFill("solid", fgColor="EFEEE9")
    HEAD_FONT = Font(bold=True)
    ACCENT_FILL = PatternFill("solid", fgColor="F3E7E1")

    def style_header(ws, row: int, cols: int) -> None:
        for c in range(1, cols + 1):
            cell = ws.cell(row=row, column=c)
            cell.fill = HEAD_FILL
            cell.font = HEAD_FONT

    def autosize(ws, max_width: int = 42) -> None:
        for col in ws.columns:
            length = max((len(str(c.value)) if c.value is not None else 0) for c in col)
            ws.column_dimensions[get_column_letter(col[0].column)].width = min(max(10, length + 2), max_width)

    # Project_Task_Tracker.xlsx — formulas + conditional formatting + chart
    wb = Workbook()
    ws = wb.active
    ws.title = "Tasks"
    ws.append(["task_id", "title", "department", "assignee", "status", "priority", "due_date", "hours_spent"])
    for t in TASKS:
        ws.append(list(t))
    style_header(ws, 1, 8)
    autosize(ws)
    red = PatternFill("solid", fgColor="F4CCCC")
    amber = PatternFill("solid", fgColor="FCE5CD")
    green = PatternFill("solid", fgColor="D9EAD3")
    ws.conditional_formatting.add(f"A2:H{ws.max_row}", CellIsRule(operator="equal", formula=['"Overdue"'], fill=red))
    ws.conditional_formatting.add(f"E2:E{ws.max_row}", CellIsRule(operator="equal", formula=['"Overdue"'], fill=red))
    ws.conditional_formatting.add(f"E2:E{ws.max_row}", CellIsRule(operator="equal", formula=['"In progress"'], fill=amber))
    ws.conditional_formatting.add(f"E2:E{ws.max_row}", CellIsRule(operator="equal", formula=['"Completed"'], fill=green))

    dash = wb.create_sheet("Dashboard")
    dash["A1"] = "Project Task Tracker — Dashboard"
    dash["A1"].font = Font(bold=True, size=14)
    dash["A3"] = "Status"
    dash["B3"] = "Count"
    dash["A4"], dash["A5"], dash["A6"], dash["A7"] = "Completed", "In progress", "Pending", "Overdue"
    for i, label in enumerate(["Completed", "In progress", "Pending", "Overdue"], start=4):
        dash.cell(row=i, column=2, value=f'=COUNTIF(Tasks!E:E,"{label}")')
    dash["A9"] = "Total tasks"
    dash["B9"] = "=COUNTA(Tasks!A:A)-1"
    dash["A10"] = "Completion %"
    dash["B10"] = "=IF(B9=0,0,B4/B9)"
    dash["B10"].number_format = "0%"
    dash["A11"] = "Total hours spent"
    dash["B11"] = "=SUM(Tasks!H:H)"
    style_header(dash, 3, 2)
    for cell in ("A9", "A10", "A11"):
        dash[cell].font = HEAD_FONT
    autosize(dash)

    chart = BarChart()
    chart.title = "Tasks by status"
    chart.y_axis.title = "Count"
    data = Reference(dash, min_col=2, min_row=3, max_row=7)
    cats = Reference(dash, min_col=1, min_row=4, max_row=7)
    chart.add_data(data, titles_from_data=True)
    chart.set_categories(cats)
    chart.height, chart.width = 8, 14
    dash.add_chart(chart, "D3")

    pie = PieChart()
    pie.title = "Status share"
    pie.add_data(data, titles_from_data=True)
    pie.set_categories(cats)
    pie.height, pie.width = 8, 10
    dash.add_chart(pie, "D20")
    wb.save(RES / "Project_Task_Tracker.xlsx")
    print("wrote public/resources/Project_Task_Tracker.xlsx")

    # Employee_Master.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Employees"
    ws.append(["employee_id", "name", "email", "department", "status", "joined_on", "annual_salary_inr"])
    for e in EMPLOYEES:
        ws.append(list(e))
    style_header(ws, 1, 7)
    autosize(ws)
    stats = wb.create_sheet("Stats")
    stats["A1"] = "Headcount by department"
    stats["A1"].font = Font(bold=True, size=13)
    stats["A3"], stats["B3"] = "Department", "Count"
    for i, dept in enumerate(["Engineering", "QA", "Design", "Support", "Sales"], start=4):
        stats.cell(row=i, column=1, value=dept)
        stats.cell(row=i, column=2, value=f'=COUNTIF(Employees!D:D,"{dept}")')
    stats["A10"] = "Active employees"
    stats["B10"] = '=COUNTIF(Employees!E:E,"Active")'
    stats["A11"] = "Average salary"
    stats["B11"] = "=AVERAGE(Employees!G2:G21)"
    stats["B11"].number_format = '#,##0'
    style_header(stats, 3, 2)
    autosize(stats)
    wb.save(RES / "Employee_Master.xlsx")
    print("wrote public/resources/Employee_Master.xlsx")

    # Monthly_Sales_Data.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Sales"
    ws.append(["month", "region", "revenue_inr"])
    for row in SALES:
        ws.append(list(row))
    style_header(ws, 1, 3)
    autosize(ws)
    pivot = wb.create_sheet("By month")
    pivot["A1"], pivot["B1"] = "Month", "Total revenue"
    pivot["A1"].font = pivot["B1"].font = HEAD_FONT
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    for i, m in enumerate(months, start=2):
        pivot.cell(row=i, column=1, value=m)
        pivot.cell(row=i, column=2, value=f'=SUMIF(Sales!A:A,A{i},Sales!C:C)')
        pivot.cell(row=i, column=2).number_format = '#,##0'
    autosize(pivot)
    chart = BarChart()
    chart.title = "Monthly revenue (INR)"
    data = Reference(pivot, min_col=2, min_row=1, max_row=13)
    cats = Reference(pivot, min_col=1, min_row=2, max_row=13)
    chart.add_data(data, titles_from_data=True)
    chart.set_categories(cats)
    chart.height, chart.width = 9, 18
    pivot.add_chart(chart, "D2")
    wb.save(RES / "Monthly_Sales_Data.xlsx")
    print("wrote public/resources/Monthly_Sales_Data.xlsx")

    # QA_Test_Cases.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Test cases"
    ws.append(["test_case_id", "scenario", "preconditions", "test_steps", "expected_result", "priority"])
    cases = [
        ("TC-001", "Search by full name", "3 seeded employees exist", "Open /?q=Asha Menon", "Only Asha Menon listed", "High"),
        ("TC-002", "Search partial email", "Seeded data", "Open /?q=rahul@", "Only Rahul Verma listed", "High"),
        ("TC-003", "Case-insensitive search", "Seeded data", "Open /?q=ASHA", "Asha Menon listed", "High"),
        ("TC-004", "Department filter", "Seeded data", "Open /?department=Engineering", "Only Engineering rows; count matches", "High"),
        ("TC-005", "Status filter", "Seeded data", "Open /?status=On leave", "Only on-leave rows", "Medium"),
        ("TC-006", "Combined filters", "Seeded data", "Open /?department=QA&status=Active", "Intersection only", "High"),
        ("TC-007", "Empty result", "Seeded data", "Open /?q=zzz-nothing", "0 employees message shown", "Medium"),
        ("TC-008", "Reset link", "Filters applied", "Click Reset", "All rows restored, inputs cleared", "Medium"),
        ("TC-009", "URL shareability", "Filters applied", "Copy URL, open in new tab", "Same filtered view", "Medium"),
        ("TC-010", "No-match keeps count at 0", "Seeded data", "Search nonsense term", "Count shows 0 employees", "Low"),
        ("TC-011", "Special characters in query", "Seeded data", "Open /?q=test'", "200 response, no 500 error", "High"),
        ("TC-012", "Status chip colour + text", "Seeded data", "Inspect status cell", "Text label present, not colour alone", "Low"),
    ]
    for c in cases:
        ws.append(list(c))
    style_header(ws, 1, 6)
    autosize(ws, max_width=50)
    wb.save(RES / "QA_Test_Cases.xlsx")
    print("wrote public/resources/QA_Test_Cases.xlsx")

    # Lead_Research_Template.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Leads"
    ws.append(["company", "industry", "employees", "city", "fit_reason", "source_url", "score", "contact_role"])
    for lead in LEADS:
        ws.append([lead[0], lead[1], lead[2], lead[3], lead[4], lead[5], lead[6], "Head of Operations"])
    style_header(ws, 1, 8)
    autosize(ws, max_width=46)
    wb.save(RES / "Lead_Research_Template.xlsx")
    print("wrote public/resources/Lead_Research_Template.xlsx")

    # Expense_Tracker.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Expenses"
    ws.append(["receipt_id", "date", "category", "description", "amount_inr"])
    rows = [
        ("R-8841", "2026-11-03", "Travel", "Cab — airport to office", 640),
        ("R-8842", "2026-11-04", "Meals", "Client lunch — Coral Creek", 1850),
        ("R-8843", "2026-11-07", "Training", "Conference ticket — AI Summit", 4999),
        ("R-8844", "2026-11-09", "Meals", "Team dinner — sprint close", 3260),
        ("R-8845", "2026-11-12", "Supplies", "Stationery and markers", 745),
        ("R-8846", "2026-11-14", "Travel", "Pune trip — train", 1180),
        ("R-8847", "2026-11-18", "Software", "Design tool monthly seat", 999),
    ]
    for r in rows:
        ws.append(list(r))
    style_header(ws, 1, 5)
    ws["G1"] = "Total"
    ws["G2"] = "=SUM(E2:E8)"
    ws["G3"] = "Meals total"
    ws["G4"] = '=SUMIF(C:C,"Meals",E:E)'
    autosize(ws)
    wb.save(RES / "Expense_Tracker.xlsx")
    print("wrote public/resources/Expense_Tracker.xlsx")

    # Employee_Attendance.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Attendance"
    ws.append(["employee_id", "week", "days_present", "days_remote", "leaves"])
    import random

    random.seed(42)
    for e in EMPLOYEES[:15]:
        for week in ("2026-W44", "2026-W45", "2026-W46"):
            present = random.randint(3, 5)
            remote = random.randint(0, 2)
            leaves = max(0, 5 - present - remote)
            ws.append([e[0], week, present, remote, leaves])
    style_header(ws, 1, 5)
    autosize(ws)
    wb.save(RES / "Employee_Attendance.xlsx")
    print("wrote public/resources/Employee_Attendance.xlsx")

    # Leave_Requests.xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Requests"
    ws.append(["request_id", "employee", "type", "start", "end", "days", "status"])
    rows = [
        ("LR-01", "Asha Menon", "Casual", "2026-11-24", "2026-11-25", 2, "Pending"),
        ("LR-02", "Rahul Verma", "Sick", "2026-11-10", "2026-11-12", 3, "Approved"),
        ("LR-03", "Meera Iyer", "Earned", "2026-12-21", "2026-12-31", 9, "Pending"),
        ("LR-04", "Kabir Singh", "Casual", "2026-11-17", "2026-11-17", 1, "Approved"),
        ("LR-05", "Priya Nair", "Casual", "2026-12-01", "2026-12-02", 2, "Rejected"),
        ("LR-06", "Sara Khan", "Sick", "2026-11-26", "2026-11-27", 2, "Pending"),
        ("LR-07", "Dev Patel", "Earned", "2026-12-08", "2026-12-12", 5, "Approved"),
        ("LR-08", "Nisha Rao", "Casual", "2026-11-20", "2026-11-20", 1, "Approved"),
    ]
    for r in rows:
        ws.append(list(r))
    style_header(ws, 1, 7)
    autosize(ws)
    wb.save(RES / "Leave_Requests.xlsx")
    print("wrote public/resources/Leave_Requests.xlsx")

    # Sample structured research output (G tier)
    wb = Workbook()
    ws = wb.active
    ws.title = "Research output"
    ws.append(["company", "industry", "employees", "city", "fit_reason", "source_url", "score"])
    for lead in LEADS:
        ws.append(list(lead))
    style_header(ws, 1, 7)
    autosize(ws, max_width=46)
    wb.save(RES / "Sample_Lead_Research_Output.xlsx")
    print("wrote public/resources/Sample_Lead_Research_Output.xlsx")


# --------------------------------------------------------------------------
# PPTX resources
# --------------------------------------------------------------------------

def build_pptx_resources() -> None:
    from pptx import Presentation
    from pptx.dml.color import RGBColor
    from pptx.util import Inches, Pt

    ACCENT = RGBColor(0xB5, 0x6E, 0x50)
    TEXT = RGBColor(0x24, 0x24, 0x24)
    BG = RGBColor(0xFA, 0xF9, 0xF6)

    def add_title(prs: Presentation, text: str, subtitle: str = "") -> None:
        slide = prs.slides.add_slide(prs.slide_layouts[6])
        box = slide.shapes.add_textbox(Inches(0.8), Inches(2.4), Inches(8.4), Inches(1.4))
        tf = box.text_frame
        p = tf.paragraphs[0]
        p.text = text
        p.font.size = Pt(36)
        p.font.bold = True
        p.font.color.rgb = TEXT
        if subtitle:
            p2 = tf.add_paragraph()
            p2.text = subtitle
            p2.font.size = Pt(18)
            p2.font.color.rgb = ACCENT
        fill = slide.background.fill
        fill.solid()
        fill.fore_color.rgb = BG

    def add_bullets(prs: Presentation, title: str, items: list[str]) -> None:
        slide = prs.slides.add_slide(prs.slide_layouts[6])
        head = slide.shapes.add_textbox(Inches(0.7), Inches(0.5), Inches(8.6), Inches(0.9))
        hp = head.text_frame.paragraphs[0]
        hp.text = title
        hp.font.size = Pt(28)
        hp.font.bold = True
        hp.font.color.rgb = TEXT
        body = slide.shapes.add_textbox(Inches(0.9), Inches(1.6), Inches(8.2), Inches(3.6))
        tf = body.text_frame
        tf.word_wrap = True
        for i, item in enumerate(items):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.text = item
            p.level = 0
            p.font.size = Pt(18)
            p.font.color.rgb = TEXT
            p.space_after = Pt(10)
        fill = slide.background.fill
        fill.solid()
        fill.fore_color.rgb = BG

    # Sample_Management_Presentation.pptx
    prs = Presentation()
    add_title(prs, "EMS 2.4 — Management Review", "Northstar Technologies (fictional) · 14 November 2026")
    add_bullets(prs, "Where we are", [
        "15 tracked tasks: 5 completed, 4 in progress, 4 pending, 2 overdue",
        "Search & filter feature implemented with 7 passing tests",
        "Release 2.4.1 scoped to bug fixes only",
    ])
    add_bullets(prs, "Completed this week", [
        "T-001 Design review — onboarding flow",
        "T-002 Employee API endpoint (2M req/day target)",
        "T-003 Regression test pack for 2.4",
        "T-004 Staging database migration",
        "T-005 Release notes 2.4 published",
    ])
    add_bullets(prs, "Risks", [
        "T-011 flaky auth test undermines nightly confidence",
        "T-012 legacy endpoint still called by two internal scripts",
        "December sales figures pending from Finance (blocks T-010)",
    ])
    add_bullets(prs, "Decisions needed", [
        "Approve 2.4.1 scope: bug fixes only",
        "Confirm owner for legacy endpoint after Dev returns",
        "Prioritise FAQ refresh ahead of sales deck",
    ])
    add_bullets(prs, "Next week", [
        "Stabilise auth test (Rahul + Asha)",
        "FAQ refresh draft (Kabir)",
        "Empty-state copy delivered (Meera + Joel)",
        "Next sync: 18 November, 10:00 IST",
    ])
    prs.save(RES / "Sample_Management_Presentation.pptx")
    print("wrote public/resources/Sample_Management_Presentation.pptx")

    # Weekly_Project_Review.pptx
    prs = Presentation()
    add_title(prs, "Weekly Project Review", "Codex workflow output reference · Northstar (fictional)")
    add_bullets(prs, "Delivery", ["5 of 15 tasks completed (33%)", "4 in progress, all on schedule", "2 overdue items escalated"])
    add_bullets(prs, "Quality", ["7 pytest cases green", "No regression in 2.4 release notes", "Accessibility audit round 2 started"])
    add_bullets(prs, "Actions", ["Priya — legacy endpoint migration — 26 Nov", "Rahul — flaky auth test — 14 Nov", "Kabir — FAQ refresh — 21 Nov"])
    prs.save(RES / "Weekly_Project_Review.pptx")
    print("wrote public/resources/Weekly_Project_Review.pptx")

    # AI_Adoption_Report.pptx
    prs = Presentation()
    add_title(prs, "AI Adoption — Industry Snapshot", "For discussion; cite publishers on camera")
    add_bullets(prs, "Why this matters", [
        "News clippings in the workspace show reskilling and workflow change",
        "Use published headlines only — never invent statistics",
    ])
    add_bullets(prs, "Discussion", [
        "Which of your workflows is mostly manual today?",
        "Where would verification still be required?",
        "What data must never leave your organisation?",
    ])
    prs.save(RES / "AI_Adoption_Report.pptx")
    print("wrote public/resources/AI_Adoption_Report.pptx")


# --------------------------------------------------------------------------
# Prompt library + bundle
# --------------------------------------------------------------------------

def build_prompts_json() -> None:
    """Convert src/data/prompts.ts into public/prompts/prompts.json via esbuild + node."""
    import shutil
    import subprocess
    import tempfile

    npx = shutil.which("npx") or shutil.which("npx.cmd")
    if not npx:
        raise RuntimeError("npx not found on PATH — install Node.js first")

    out_dir = Path(tempfile.mkdtemp(prefix="prompts_export_"))
    out_file = out_dir / "prompts.mjs"
    subprocess.run(
        [
            npx,
            "esbuild",
            str(ROOT / "src" / "data" / "prompts.ts"),
            "--format=esm",
            f"--outfile={out_file}",
        ],
        cwd=ROOT,
        check=True,
    )
    node_script = (
        "import { pathToFileURL } from 'node:url'; "
        "import { writeFileSync } from 'node:fs'; "
        "const m = await import(pathToFileURL(process.argv[1]).href); "
        "writeFileSync(process.argv[2], JSON.stringify(m.promptMap, null, 2)); "
        "console.log('prompts:', Object.keys(m.promptMap).length);"
    )
    result = subprocess.run(
        [
            "node",
            "--input-type=module",
            "-e",
            node_script,
            str(out_file),
            str(PROMPTS / "prompts.json"),
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    print("wrote public/prompts/prompts.json —", result.stdout.strip())


def build_image_resources() -> None:
    """Section D demo images: wireframe, receipts, invoice, charts (Pillow/matplotlib/SVG)."""
    from PIL import Image, ImageDraw, ImageFont

    FONT_DIR = Path("C:/Windows/Fonts")

    def ttf(size: int, *names: str) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
        for n in names:
            p = FONT_DIR / n
            if p.exists():
                return ImageFont.truetype(str(p), size)
        return ImageFont.load_default()

    def text_w(d: ImageDraw.ImageDraw, s: str, f) -> int:
        box = d.textbbox((0, 0), s, font=f)
        return box[2] - box[0]

    # ---------- 1. Leave-management wireframe (PNG, Pillow) ----------
    W, H = 1200, 760
    img = Image.new("RGB", (W, H), "#FFFFFF")
    d = ImageDraw.Draw(img)
    f_title = ttf(28, "arialbd.ttf", "arial.ttf")
    f_h = ttf(16, "arialbd.ttf", "arial.ttf")
    f_b = ttf(14, "arial.ttf")
    f_s = ttf(12, "arial.ttf")
    border = "#B9B8B3"
    gray = "#EFEEE9"
    accent = "#B56E50"

    d.rectangle([0, 0, W, 64], fill="#F3E7E1")
    d.text((24, 18), "Leave Management", font=f_title, fill="#242424")
    d.text((W - 260, 24), "Northstar Technologies  |  HR Portal", font=f_b, fill="#666666")
    d.line([0, 64, W, 64], fill=border)

    d.rectangle([0, 64, 220, H], fill=gray)
    for i, item in enumerate(["Dashboard", "Employees", "Leave requests", "Reports", "Settings"]):
        y = 90 + i * 44
        if item == "Leave requests":
            d.rectangle([0, y - 8, 220, y + 28], fill="#F3E7E1")
            d.line([0, y - 8, 0, y + 28], fill=accent, width=3)
        d.text((20, y), item, font=f_b, fill="#242424")

    cards = [("Pending requests", "8"), ("Approved this month", "23"), ("Team on leave today", "4")]
    for i, (label, value) in enumerate(cards):
        x = 250 + i * 310
        d.rectangle([x, 90, x + 290, 180], outline=border, fill="#FFFFFF")
        d.text((x + 16, 104), label, font=f_s, fill="#666666")
        d.text((x + 16, 128), value, font=f_title, fill=accent)

    cols = [(250, 170), (420, 150), (570, 190), (760, 140)]
    headers = ["Employee", "Leave type", "Dates", "Status"]
    d.rectangle([250, 210, 900, 250], fill=gray, outline=border)
    for (x, _), htxt in zip(cols, headers):
        d.text((x + 10, 222), htxt, font=f_h, fill="#242424")
    rows = [
        ("Asha Menon", "Annual leave", "24-28 Nov 2026", "Pending"),
        ("Dev Patel", "Sick leave", "02-03 Dec 2026", "Approved"),
        ("Meera Iyer", "Annual leave", "10-14 Nov 2026", "Approved"),
        ("Rahul Verma", "Parental leave", "01 Dec - 28 Feb", "Pending"),
        ("Nisha Rao", "Casual leave", "18 Nov 2026", "Rejected"),
    ]
    for r, row in enumerate(rows):
        y = 250 + r * 44
        d.rectangle([250, y, 900, y + 44], outline=border)
        for (x, _), cell in zip(cols, row):
            d.text((x + 10, y + 14), cell, font=f_b, fill="#242424")

    d.rectangle([250, 500, 900, 700], outline=border)
    d.text((266, 516), "Request details", font=f_h, fill="#242424")
    for i, line in enumerate([
        "Employee: Asha Menon (E-1001), Engineering",
        "Type: Annual leave   Days: 5   Balance after: 12",
        "Reason: Family function in Coimbatore",
        "Approver: People Manager (pending)",
    ]):
        d.text((266, 548 + i * 30), line, font=f_b, fill="#666666")
    d.rectangle([700, 640, 790, 680], fill=gray, outline=border)
    d.text((716, 651), "Reject", font=f_h, fill="#242424")
    d.rectangle([806, 640, 890, 680], fill=accent, outline=accent)
    d.text((824, 651), "Approve", font=f_h, fill="#FFFFFF")

    d.rectangle([930, 210, 1180, 700], outline=border)
    d.text((946, 226), "Team calendar", font=f_h, fill="#242424")
    for i, (name, days) in enumerate([
        ("Asha", 5), ("Dev", 2), ("Meera", 5),
        ("Rahul", 12), ("Nisha", 1), ("Sara", 3),
    ]):
        y = 264 + i * 52
        d.text((946, y), name, font=f_s, fill="#242424")
        d.rectangle([946, y + 18, 946 + days * 16, y + 32], fill="#F3E7E1" if i % 2 else "#EFEEE9")
    d.text((946, 590), "Bars show booked", font=f_s, fill="#666666")
    d.text((946, 608), "leave in November", font=f_s, fill="#666666")

    img.save(RES / "Employee_Leave_Management_Wireframe.png")
    print("wrote Employee_Leave_Management_Wireframe.png")

    # ---------- 2. Leave-management wireframe (SVG, hand-authored) ----------
    svg_rows = "".join(
        f'<rect x="250" y="{250 + i * 44}" width="650" height="44" fill="#fff" stroke="#B9B8B3"/>'
        f'<text x="260" y="{278 + i * 44}" font-family="Inter, Arial" font-size="14" fill="#242424">{a}</text>'
        f'<text x="430" y="{278 + i * 44}" font-family="Inter, Arial" font-size="14" fill="#242424">{b}</text>'
        f'<text x="580" y="{278 + i * 44}" font-family="Inter, Arial" font-size="14" fill="#242424">{c}</text>'
        f'<text x="770" y="{278 + i * 44}" font-family="Inter, Arial" font-size="14" fill="#242424">{e}</text>'
        for i, (a, b, c, e) in enumerate(rows)
    )
    svg_cards = "".join(
        f'<rect x="{250 + i * 310}" y="90" width="290" height="90" fill="#fff" stroke="#B9B8B3"/>'
        f'<text x="{266 + i * 310}" y="120" font-family="Inter, Arial" font-size="12" fill="#666666">{label}</text>'
        f'<text x="{266 + i * 310}" y="160" font-family="Georgia, serif" font-size="30" fill="#B56E50">{value}</text>'
        for i, (label, value) in enumerate(cards)
    )
    svg_menu = "".join(
        f'<text x="20" y="{106 + i * 44}" font-family="Inter, Arial" font-size="15" fill="#242424">{item}</text>'
        for i, item in enumerate(["Dashboard", "Employees", "Leave requests", "Reports", "Settings"])
    )
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
<rect width="1200" height="760" fill="#FFFFFF"/>
<rect width="1200" height="64" fill="#F3E7E1"/>
<line y1="64" x2="1200" y2="64" stroke="#B9B8B3"/>
<text x="24" y="42" font-family="Georgia, serif" font-size="28" fill="#242424">Leave Management</text>
<text x="940" y="40" font-family="Inter, Arial" font-size="14" fill="#666666">Northstar Technologies | HR Portal</text>
<rect y="64" width="220" height="696" fill="#EFEEE9"/>
<rect y="82" width="220" height="36" fill="#F3E7E1"/>
<rect width="3" y="82" height="36" fill="#B56E50"/>
{svg_menu}
{svg_cards}
<rect x="250" y="210" width="650" height="40" fill="#EFEEE9" stroke="#B9B8B3"/>
<text x="260" y="236" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Employee</text>
<text x="430" y="236" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Leave type</text>
<text x="580" y="236" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Dates</text>
<text x="770" y="236" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Status</text>
{svg_rows}
<rect x="250" y="500" width="650" height="200" fill="#fff" stroke="#B9B8B3"/>
<text x="266" y="530" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Request details</text>
<text x="266" y="562" font-family="Inter, Arial" font-size="14" fill="#666666">Employee: Asha Menon (E-1001), Engineering</text>
<text x="266" y="592" font-family="Inter, Arial" font-size="14" fill="#666666">Type: Annual leave   Days: 5   Balance after: 12</text>
<text x="266" y="622" font-family="Inter, Arial" font-size="14" fill="#666666">Reason: Family function in Coimbatore</text>
<rect x="700" y="640" width="90" height="40" fill="#EFEEE9" stroke="#B9B8B3"/>
<text x="722" y="666" font-family="Inter, Arial" font-size="14" fill="#242424">Reject</text>
<rect x="806" y="640" width="84" height="40" fill="#B56E50"/>
<text x="822" y="666" font-family="Inter, Arial" font-size="14" fill="#FFFFFF">Approve</text>
<rect x="930" y="210" width="250" height="490" fill="#fff" stroke="#B9B8B3"/>
<text x="946" y="240" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Team calendar</text>
<text x="946" y="590" font-family="Inter, Arial" font-size="12" fill="#666666">Bars show booked</text>
<text x="946" y="608" font-family="Inter, Arial" font-size="12" fill="#666666">leave in November</text>
</svg>
"""
    (RES / "Employee_Leave_Management_Wireframe.svg").write_text(svg, encoding="utf-8")
    print("wrote Employee_Leave_Management_Wireframe.svg")

    # ---------- 3. Sample receipts (expense categorisation demo) ----------
    receipts = [
        ("sample-receipt-01.png", "BEAN & LEAF CAFE", "18 MG Road, Bengaluru", "BLC-10421", [
            ("2 x Cappuccino", "INR 360.00"),
            ("1 x Croissant", "INR 140.00"),
        ], "INR 500.00", "Client meeting - Harborline Retail", "GSTIN 29ABCDE1234F1Z5"),
        ("sample-receipt-02.png", "METRO CAB SERVICES", "Airport pickup, Bengaluru", "MCS-77213", [
            ("Kempegowda Airport to Office", "INR 680.00"),
            ("Night surge allowance", "INR 100.00"),
        ], "INR 780.00", "Travel - onsite workshop", "Trip ID MC-77213"),
        ("sample-receipt-03.png", "OFFICEMART SUPPLIES", "12 Industrial Suburb, Bengaluru", "OMS-30917", [
            ("A4 paper ream (500 sheets)", "INR 450.00"),
            ("Toner cartridge - laser", "INR 2100.00"),
        ], "INR 2550.00", "Office consumables", "GSTIN 29XYZAB9876G2Z1"),
    ]
    f_rc = ttf(15, "cour.ttf", "courbd.ttf", "consola.ttf")
    f_rb = ttf(14, "courbd.ttf", "cour.ttf")
    for fname, shop, addr, receipt_no, items, total, purpose, tax_id in receipts:
        rimg = Image.new("RGB", (420, 560), "#FFFFFF")
        rd = ImageDraw.Draw(rimg)
        y = 24
        rd.text((210 - text_w(rd, shop, f_rb) // 2, y), shop, font=f_rb, fill="#242424"); y += 26
        rd.text((210 - text_w(rd, addr, f_rc) // 2, y), addr, font=f_rc, fill="#666666"); y += 24
        rd.line([24, y, 396, y], fill="#B9B8B3"); y += 18
        rd.text((24, y), f"DATE: 2026-11-18   TIME: 10:42", font=f_rc, fill="#242424"); y += 22
        rd.text((24, y), f"RECEIPT NO: {receipt_no}", font=f_rc, fill="#242424"); y += 30
        for label, amt in items:
            rd.text((24, y), label, font=f_rc, fill="#242424")
            rd.text((396 - text_w(rd, amt, f_rc), y), amt, font=f_rc, fill="#242424")
            y += 26
        rd.line([24, y, 396, y], fill="#B9B8B3"); y += 14
        rd.text((24, y), "TOTAL", font=f_rb, fill="#242424")
        rd.text((396 - text_w(rd, total, f_rb), y), total, font=f_rb, fill="#242424"); y += 34
        rd.line([24, y, 396, y], fill="#B9B8B3"); y += 18
        for line in [f"PAID BY: Corporate Visa ****4417", f"PURPOSE: {purpose}", tax_id, "", "Thank you for your business"]:
            rd.text((24, y), line, font=f_rc, fill="#666666" if line else "#242424")
            y += 22
        rimg.save(RES / fname)
        print(f"wrote {fname}")

    # ---------- 4. Sample invoice image (multimodal extraction demo) ----------
    iimg = Image.new("RGB", (1000, 760), "#FFFFFF")
    idr = ImageDraw.Draw(iimg)
    f_iv = ttf(26, "arialbd.ttf", "arial.ttf")
    f_ib = ttf(15, "arial.ttf")
    idr.rectangle([0, 0, 1000, 90], fill="#F3E7E1")
    idr.text((40, 22), "Northstar Technologies", font=f_iv, fill="#242424")
    idr.text((40, 56), "14 Meridian Park, Bengaluru 560103  |  billing@northstar.example  |  GSTIN 29NSRCH0001A1Z9", font=f_ib, fill="#666666")
    idr.text((700, 30), "INVOICE", font=f_iv, fill="#B56E50")
    idr.text((700, 64), "INV-2026-0416", font=f_ib, fill="#242424")
    idr.text((40, 120), "Bill to: Harborline Retail Pvt Ltd", font=f_ib, fill="#242424")
    idr.text((40, 146), "22 Marina Bay Road, Chennai 600008", font=f_ib, fill="#666666")
    idr.text((620, 120), "Invoice date: 2026-11-30", font=f_ib, fill="#242424")
    idr.text((620, 146), "Payment terms: Net 30 (due 2026-12-30)", font=f_ib, fill="#242424")
    idr.rectangle([40, 190, 960, 234], fill="#EFEEE9", outline="#B9B8B3")
    for x, h in [(56, "Description"), (560, "Hours"), (660, "Rate (INR)"), (830, "Amount (INR)")]:
        idr.text((x, 203), h, font=f_rb, fill="#242424")
    line_items = [
        ("UX consultation - leave management module", "40", "2500.00", "100000.00"),
        ("REST API integration support", "24", "3000.00", "72000.00"),
        ("Accessibility audit and remediation", "16", "2750.00", "44000.00"),
    ]
    for i, (desc, hrs, rate, amt) in enumerate(line_items):
        y = 234 + i * 44
        idr.rectangle([40, y, 960, y + 44], outline="#B9B8B3")
        idr.text((56, y + 13), desc, font=f_ib, fill="#242424")
        idr.text((576, y + 13), hrs, font=f_ib, fill="#242424")
        idr.text((676, y + 13), rate, font=f_ib, fill="#242424")
        idr.text((846, y + 13), amt, font=f_ib, fill="#242424")
    ty = 234 + len(line_items) * 44 + 24
    idr.text((660, ty), "Subtotal:  INR 216000.00", font=f_ib, fill="#242424")
    idr.text((660, ty + 30), "GST (18%):   INR 38880.00", font=f_ib, fill="#242424")
    idr.rectangle([640, ty + 56, 960, ty + 100], fill="#F3E7E1", outline="#B56E50")
    idr.text((660, ty + 68), "Total due:  INR 254880.00", font=f_rb, fill="#242424")
    idr.text((40, ty + 60), "Bank: First Meridian Bank  |  A/C 0012 3456 7890  |  IFSC FMBK0001234", font=f_ib, fill="#666666")
    idr.text((40, ty + 90), "This is a fictional invoice generated for AI training demonstrations.", font=f_ib, fill="#666666")
    iimg.save(RES / "sample-invoice-image.png")
    print("wrote sample-invoice-image.png")

    # ---------- 5. Handwritten meeting notes (multimodal demo) ----------
    try:
        f_hw = ttf(30, "inkfree.ttf", "segoeprb.ttf", "comic.ttf")
    except Exception:
        f_hw = ttf(30, "segoepr.ttf", "arial.ttf")
    himg = Image.new("RGB", (900, 700), "#FDFCF8")
    hdr = ImageDraw.Draw(himg)
    for i in range(1, 13):
        hdr.line([40, 40 + i * 52, 860, 40 + i * 52], fill="#DCE4EE")
    lines = [
        "Leave module sync - 20 Nov",
        "Asha: pending queue down to 8 after batch approve",
        "Dev: API response time 180ms p95 - OK for launch",
        "Meera: wireframe v3 approved, buttons bigger",
        "Rahul: 12 regression cases ready for Monday",
        "Action: ship approve/reject emails by 27 Nov",
        "Action: Rahul pairs with Dev on filter bug",
    ]
    for i, line in enumerate(lines):
        hdr.text((56, 52 + i * 52), line, font=f_hw, fill="#1F3A5F" if i == 0 else "#22303F")
    himg.save(RES / "handwritten-meeting-notes.png")
    print("wrote handwritten-meeting-notes.png")

    # ---------- 6. Simulated software error screenshot ----------
    eimg = Image.new("RGB", (1100, 640), "#1E1E1E")
    edr = ImageDraw.Draw(eimg)
    f_c = ttf(15, "consola.ttf", "cour.ttf")
    f_cb = ttf(15, "consolab.ttf", "courbd.ttf", "cour.ttf")
    edr.rectangle([0, 0, 1100, 36], fill="#3C3C3C")
    edr.text((14, 9), "terminal - manage.py runserver - SIMULATED DEMO SCREENSHOT", font=f_c, fill="#CCCCCC")
    log_lines = [
        ("$ python manage.py runserver", "#CCCCCC"),
        ("Watching for file changes with StatReloader", "#9CDCFE"),
        ("Performing system checks...", "#9CDCFE"),
        ("System check identified no issues (0 silenced).", "#9CDCFE"),
        ("November 21, 2026 - 14:02:11", "#6A9955"),
        ("Starting development server at http://127.0.0.1:8000/", "#9CDCFE"),
        ("Quit the server with CONTROL-C.", "#9CDCFE"),
        ("", "#CCCCCC"),
        ("[21/Nov/2026 14:02:19] \"GET /api/employees/ HTTP/1.1\" 200 4821", "#CCCCCC"),
        ("Traceback (most recent call last):", "#D7BA7D"),
        ("  File \"ems/api/views.py\", line 42, in employee_list", "#D7BA7D"),
        ("    queryset = queryset.filter(department=dept)", "#D7BA7D"),
        ("ValueError: field expected a department id, got 'all'", "#F44747"),
        ("", "#CCCCCC"),
        ("[SIMULATED ERROR - generated for the debugging demo, not a real failure]", "#569CD6"),
    ]
    for i, (line, color) in enumerate(log_lines):
        edr.text((16, 56 + i * 24), line, font=f_cb if color == "#F44747" else f_c, fill=color)
    eimg.save(RES / "software-error-screenshot.png")
    print("wrote software-error-screenshot.png")

    # ---------- 7. Business chart reference (matplotlib) ----------
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt

        regions = ["North", "South", "East", "West"]
        quarters = [("Q1", 0, 3), ("Q2", 3, 6), ("Q3", 6, 9), ("Q4", 9, 12)]
        data = {
            r: [sum(v for m, reg, v in SALES[s:e] if reg == r) // 1000 for _, s, e in quarters]
            for r in regions
        }
        fig, ax = plt.subplots(figsize=(11, 6), dpi=130)
        fig.patch.set_facecolor("#FAF9F6")
        ax.set_facecolor("#FAF9F6")
        colors = ["#B56E50", "#8A9A5B", "#7D8BA6", "#C4A26C"]
        import numpy as np
        x = np.arange(len(quarters))
        width = 0.2
        for i, r in enumerate(regions):
            ax.bar(x + i * width, data[r], width, label=r, color=colors[i], edgecolor="#D8D7D2")
        ax.set_xticks(x + width * 1.5)
        ax.set_xticklabels([q for q, _, _ in quarters])
        ax.set_title("Northstar Technologies - Quarterly sales by region (INR thousands)")
        ax.legend(frameon=False)
        ax.spines[["top", "right"]].set_visible(False)
        ax.grid(axis="y", color="#D8D7D2", linewidth=0.6)
        fig.tight_layout()
        fig.savefig(RES / "sample-business-chart.png", facecolor=fig.get_facecolor())
        plt.close(fig)
        print("wrote sample-business-chart.png")
    except Exception as exc:  # matplotlib optional for this tier
        print(f"skipped sample-business-chart.png ({exc})")

    # ---------- 8. Technical architecture diagram (SVG) ----------
    arch = """<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="560" viewBox="0 0 1100 560">
<rect width="1100" height="560" fill="#FAF9F6"/>
<text x="550" y="38" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#242424">Recording workspace - technical architecture</text>
<rect x="40" y="90" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="150" y="128" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Browser</text>
<text x="150" y="152" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">Fullscreen 1920x1080</text>
<rect x="40" y="230" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="150" y="268" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">React + TS (Vite)</text>
<text x="150" y="292" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">sidebar, tabs, prompts, simulators</text>
<rect x="40" y="370" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="150" y="408" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Static build</text>
<text x="150" y="432" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">public/ downloads + prompts.json</text>
<rect x="440" y="160" width="240" height="110" fill="#F3E7E1" stroke="#B56E50"/>
<text x="560" y="204" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Demo project (Django EMS)</text>
<text x="560" y="228" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">ems-before / ems-after ZIPs</text>
<text x="560" y="248" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">pytest suite in ems-after</text>
<rect x="440" y="330" width="240" height="110" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="560" y="374" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Python generators</text>
<text x="560" y="398" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">scripts/ - resources, diagrams,</text>
<text x="560" y="418" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">wireframe, receipts, invoices</text>
<rect x="840" y="90" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="950" y="128" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Claude Desktop</text>
<text x="950" y="152" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">Artifacts, MCP connectors</text>
<rect x="840" y="230" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="950" y="268" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Codex CLI</text>
<text x="950" y="292" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">repo-level agentic workflow</text>
<rect x="840" y="370" width="220" height="90" fill="#EFEEE9" stroke="#D8D7D2"/>
<text x="950" y="408" text-anchor="middle" font-family="Inter, Arial" font-size="15" font-weight="700" fill="#242424">Claude Code / hooks</text>
<text x="950" y="432" text-anchor="middle" font-family="Inter, Arial" font-size="12" fill="#666666">PostToolUse ruff hook</text>
<defs><marker id="a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#666666"/></marker></defs>
<line x1="260" y1="135" x2="436" y2="185" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<line x1="260" y1="275" x2="436" y2="245" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<line x1="260" y1="415" x2="436" y2="405" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<line x1="680" y1="215" x2="836" y2="150" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<line x1="680" y1="245" x2="836" y2="270" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<line x1="680" y1="400" x2="836" y2="415" stroke="#666666" stroke-width="1.6" marker-end="url(#a)"/>
<text x="550" y="530" text-anchor="middle" font-family="Inter, Arial" font-size="13" fill="#666666">Left: workspace stack. Centre: demonstration assets. Right: official AI tools used in the recording.</text>
</svg>
"""
    (RES / "technical-architecture-diagram.svg").write_text(arch, encoding="utf-8")
    print("wrote technical-architecture-diagram.svg")

    # ---------- 9. Expense receipts PDF (S tier companion) ----------
    from reportlab.lib.pagesizes import A4
    from reportlab.pdfgen import canvas as rl_canvas

    pdf_path = RES / "Expense_Receipts.pdf"
    c = rl_canvas.Canvas(str(pdf_path), pagesize=A4)
    pw, ph = A4
    for shop, addr, items, total, purpose in [
        ("BEAN & LEAF CAFE", "18 MG Road, Bengaluru", [("2 x Cappuccino", "360.00"), ("1 x Croissant", "140.00")], "500.00", "Client meeting - Harborline Retail"),
        ("METRO CAB SERVICES", "Airport pickup, Bengaluru", [("Kempegowda Airport to Office", "680.00"), ("Night surge allowance", "100.00")], "780.00", "Travel - onsite workshop"),
        ("OFFICEMART SUPPLIES", "12 Industrial Suburb, Bengaluru", [("A4 paper ream (500 sheets)", "450.00"), ("Toner cartridge - laser", "2100.00")], "2550.00", "Office consumables"),
    ]:
        c.setFont("Helvetica-Bold", 16)
        c.drawString(70, ph - 90, shop)
        c.setFont("Helvetica", 11)
        c.drawString(70, ph - 112, addr)
        c.drawString(70, ph - 134, "Date: 2026-11    Paid by: Corporate Visa ****4417")
        c.line(70, ph - 148, pw - 70, ph - 148)
        y = ph - 180
        c.setFont("Courier", 11)
        for label, amt in items:
            c.drawString(70, y, label)
            c.drawRightString(pw - 70, y, f"INR {amt}")
            y -= 24
        c.line(70, y + 8, pw - 70, y + 8)
        c.setFont("Courier-Bold", 12)
        c.drawString(70, y - 20, "TOTAL")
        c.drawRightString(pw - 70, y - 20, f"INR {total}")
        c.setFont("Helvetica", 10)
        c.setFillColorRGB(0.4, 0.4, 0.4)
        c.drawString(70, y - 56, f"Purpose: {purpose}")
        c.drawString(70, y - 76, "Fictional sample generated for AI demonstration - Northstar Technologies")
        c.setFillColorRGB(0, 0, 0)
        c.showPage()
    c.save()
    print("wrote Expense_Receipts.pdf")


def build_bundle() -> None:
    target = RES / "all-demo-resources.zip"
    if target.exists():
        target.unlink()
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as zf:
        for file in sorted(RES.glob("*")):
            if file.is_file() and file.name != target.name:
                zf.write(file, file.name)
        prompts_file = PROMPTS / "prompts.json"
        if prompts_file.exists():
            zf.write(prompts_file, "prompts/prompts.json")
    print(f"wrote public/resources/all-demo-resources.zip ({target.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    RES.mkdir(parents=True, exist_ok=True)
    PROMPTS.mkdir(parents=True, exist_ok=True)
    build_text_resources()
    build_docx_resources()
    build_pdf_resources()
    build_xlsx_resources()
    build_pptx_resources()
    build_image_resources()
    build_prompts_json()
    build_bundle()
    print("resource generation complete")
