---
sidebar_label: Media
sidebar_position: 5
---

# Media

Attach images, videos, audio, code snippets, and files to your nodes.

## Overview

The **Media** tab of the [Info Panel](./info-panel.md) has six tabs, each with a count: **Images**, **Videos**, **Audio**, **Code**, **Iframes** and **Files**.

## Images

Upload images directly to your nodes, or add one by its address.

- **Drag & drop** or click to browse
- Or paste an image's address in **Paste image URL...** and click **Add**
- Supported: JPEG, PNG, GIF, WebP, SVG
- Max size: 50MB per file
- View in lightbox (click thumbnail)
- Delete with trash icon

## Videos

Embed YouTube and Vimeo videos.

1. Click **Videos** tab
2. Paste video URL
3. Click **Add Video**

Supported formats:
- `youtube.com/watch?v=...`
- `youtu.be/...`
- `vimeo.com/...`

## Audio

Embed SoundCloud players.

1. Click **Audio** tab
2. Paste SoundCloud track URL
3. Click **Add Audio**

## Code Snippets

Store syntax-highlighted code.

1. Click **Code** tab
2. Click **Add Code Snippet**
3. Enter title (optional)
4. Select language
5. Paste code
6. Click **Add Snippet**

Supported languages: JavaScript, TypeScript, Python, JSON, HTML, CSS, Bash, SQL, and more.

## Custom Iframes

Embed any web content.

1. Click **Iframes** tab
2. Enter URL and title
3. Click **Add Custom Iframe**

:::caution
Only embed content from trusted sources. Custom iframes are sandboxed for security.
:::

## Files

Upload and manage file attachments.

- **Drag & drop** or click to browse
- Supported: PDF, plain text, Markdown, CSV and ZIP files (and audio and video files: MP3, WAV, OGG, WebM, MP4, MOV)
- Other types are refused with *File type … is not allowed*
- Max size: 50MB per file
- Download via download icon
- Delete via trash icon

A file's name is tidied when it is stored: spaces and other characters become `_`.

## Where files are kept

- Each uploaded image or file is stored in your own folder in HeadVroom's storage, and sits at a **public address**: anyone who has that address can open it, even when the Brain Stem is private. Do not upload anything you would not want seen.
- When you delete an image or file, it is removed from storage. A copy can stay reachable at the old address for a short while.
- Files an agent attaches through an API key or a connected app show here too, under the name the agent gave them. See [Connect an agent](../integrations/mcp/connect-an-agent.md).
- In a Brain Stem shared with you as an editor, files you upload belong to the Brain Stem's owner. See [Sharing with people](./sharing-with-people.md#types-files-and-history).
