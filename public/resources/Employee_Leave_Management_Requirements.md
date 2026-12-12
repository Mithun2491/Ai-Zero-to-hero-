# Employee Leave Management — Requirements (fictional)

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
