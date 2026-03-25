# Mission Control API (Autensa)

Base URL: http://127.0.0.1:4000
Auth: `Authorization: Bearer $MC_API_TOKEN`

## Errors
- 400: Validation failed / missing fields
- 401/403: Missing/invalid token or access denied
- 404: Not found
- 500: Server error

## Tasks
### GET /api/tasks
Query params:
- status (comma-separated)
- business_id
- workspace_id
- assigned_agent_id

Example:
```bash
curl -s -H "Authorization: Bearer $MC_API_TOKEN" \
  "http://127.0.0.1:4000/api/tasks?status=inbox"
```

### POST /api/tasks
Body (CreateTaskSchema):
- title (string, required)
- description (string, optional)
- status (pending_dispatch|planning|inbox|assigned|in_progress|testing|review|verification|done)
- priority (low|normal|high|urgent)
- assigned_agent_id (uuid, optional)
- created_by_agent_id (uuid, optional)
- business_id (string, optional)
- workspace_id (string, optional)
- due_date (string, optional)

Example:
```bash
curl -s -H "Authorization: Bearer $MC_API_TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"SMOKE-PIPELINE-API-001","status":"inbox","priority":"high"}' \
  http://127.0.0.1:4000/api/tasks
```

### GET /api/tasks/:id
Returns task by id.

### PATCH /api/tasks/:id
Body (UpdateTaskSchema):
- title, description, status, priority, assigned_agent_id, workflow_template_id, due_date
- updated_by_agent_id, status_reason, board_override, override_reason

Example:
```bash
curl -s -H "Authorization: Bearer $MC_API_TOKEN" -H "Content-Type: application/json" \
  -d '{"status":"in_progress"}' \
  http://127.0.0.1:4000/api/tasks/<id>
```

## Task Activities
### GET /api/tasks/:id/activities
Returns activity list.

### POST /api/tasks/:id/activities
Body (CreateActivitySchema):
- activity_type (spawned|updated|completed|file_created|status_changed)
- message (string)
- agent_id (uuid, optional)
- metadata (string, optional; JSON string)

## Task Deliverables
### GET /api/tasks/:id/deliverables
Returns deliverables.

### POST /api/tasks/:id/deliverables
Body (CreateDeliverableSchema):
- deliverable_type (file|url|artifact)
- title (string)
- path (string, optional)
- description (string, optional)

## Agents
### GET /api/agents
Query: workspace_id (optional)

### POST /api/agents
Body:
- name (required)
- role (required)
- description, avatar_emoji, is_master, workspace_id, soul_md, user_md, agents_md, model (optional)

### GET /api/agents/discover
Discover agents from OpenClaw Gateway.

### POST /api/agents/import
Body:
```json
{ "agents": [{"gateway_agent_id":"id","name":"Agent","model":"...","workspace_id":"default"}] }
```

## Workspaces
### GET /api/workspaces
Query: stats=true to include counts

### POST /api/workspaces
Body: name (required), description, icon

### GET /api/workspaces/:id
(id or slug)

### PATCH /api/workspaces/:id
Body: name, description, icon

### DELETE /api/workspaces/:id
- Cannot delete default
- Fails if workspace has tasks/agents

## Events (live feed)
### GET /api/events
Query: limit (default 50), since (ISO timestamp)

### POST /api/events
Body: type, message (required), agent_id, task_id, metadata

### GET /api/events/stream
Server-Sent Events (SSE) stream (no body)

## Files API
### POST /api/files/upload
Body (JSON):
- relativePath (required, relative to PROJECTS_PATH)
- content (required, text)
- encoding (optional, default utf-8)

### GET /api/files/download
Query:
- path (full path) OR relativePath
- raw=true to return raw content

### GET /api/files/preview
Query:
- path (HTML only). Must be under WORKSPACE_BASE_PATH or PROJECTS_PATH

### POST /api/files/reveal
Body:
- filePath (required). Must be under allowed paths.

## OpenClaw
### GET /api/openclaw/status
Returns connection status + sessions count.

### GET /api/openclaw/sessions
Query: session_type, status (optional). If none, returns live gateway sessions.

### POST /api/openclaw/sessions
Body: channel (required), peer (optional)

### GET /api/openclaw/orchestra
Query: workspace_id (optional, default=default)

### GET /api/openclaw/models
Returns defaultModel + availableModels (source: remote|local|fallback)

## Webhooks
### POST /api/webhooks/agent-completion
Payload:
- {"task_id":"uuid","summary":"..."} or
- {"session_id":"...","message":"TASK_COMPLETE: summary"}

Requires HMAC if WEBHOOK_SECRET set (x-webhook-signature).

### GET /api/webhooks/agent-completion
Returns recent completions.

## Demo
### GET /api/demo
Returns demo mode status.

## Notes: Windows artifacts strategy
- Upload Windows artifacts via `/api/files/upload` with `relativePath` under PROJECTS_PATH.
- Store resulting server paths as task deliverables.
- Keep large logs out of tasks; link paths only.
