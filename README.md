# AI CoE Intake & Charter Tracker

AI CoE Intake & Charter Tracker is a local-first demo app for an internal AI Center of Excellence team. It helps the team manually capture AI use case requests received through emails and meetings, structure them into the approved AI CoE charter format, track readiness, monitor GM approval, and manage handoff to AI Development.

This version is intentionally practical and internal-facing. It does not include a stakeholder intake form, GenAI API calls, email ingestion, login, cloud storage, or a backend.

## Main Users

- GM
- AI CoE Lead / Principal Data Scientist
- AI CoE team member / Data Scientist

## Local-First Demo

All data is stored in the browser using IndexedDB. Data stays on the local machine unless a user manually exports CSV, Markdown, PDF, or JSON backup files.

## Main Tabs

- Overview: GM-ready management dashboard for pipeline, approvals, handoff, bottlenecks, alignment, and value coverage.
- All Use Cases: Main operating table with filters and Add/Edit use case workflow.
- By Quarter: Q1-Q4 grouped pipeline view.
- Charter View: Selected use case rendered in the approved AI CoE charter order with Markdown/PDF export and copy.
- Strategy & KPIs: Editable reference tables for Company Strategy, Department KPIs, and AI CoE Objectives.
- Value & Impact Library: Read-only AI value taxonomy with linked use case usage counts.

## AI CoE Workflow

Unstructured emails or meeting requests come in. The AI CoE team manually captures the request, clarifies missing information, structures it into the approved charter format, tracks readiness and GM approval, then records AI Development handoff status.

## Approved Charter Template

Charter View follows this order:

1. Title
2. Context
3. Problem Statement
4. Objective
5. Roles
   - AGs / Assistant Governors
   - Sponsors
   - Business Execution Partners
   - AI Team
6. Key Business Outcomes
7. AI Solution
   - AI Solution free-text description
   - Input
   - Output
   - Out of Scope
8. Integration
9. External Reviews & Approvals
10. Timeline
11. Risks & Dependencies

## Privacy And Confidentiality

Use only fictional, non-sensitive, approved demo data in this local demo. Do not enter real confidential requests, personal data, credentials, privileged internal information, or production details unless the organization has approved the storage and handling approach.

## Production Note

A real production version would require an approved internal database, access control, audit logs, cybersecurity/privacy review, retention policy, backup approach, and integration with approved enterprise identity and data platforms.
