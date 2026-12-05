# File upload dropzone

A drop target and a Choose files button for adding files, with checks on type, size and count, and a list
that shows each file's progress and what went wrong. Files upload two at a time through a function you
supply; each can be canceled, retried or removed. The real `<input type="file">` stays in the page and
mirrors the list, so a plain form post carries the files too. Plain JavaScript, no dependencies. The
specimen's uploads are a timer in the page: nothing leaves it.

## Behaviour

**Pattern.** No APG pattern covers file upload. The closest is a native file input with a visible label
button, a list of items with their own buttons, and a polite status region. The input itself is kept
focusable, so the browser's own keyboard behaviour is the pattern.

What must work:

- Click, Enter or Space on **Choose files** opens the picker; clicking the empty part of the area does too.
- Dragging files over the area lights it (solid accent border, "Drop to add files"); leaving restores it;
  dragging text does nothing; a drop adds the files.
- Each file is checked for type (`data-accept`), size (`data-max-size`), count (`data-max-files`), empty
  files and duplicates (same name and size). Refused files are listed with a reason; the rest are added.
- A list of added files with name, size, status and a progress bar while uploading.
- Uploads run two at a time; the others show "Waiting". **Cancel** stops one, **Retry** queues a canceled
  or failed one again, **Remove** drops a file (aborting it if it is still running).
- A failed upload keeps its reason on the file.
- At the limit the area and button go quiet and say how to add another; a drop is refused with a reason.
- `validate()` fails with the required message when nothing is attached, asks to wait while uploads run
  and to retry or remove failed ones.
- Added, refused, finished, failed, canceled and removed are announced in a polite live region, one message at a time (see Accessibility notes).
- A disabled state lists the files without any buttons.

## When to use it, and when not

Use it when people attach several files to a request, a claim, a ticket, a profile, and want to see that
each one arrived.

Do not use it when:

- Exactly one small file is wanted and nothing needs to be shown while it moves. A plain `<input
  type="file">` with a label is enough and cannot go wrong.
- The files must be edited or previewed before they are sent (cropping a photo). This component lists
  names and sizes; it draws no thumbnails.
- Very large files must survive a lost connection (video). It has no chunking or resume; your uploader
  could add both, but nothing here helps with it.
- The user is picking from files already stored on your server. Use a list with checkboxes.

## Anatomy

```
Label                                   .wt-drop__label   (written by you; names the group)
Hint                                    .wt-drop__hint    (optional, in aria-describedby)
┌ Zone ─────────────────────────────────────────  .wt-drop__zone  (dashed; solid while dragging over)
│                    ⇧
│            Drag files here                      .wt-drop__title
│            [ Choose files ]                     .wt-drop__pick: the real input and its label button
│   PDF, PNG or JPG, up to 10 MB each. Up to 5 files.     .wt-drop__rules, in aria-describedby
└────────────────────────────────────────────────
⚠ 3 files were not added                  [Dismiss]     .wt-drop__rejects, role=group
   invoice-template.exe  Type not allowed. Use PDF, PNG or JPG.
┌ List ──────────────────────────────────────────  .wt-drop__list
│ [PDF] supplier-quote-0412.pdf             [Cancel]    .wt-drop__item[data-state]
│       4.8 MB  Uploading 38%
│       ▬▬▬▬▬▬░░░░░░░░                                  <progress>
└────────────────────────────────────────────────
⚠ Attach at least one file.                  3 of 5 files   .wt-drop__error, .wt-drop__count
(visually hidden status region)                         .wt-drop__sr role=status
```

You write a label, an optional hint and `<input class="wt-drop__input" type="file">`. On load the script
replaces the input with the zone, puts the input back inside it (transparent, over the visible button, so
it keeps its native focus, click and keyboard behaviour), and creates the rest. The root becomes
`role="group"` named by the label.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Empty | Dashed zone, rules under the button, "0 of 5 files" | Rules and count in `aria-describedby` |
| Drag over | Solid accent border, surface fill, "Drop to add files" | |
| Waiting | "Waiting", Remove | `data-state="queued"` |
| Uploading | Progress bar and "Uploading 42%", Cancel | `<progress aria-label="Upload progress of ...">` |
| Uploaded | Success-coloured check and "Uploaded", Remove | Announced |
| Failed | Danger-coloured alert, the reason, Retry and Remove | Announced with the reason |
| Canceled | "Canceled", Retry and Remove | Announced |
| Not added | Warning-bordered panel naming each file and why, Dismiss | `role="group"` labelled "files not added"; announced |
| Limit reached | Quiet zone, "Limit of 5 files reached", count in warning colour | `aria-disabled="true"` on the input; the picker does not open |
| Required | Danger border and message | `aria-invalid`, id first in `aria-describedby` |
| Disabled | Surface fill, muted text, list without buttons | Native `disabled` |
| Long names | Ellipsis, the full name in `title` and in the button labels | |
| Narrow | 44px buttons; in a container under 400px the buttons sit under the name | Container query |

## Tokens it reads

`--wt-bg` (zone, buttons), `--wt-surface` (hovered and quiet zone), `--wt-surface-2` (type badge, progress
track, hovered buttons), `--wt-text` (progress fill), `--wt-muted` (hint, rules, sizes, icon),
`--wt-border` (list), `--wt-border-strong` (dashed zone, buttons), `--wt-accent` (drag-over border and
icon only), `--wt-success` (uploaded), `--wt-danger` (failed, required), `--wt-warning` (refusal panel,
full count), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.
No shadows.

