# IG Comment Bulk Cleaner (Your Activity)

[🇧🇷 Português](README.md) · [🇬🇧 English](README.en.md) · [🇷🇺 Русский](README.ru.md)

[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-2b6cb0?logo=tampermonkey)](https://www.tampermonkey.net/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A [Tampermonkey](https://www.tampermonkey.net/) / Violentmonkey userscript that **bulk-selects your comment checkboxes** on Instagram's *Your Activity → Interactions → Comments* page and **pauses so you can delete them manually**. It never deletes anything on its own.

## Features

- Floating panel in the bottom-right corner of the comments page
- **Filter by @username** (optional): only select comments from that account
- **Batch size** (default 25) and **Delay (ms)** between clicks (default 100 ms)
- **Select batch** clicks the `circle__outline` checkboxes and auto-scrolls to load more if needed
- **Stop** button cancels at any time
- When done, the panel tells you to click **Delete** in Instagram to finish manually

## Installation

**[👉 One-click install via Tampermonkey](https://raw.githubusercontent.com/xkhalahari/ig-comment-bulk-cleaner/main/ig-comment-bulk-cleaner.user.js)**

Or manually: Tampermonkey → **Dashboard → Create a new script** → paste [`ig-comment-bulk-cleaner.user.js`](ig-comment-bulk-cleaner.user.js) → save (`Ctrl+S`).

## Usage

1. Go to https://www.instagram.com/your_activity/interactions/comments/
2. (Optional) Click **Select** on Instagram so the selection circles appear
3. In the panel, enter the `@username` filter (if desired), batch size, and delay
4. Click **Select batch** and wait for the "batch ready" message
5. Click **Delete** in Instagram to confirm removal manually

## Warning

Use responsibly: very large batches with no delay can trigger Instagram rate limiting.

## License

MIT — use and modify freely.
