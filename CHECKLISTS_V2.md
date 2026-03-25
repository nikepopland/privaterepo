# CHECKLISTS_V2.md - Operational Checklists

## 1. Pre-flight Checklist (Before Run)
- [ ] Confirm `main` agent has network access to Google Sheets API.
- [ ] Confirm `facebook_rpa` agent has read access to ESUIT folder and `group_assignments` CSV.
- [ ] Confirm `facebook_rpa` agent has write access to the canonical `v2` data folders.
- [ ] Check `SETTINGS` tab in Google Sheet for new instructions or kill switches.
- [ ] Ensure previous run's artifacts are archived if necessary.
- [ ] Verify no schema changes are pending deployment.

## 2. Run Checklist (During Run)
- [ ] Monitor `RUN_LOG` for entries from `crm_agent`.
- [ ] Track file counts at each stage (normalized, analyzed).
- [ ] Watch for error notifications from any agent.
- [ ] Ensure `main` agent is successfully validating proofs from worker agents.

## 3. Post-run Checklist (After Run)
- [ ] Verify final counts in Sheets match the number of processed files.
- [ ] Spot-check 2-3 posts in the `POSTS` tab against the source analysis files.
- [ ] Check for any failed writes or validation errors in the `main` agent's logs.
- [ ] Generate and send the daily report.
- [ ] Archive the `RUN_ID` folders under `normalized_posts` and `analysis_posts`.

---
*Migrated from legacy workspace-main on 2026-03-24*
