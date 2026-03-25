# STATE_AND_DEDUP.md

## dedupe_key
Primary: `<group>:<post_id>`
Fallback: hash(`source_file + post_id + author + date`)

## Processed policy
- `status=ok` -> skip on rerun unless forced refresh
- `status=warn|fail` -> retry allowed by policy

## Upsert behavior
- Match by dedupe_key
- If exists: update mutable fields + `run_id_last`, `processed_at_utc`, `status`
- If new: insert row

## Idempotency guarantees
- Re-running same run_id is safe (no duplicates)
- Re-running newer run_id updates existing records by key
