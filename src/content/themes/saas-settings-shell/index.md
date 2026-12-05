---
title: "Wortlaut: SaaS Settings Shell"
category: "dashboard"
tags:
  - settings
  - account
  - members
  - roles
  - billing
  - vat
  - saas
  - light
frameworks:
  - HTML
description: "The account and settings area of a transcription SaaS: members with seats, an invite dialog that says what each role can see and what the extra seat costs, a roles matrix, billing in EUR with VAT and prorated seats, workspace settings, security and sign-in."
thumbnail: "/theme-files/saas-settings-shell/thumbnail.png"
files:
  html: "/theme-files/saas-settings-shell/index.html"
  components: "/theme-files/saas-settings-shell/components.html"
  design: "/theme-files/saas-settings-shell/design.md"
  bundle: "/theme-files/saas-settings-shell/bundle.zip"
links:
  preview: "/themes/saas-settings-shell/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/saas-settings-shell"
featured: false
date: "2026-12-05"
backlogId: "T131"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Members"
      what: "Table of nine people: search, role filter, row menu to change a role, remove or revoke; Invited and Expired rows"
    - name: "Invite member"
      what: "Dialog: email and a role list that says what the role can see and costs; adds a prorated seat when none is free"
    - name: "Roles"
      what: "Matrix of 20 tasks by 5 roles with lettered footnotes; role counts link to Members filtered by that role"
    - name: "Billing"
      what: "Seat and minutes meters, next invoice with its lines, payment rows, VAT number edit, six invoices, cancel plan"
    - name: "General"
      what: "Workspace name edit, language and export selects, a fixed data region, delete workspace by typing its name"
    - name: "Security"
      what: "Sign-in methods, your sessions with sign out, and the one switch that requires a passkey or single sign-on"
    - name: "Sign in"
      what: "Email, then a six digit code; passkey and single sign-on buttons; Sign out in the avatar menu returns here"
  notIncluded: "No backend: invites, seats, roles and billing change only in this page's memory. Product links, PDF export, passkeys and single sign-on setup are stubs."
---

For a SaaS product that needs its account area: members, roles, billing with VAT and sign-in, as a plain settings list under a top bar and not a sidebar dashboard.

## Files

- `index.html`: the whole settings area, with the six views, the invite, remove and revoke dialogs and the sign-in screen as routes in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
