---
title: "Enclosure: mail for a museum registrar"
category: "dashboard"
tags:
  - email-client
  - mail
  - attachments
  - versions
  - three-pane
  - museum
  - belgium
  - light
  - keyboard
frameworks:
  - HTML
description: "A three-pane mail app for an invented print museum in Antwerp. Over each thread a shelf lists every attachment by document, with its versions by date, the latest marked and who still holds an older one. Attaching an old version warns, and sending updates the thread. j, k, e and r work."
thumbnail: "/theme-files/registrar-email-client/thumbnail.png"
files:
  html: "/theme-files/registrar-email-client/index.html"
  components: "/theme-files/registrar-email-client/components.html"
  design: "/theme-files/registrar-email-client/design.md"
  bundle: "/theme-files/registrar-email-client/bundle.zip"
links:
  preview: "/themes/registrar-email-client/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/registrar-email-client"
featured: false
date: "2026-12-23"
backlogId: "T148"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Inbox"
      what: "Conversations with senders, unread dot, last line and newest document; j and k move, e archives, search filters"
    - name: "Labels"
      what: "Loans, couriers, customs and insurance with unread counts; a click filters the list"
    - name: "Enclosures"
      what: "One row per document with a drawn miniature, versions by date, the latest marked and who has an older one"
    - name: "Reply and attach"
      what: "Composer under the thread; the newest version is picked, an older one warns, Send adds it to the thread"
    - name: "Write"
      what: "New message in the reading pane, addresses checked, attach any document from your mail"
    - name: "Going out"
      what: "The two loans with their dates and days left, computed; a click shows that loan's mail"
    - name: "Keyboard shortcuts"
      what: "A dialog with every key: j, k, e, r, a, f, c, s, search, undo and send"
  notIncluded: "No mail server, sign-in or real files. Previews show page one, drawn from sample data. Sent mail and drafts are lost on reload. No settings, contacts or calendar."
---

For a team whose mail carries documents that change mid-thread, such as loans, contracts, permits or drawings, and must always know which version is current and who still has an old one.

## Files

- `index.html`: the whole app in one file: folders, conversation list, reading pane, the enclosure shelf, composer, preview and keyboard handling. It is the ground truth for this theme.
- `components.html`: the same pieces standalone: rows, version chips, shelf, messages, the stale-version composer, picker, toast and preview page.
- `design.md`: the tokens, layout, data rules and reasoning.
- `index.md`: this file, the theme's metadata.
