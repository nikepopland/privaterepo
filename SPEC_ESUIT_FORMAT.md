# SPEC_ESUIT_FORMAT.md

This document describes the JSON structure of an ESUIT Facebook Posts Export.

## 1. File Paths and Folder Structure Logic

The ESUIT exporter typically creates a folder structure like this:

```
ESUIT Posts Exporter for Facebook/
  [Group Name]/
    [YYYY_MM_DD]__[HH_MM_SS]/
      posts.json
      attachments/
        image.jpg
        ...
```

The `posts.json` file contains an array of post objects.

## 2. JSON Key Mapping

### Post Attributes

*   `post_text`: `content`
*   `author`: `author.name`
*   `date`: `createdAt` (Unix timestamp)
*   `url`: `url`
*   `comments`: `comments` (array of comment objects)

### Comment Attributes

*   `author`: `author.name`
*   `date`: `createdAt` (Unix timestamp)
*   `text`: `content`

## 3. Normalized Example

Here's an example of a normalized post and two comments extracted from the ESUIT schema:

```json
{
  "post": {
    "post_text": "Ktos doradzi gdzie najlepiej kupic zloto ale fizyczne? Chce kupic troche jak spadnie do ok 4200.",
    "author": "maniu86",
    "date": 1774088982,
    "url": "https://www.facebook.com/groups/1362285095484762/permalink/1486166443096626/"
  },
  "comments": [
    {
      "author": "Anonymous participant 801",
      "date": 1774089218,
      "text": "Nie spadnie tyle"
    },
    {
      "author": "Krzychu Jarzyna",
      "date": 1774089305,
      "text": "w mennicy"
    }
  ]
}
```