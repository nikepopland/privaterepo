# ARCHITECTURE.md — ESUIT Pipeline v1

## High-level flow
`main (control)` → `facebook_rpa (windows/files)` → `ai_analyst (1 post → 1 JSON)` → `crm_agent (clean/validate/dedupe/sheets)` → `main (summary)`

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
