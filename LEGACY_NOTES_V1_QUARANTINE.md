# LEGACY_NOTES_V1_QUARANTINE.md

This file contains V1 documentation that has been superseded by V2 versions.

## ARCHITECTURE.md (V1)
# ARCHITECTURE.md - ESUIT Pipeline v1

## High-level flow
`main (control)`  `facebook_rpa (windows/files)`  `ai_analyst (1 post  1 JSON)`  `crm_agent (clean/validate/dedupe/sheets)`  `main (summary)`

## Components
- **main**: thin orchestrator only (route tasks, collect status, report).
- **facebook_rpa**: Windows executor + file bridge.
- **ai_analyst**: pure content analysis, strict JSON output.
- **crm_agent**: ingestion, fence cleanup, schema validation, dedupe/upsert, Sheets write.

## Data flow
1. ESUIT root (`C:\Users\admin\Downloads\ESUIT Posts Exporter for Facebook\`)
2. Normalized JSON (`C:\RPA_Server\data\parsingtoanalyst\<run_id>\normalized\...`)
3. Analysis items (`C:\RPA_Server\data\esuit_analysis_items\<run_id>\<GROUP_NAME>\post_<post_id>.json`)
4. CRM inbox + manifest (`C:\RPA_Server\data\crm_inbox\<run_id>\manifest_<run_id>.json`)
5. Google Sheets tab (`ESUIT_<date>` or configured tab)
6. Summary back to `main`

## Security boundaries
- **main**: no content parsing/cleanup, no data massaging.
- **facebook_rpa**: no autonomous planning; only approved scripts/commands.
- **ai_analyst**: no ssh/exec/filesystem operations.
- **crm_agent**: no destructive ops; idempotent writes only.

## State locations
- Run state: `...\crm_inbox\<run_id>\manifest_<run_id>.json`
- Processed/dedup state: Google Sheets (`dedupe_key`, `status`, `run_id_last`, `processed_at_utc`)
- Optional local buffer on CRM failure: `workspace-crm_agent` pending-sync files.

## PIPELINE_RUNBOOK.md (V1)
# PIPELINE_RUNBOOK.md - ESUIT Prod Runbook

## A) Generate run_id
Format: `ESUIT_YYYY-MM-DD_###` (example: `ESUIT_2026-03-21_001`).

## B) Discover groups
- Source root: `C:\Users\admin\Downloads\ESUIT Posts Exporter for Facebook\`
- Group = level-2 folder
- Pick latest `posts.*.json` in each group folder

## C) Normalize per group
- Command: `node C:\RPA_Server\scripts\esuit_parse.js <posts.*.json>`
- Output into: `C:\RPA_Server\data\parsingtoanalyst\<run_id>\normalized\`

## D) Analyze per post (rate-limited)
- 1 post payload per request to `ai_analyst`
- payload: `group, post_id, date, author, post_text, comment_count, comments[0..10]`
- save each result as `post_<post_id>.json`
- include `run_id` + `schema_version=esuit_analysis_v1`

### Defaults
- timeout per post: 45s
- retries per post: 2
- concurrency: 1-3 (start with 1 for stability)

## E) Publish to CRM inbox
- Put analysis files under: `C:\RPA_Server\data\crm_inbox\<run_id>\`
- Create `manifest_<run_id>.json`

## F) CRM ingest to Sheets
- crm_agent reads manifest/folder
- cleans fences
- validates schema
- dedupe/upsert
- writes sheet tab

## Artifacts & logs
- normalized: `...\parsingtoanalyst\<run_id>\normalized\`
- analysis items: `...\esuit_analysis_items\<run_id>\<GROUP_NAME>\`
- crm inbox: `...\crm_inbox\<run_id>\`
- run manifest: `manifest_<run_id>.json`

## Definition of Done
- manifest exists
- analysis_items count matches expected
- Sheets rows added/updated reported
- summary returned to main

## Failure modes
- no `posts.*.json`: group status `no_posts_json`
- parse fail (BOM/encoding): mark fail with reason
- ai_analyst fence/echo: crm_agent cleans/validates
- Sheets auth/quota: local buffer + pending sync
- duplicates: dedupe_key policy applies

## CHECKLISTS.md (V1)
# CHECKLISTS.md

## Preflight
- [ ] run_id generated
- [ ] assignments CSV exists and readable
- [ ] ESUIT root reachable
- [ ] target sheet/tab decided

## Run
- [ ] normalization completed
- [ ] analysis items generated
- [ ] manifest created
- [ ] crm_agent ingest started

## Post-run
- [ ] rows added/updated captured
- [ ] sheet link recorded
- [ ] summary sent to main/user

## Failure triage
- [ ] identify failed stage (B/C2/D)
- [ ] capture post_id/group + reason
- [ ] retry per policy
- [ ] update status warn/fail in state

## SCHEMAS.md (V1)
# Architecture V2 Schemas

This file defines the strict JSON contracts for data as it moves through the ESUIT analysis pipeline.

---

### 1. `normalized_post`
**Source**: `facebook_rpa`
**Description**: The output of the initial collection and normalization step. It contains clean, essential data from a single Facebook post.

```json
{
  "group_url": "https://facebook.com/groups/...",
  "group_name": "XTB Inwestuj Inwestowanie...",
  "post_id": "1486166443096626",
  "post_text": "Ktos doradzi gdzie najlepiej kupic zloto...",
  "comment_count": 8,
  "reply_count": 15,
  "like_count": 2,
  "author": "maniu86",
  "author_id": "1000...",
  "profile_name": "k19gbb67 (29)",
  "comments": [
    {
      "comment_id": "123...",
      "comment_text": "...",
      "comment_url": "https://...",
      "author": "...",
      "author_id": "...",
      "author_profile_url": "https://...",
      "reply_count": 0,
      "like_count": 0,
      "timestamp": 0,
      "attachments": null,
      "replies": []
    }
  ]
}
```

---

### 2. `analysis_package`
**Source**: `ai_analyst`
**Description**: The output of the AI analysis step. It contains the final, decision-ready data structure for a single post, ready to be written to Google Sheets.

```json
{
  "post_row": {
    "group_url": "",
    // ... (truncated in original)
```

---
*Quarantined on 2026-03-24*
