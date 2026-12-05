---
title: "Nagamochi: Backup Tool Documentation"
category: "saas"
tags:
  - documentation
  - docs
  - open-source
  - command-line
  - reference
  - light
  - search
  - versioned
frameworks:
  - HTML
description: "The documentation site of an invented open-source backup tool. A tree in four tabs, a search palette that opens with the slash key, a version switcher (2.4 and 1.9) and macOS, Linux and Windows tabs that switch every command on the page, with step guides, a reference page and a table of exit codes."
thumbnail: "/theme-files/backup-tool-docs/thumbnail.png"
files:
  html: "/theme-files/backup-tool-docs/index.html"
  components: "/theme-files/backup-tool-docs/components.html"
  design: "/theme-files/backup-tool-docs/design.md"
  bundle: "/theme-files/backup-tool-docs/bundle.zip"
links:
  preview: "/themes/backup-tool-docs/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/backup-tool-docs"
featured: false
date: "2026-12-05"
backlogId: "T083"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Nagamochi documentation"
      what: "Home: install line with a copy button for each system, four section links, and last night's save with its exit code"
    - name: "Your first backup"
      what: "Five steps with text beside code: install, make a repository, save twice, list, restore a file"
    - name: "Run a backup every night"
      what: "Passphrase file, an exit-code check and a 02:30 schedule for macOS, Linux or Windows"
    - name: "Keep only what you need"
      what: "Preview a retention policy, read the Kept by column and a table of which rule keeps what, then apply it"
    - name: "Use object storage"
      what: "Create a repository on S3 compatible object storage or an SFTP server, with the key set from the environment"
    - name: "nagamochi forget"
      what: "Reference page: synopsis, options tables with a struck-through deprecated flag, exit status, retention examples"
    - name: "Repository locations"
      what: "Table of the three forms a location takes (folder, SFTP, object storage) and what each needs"
    - name: "Exit codes"
      what: "Eleven codes as headings that search finds, with the commands that return each and what a script should do"
    - name: "Deduplication"
      what: "How chunks are shared between files, snapshots and hosts, and what a damaged chunk costs"
    - name: "What changed in v2"
      what: "Table of changes from 1.9 to 2.4, the repository format note, and a 1.9 script moved to 2.x"
  notIncluded: "No backend. Tree, search, version and system choices run in the page from one data block. Edit and source links point to .example hosts. Pages not listed use shorter versions of the same templates."
---

For a command line tool or open-source project that needs documentation: a tree in four tabs, search, version and system choices, step guides, a reference page and a table of exit codes.

## Files

- `index.html`: the whole documentation site, with every page as a route in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: states that the theme uses no photographs.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
