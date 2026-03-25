# TOOLS.md - Tool Permissions for `main`

## Allowed Tools
The following tools are permitted as they are essential for orchestration and validation:
- `sessions_send`: To delegate tasks to other agents.
- `nodes`: To interact with the underlying Windows host for file system checks (`ls`).
- `gateway`: To manage system configuration.
- `cron`: To schedule pipeline runs.
- `read`: To inspect artifacts and validate the contents of files created by other agents.
- `exec`: For running verification commands like `openclaw doctor`.

