# SECURITY_POLICY.md

## Always forbidden
- ai_analyst: ssh/exec/file system access
- crm_agent: destructive operations (delete/truncate bulk data)
- facebook_rpa: delete/kill/stop without explicit command

## Approval policy
- Read-only and analysis: no approval gate
- Destructive/system changes: explicit approval required

## Secrets policy
- Never place tokens/secrets in chat messages
- Keep credentials in approved secure stores only
