# PIPELINE_RUNBOOK.md — ESUIT Prod Runbook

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
