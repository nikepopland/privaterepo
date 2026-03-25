# ARCHITECTURE_V2.md - System Architecture

This document outlines the roles of each agent and the data flow in the V2 pipeline.

## Agent Roles

1.  **main**:
    -   **Role**: Orchestrator & Validator
    -   **Responsibilities**: Initiates the pipeline, sends tasks to other agents, validates their output (proofs, counts, read-backs), and makes final decisions. Does not perform the actual work.

2.  **facebook_rpa**:
    -   **Role**: Executor & File System Bridge
    -   **Responsibilities**: Interacts with the Windows file system, reads raw data from ESUIT exports, normalizes it into a standard JSON format, enriches it with data from the assignments CSV, and places artifacts in the canonical V2 folders.

3.  **ai_analyst**:
    -   **Role**: Content Analyst
    -   **Responsibilities**: Receives a single normalized post, performs analysis, determines a "ДА/НЕТ" decision, and generates response drafts. Outputs a structured JSON `analysis_package`. Uses a cost-effective model (Gemini 2.0 Flash).

4.  **crm_agent**:
    -   **Role**: CRM Writer & Verifier
    -   **Responsibilities**: Receives an `analysis_package`, writes the data to the correct tabs in Google Sheets, performs deduplication/upserts, and **MUST** verify every write by reading the data back. Uses a powerful model for structured data manipulation (Gemini 2.5 Pro).

## Post Status Lifecycle

A post moves through the following statuses during the pipeline:

1.  **COLLECTED**: Raw data exported by ESUIT exists on disk.
2.  **NORMALIZED**: `facebook_rpa` has processed the raw data into a canonical `post_<post_id>.json` file.
3.  **ANALYZED**: `ai_analyst` has processed the normalized JSON and produced an `analysis_package` JSON file.
4.  **WRITTEN_TO_SHEETS**: `crm_agent` has successfully written the analysis package to Google Sheets and verified the write.

---
*Migrated from legacy workspace-main on 2026-03-24*