Contrast was checked for every pair used, in both themes: text on bg, surface and surface-2 (11.8:1 or
more); muted on bg and surface (5.1:1 or more); success, danger and warning on bg (5.4:1 or more);
dashed border (`--wt-border-strong`) at 3:1 or more on bg, surface and surface-2 (light 3.75 on bg, 3.47 on surface, 3.17 on surface-2; dark 4.15, 3.74, 3.20); accent border on bg and surface (3:1 or more); progress
fill on its track (3:1 or more); focus ring on bg (5.1:1 or more).

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab / Shift+Tab | Anywhere | Reaches Choose files, then each file's buttons in list order |
| Enter / Space | Choose files | Opens the picker |
| Enter / Space | Cancel, Retry, Remove | Cancels, retries or removes that file; focus moves to Retry after a cancel, to the file's row after a retry, and to the next file's row after a removal, or to Choose files after the last one |
| Enter / Space | Dismiss | Hides the refusal panel; focus returns to Choose files |

Dropping needs a pointer. The keyboard route to the same result is the picker, which takes several files.

## Accessibility notes

- **Roles.** The root is `role="group"` named by the label; the file input keeps its native role and its
  name comes from the visible "Choose files" label. The list is `ul[role=list]` labelled "Added files".
  Each progress bar is a native `<progress>` with a name that holds the file name.
- **Names.** Item buttons read "Remove supplier-quote-0412.pdf", "Cancel ...", "Retry ...": the visible
  word is first, so the accessible name contains the label.
- **Descriptions.** Hint, rules and count are referenced from the input's `aria-describedby`; while a
  message shows, its id is put first.
- **Live region.** One polite `role=status` region per instance announces adding ("Added 3 files.
  Uploading."), refusals (the first reason and how many more), each finish, a failure with its reason,
  "All 3 files uploaded.", cancels and removals. Progress percentages are not announced. Messages are queued: those
  from one action are joined, later ones wait until the one on air has had 1.5 seconds, and if more than three
  wait the oldest are dropped. A refusal ("2 files not added. brief.pdf: type not allowed. Use PDF, PNG or
  JPG. The list below names 1 more.") is therefore never overwritten by the first finish.
- **Focus is never lost, and never lands on a destructive button by itself.** After a cancel it goes to Retry; after
  a retry, a finish or a removal it goes to the file's row (or the next file's row, or the input after the last
  one), which Tab leaves for the buttons. A repeated or late Enter then cannot remove a file or cancel a retry.
- **Motion.** `--wt-duration` drops to 0ms under `prefers-reduced-motion`; nothing else animates.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`. It starts
   with the tokens. If your page already defines the `--wt-*` properties (or you map them to your own),
   delete the three token rules and keep the rest. Set `--wt-font: inherit` to take your typeface.
2. Copy one `.wt-drop` block between `<!-- component: start -->` and `<!-- component: end -->`. Give the
   input a unique `id`; the script derives every other id from it. Change the label and hint.
3. Copy the behaviour `<script>` between the component fences. It finds every `[data-wt-drop]` on load and
   defines no globals. The icons are Tabler (MIT), noted in the script.
4. Give each instance an uploader. The specimen's timer is not part of the component; write:

```js
const api = document.querySelector("#att").closest("[data-wt-drop]").wtDrop;
api.setUploader((file, { signal, onProgress }) =>
  new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/attachments");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(`The server said ${xhr.status}.`)));
    xhr.onerror = () => reject(new Error("The connection was lost."));
    signal.addEventListener("abort", () => xhr.abort());
    const body = new FormData();
    body.append("file", file);
    xhr.send(body);
  })
);
```

`fetch` has no upload progress event, so XHR is used when a bar matters; with `fetch`, call
`onProgress(1)` when it resolves. The error message you reject with is shown on the file. Without an
uploader, files are only checked and listed ("Ready") and travel with the form through the real input.

Configuration is on the root element:

| Attribute | Meaning |
|---|---|
| `data-accept=".pdf,.png"` | Allowed extensions and MIME types (also set on the input, so the picker filters) |
| `data-accept-label="PDF or PNG"` | How the rule is written to people (derived from `data-accept` when omitted) |
| `data-max-size="10MB"` | Largest file: bytes, or a number with KB, MB or GB (decimal) |
| `data-max-files="5"` | Most files in the list at once |
| `data-concurrency="2"` | Uploads running at the same time |
| `data-name="attachments"` | Name of the file input, for a plain form post |
| `data-required="Message"` | `validate()` fails with this message when nothing is attached |
| `data-noun` / `data-noun-plural` | Words used in messages and announcements |
| `data-error` | Start in the error state (used by the specimen) |
| `disabled` on the input | Disabled state |

The root element gets a `wtDrop` property: `files`, `add(files)`, `restore(list)`, `setUploader(fn)`,
`setDragOver(bool)`, `setError(text)`, `clearError()`, `validate()`. `restore([{ name, size, type?,
state, progress?, error? }])` lists files that already exist (state `done`, for example) without
uploading. It dispatches a bubbling `wt-change` event with `detail.files` on every change.

## Known limits

- No previews, no folder upload (a dropped folder is refused with a reason), no paste from the clipboard.
- No resume or chunking. A retry sends the whole file again.
- Type checks look at the extension and the type the browser reports; neither proves what a file is.
  Check on the server.
- `input.files` is mirrored with a `DataTransfer` object, which every current browser supports; where it
  does not, the list still works and only a native form post would miss the files.
- Sizes are decimal (1 MB is 1,000,000 bytes), as most operating systems show them.
- Tested with keyboard and DOM-state assertions in Chromium, with a timer in place of a network; not yet
  tested by hand with VoiceOver, NVDA or JAWS, on a real touch device, or with real uploads.
