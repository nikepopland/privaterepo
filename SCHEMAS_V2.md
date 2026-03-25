# SCHEMAS_V2.md - Data Contracts

This file defines the strict JSON schemas used for data exchange between agents.

## 1. Normalized Post (`normalized_post`)
- **Source**: `facebook_rpa`
- **Filename**: `C:\RPA_Server\data\v2\normalized_posts\<RUN_ID>\post_<post_id>.json`
- **Description**: A standardized representation of a single Facebook post and its comments.

```json
{
  "run_id": "string",
  "post_id": "string",
  "post_url": "string",
  "group_id": "string",
  "group_name": "string",
  "post_author": "string",
  "post_timestamp": "ISO_8601_string",
  "post_text": "string",
  "post_media_url": "string | null",
  "assignment_details": {
    "account_name": "string",
    "topic": "string",
    "country": "string"
  },
  "comments": [
    {
      "comment_id": "string",
      "comment_author": "string",
      "comment_timestamp": "ISO_8601_string",
      "comment_text": "string"
    }
  ]
}
```

## 2. Analysis Package (`analysis_package`)
- **Source**: `ai_analyst`
- **Filename**: `C:\RPA_Server\data\v2\analysis_posts\<RUN_ID>\post_<post_id>.json`
- **Description**: The complete payload ready for CRM import. It contains the post data formatted as a row for the 'POSTS' sheet and comment data formatted as rows for the 'COMMENTS' sheet. **MUST be a single JSON object without markdown fences.**

```json
{
  "post_row": {
    "group_url": "string",
    "post_id": "string",
    "post_author": "string",
    "post_date": "string",
    "post_text": "string",
    "decision": "ДА / НЕТ",
    "generated_response_1": "string",
    "generated_response_2": "string",
    "status": "ANALYZED"
  },
  "comments_rows": [
    {
      "comment_id": "string",
      "post_id": "string",
      "comment_author": "string",
      "comment_text": "string",
      "generated_reply": "string"
    }
  ]
}
```

---
*Migrated from legacy workspace-main on 2026-03-24*
