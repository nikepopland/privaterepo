# PIPELINE_RUNBOOK_V2.md - V2 Pipeline Runbook

This is the step-by-step process for executing a full pipeline run. `main` agent is the executor of this runbook.

## Step 1: Pre-flight Check (main)
1.  Verify all paths in `PATHS.md` are accessible.
2.  Verify the Google Sheet is accessible and all tabs exist.
3.  Check the `SETTINGS` tab for any new run parameters.
4.  Execute `CHECKLISTS_V2.md:preflight_checklist`.

## Step 2: Normalization (main -> facebook_rpa)
1.  **main**: Identify a new run folder in the ESUIT directory. Generate a new `RUN_ID`.
2.  **main**: Send task to `facebook_rpa` with `RUN_ID` and source folder path.
3.  **facebook_rpa**:
    -   Iterate through all post subfolders.
    -   For each post, read `post.json` and `comments.json`.
    -   Enrich data using `group_assignments_2026-03-19.csv`.
    -   Create a single `post_<post_id>.json` according to `SCHEMAS_V2.md:normalized_post`.
    -   Write the file to `C:\RPA_Server\data\v2\normalized_posts\<RUN_ID>\`.
4.  **main**: Request **proof** from `facebook_rpa`: file counts (input vs. output) and a sample of 1-2 created files. Validate the sample against the schema.

## Step 3: Analysis (main -> ai_analyst)
1.  **main**: Get the list of normalized files from the previous step.
2.  **main**: For each file, send a task to `ai_analyst` with the JSON content.
3.  **ai_analyst**:
    -   Process the `normalized_post` JSON.
    -   Generate the `analysis_package` JSON.
    -   Return the raw JSON object as output.
4.  **main**:
    -   Receive the `analysis_package` JSON from `ai_analyst`.
    -   **MUST VERIFY**: Validate the output against `SCHEMAS_V2.md:analysis_package`.
    -   Write the validated package to `C:\RPA_Server\data\v2\analysis_posts\<RUN_ID>\post_<post_id>.json`.

## Step 4: CRM Write (main -> crm_agent)
1.  **main**: Get the list of analysis package files.
2.  **main**: For each file, send a task to `crm_agent` with the JSON content.
3.  **crm_agent**:
    -   Parse the `analysis_package`.
    -   Upsert the `post_row` into the `POSTS` tab.
    -   Upsert each row from `comments_rows` into the `COMMENTS` tab.
    -   Log the operation in the `RUN_LOG` tab.
    -   **MUST VERIFY**: After each write operation, perform a targeted read-back from the sheet to confirm the data was written correctly.
4.  **main**: Request **proof** from `crm_agent`: the exact rows that were read back from the sheet. Compare them to the data that was sent.

## Step 5: Post-run (main)
1.  Generate the daily report according to `DAILY_REPORT_SPEC.md`.
2.  Update pipeline monitoring dashboards.
3.  Execute `CHECKLISTS_V2.md:postrun_checklist`.

---
*Migrated from legacy workspace-main on 2026-03-24*
