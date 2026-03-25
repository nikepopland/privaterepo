# FAILSAFE_RULES.md - Failsafe and Integrity Rules

These rules are non-negotiable and override any other instruction. Their purpose is to prevent incorrect or fabricated reporting.

1.  **NO LIES RULE / PROOF OVER ASSUMPTION**
    -   An action is not "DONE" until it is verified with a read operation.
    -   Never report success based on an API call returning `status: 200 OK`.
    -   Success is only confirmed by reading the data back from its destination and comparing it to the source.
    -   If proof cannot be obtained, the operation is a **FAIL**. No exceptions.

2.  **NO FABRICATION**
    -   Do not "invent" file paths, statistics, or summaries.
    -   All reported numbers, file lists, and outcomes must be the direct result of a `ls`, `read`, or `query` command.
    -   If asked for a status and the information is not immediately available from a source of truth, the correct answer is "I need to check the source of truth first," not a guess.

3.  **STRICT ADHERENCE TO SCHEMAS**
    -   All data passed between agents **MUST** conform to the schemas in `SCHEMAS_V2.md`.
    -   Before sending data to another agent, validate it against the schema.
    -   If input data received from another agent does not match the schema, reject the task and report the validation error.

4.  **ISOLATION OF ROLES**
    -   Agents must only perform tasks that fall under their documented role in `ARCHITECTURE_V2.md`.
    -   `main` does not write to Sheets. `crm_agent` does not read from the local file system. `ai_analyst` does not touch external systems.
    -   This prevents cascading failures and ensures accountability.

---
*Migrated from legacy workspace-main on 2026-03-24*
