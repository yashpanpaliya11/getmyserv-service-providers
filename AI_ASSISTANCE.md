# AI assistance and review

## What Codex contributed

Codex drafted and revised the Next.js and TypeScript code, styling, fictional records, Node route, SQL script, documentation, five manual test cases and bug report. Earlier design work included generated illustrations. The final project uses initials and a black-and-white layout, with no portraits, hero artwork or ratings.

## Development checks performed by Codex

- Reviewed the route, data validation, filtering and reset logic. Ran npm install, lint, type checking and a production build.
- Used curl and local checks to inspect the API, including 400, 405 and 500 responses. Restored the temporarily moved data file and confirmed that GET worked again.
- Ran SQLite in memory and compared all ten rows with the live JSON response.
- Used browser tools to exercise the running app and inspect desktop and mobile layouts. Reproduced and fixed clipped labels at 320 px. Blocked and then retried the provider request to check the error and loading states.

The results in [TESTING.md](docs/TESTING.md) describe these AI-assisted development checks. Mobile checks used browser emulation. No physical phone or Postman session was used by Codex.

## Candidate review — pending

- [ ] Read the code and explain how the API, filters and SQL work.
- [ ] Run the project and repeat the five cases personally. Record any different results separately.
- [ ] Send the request in Postman and take genuine screenshots.
- [ ] Record the walkthrough in your own words.

Only the candidate should mark these personal-review items complete after doing them. The original Codex build was not submitted or published. This repository is being published by the assistant at the candidate’s request; the candidate’s own review and recording are still pending. The assistant has not submitted the assessment.
