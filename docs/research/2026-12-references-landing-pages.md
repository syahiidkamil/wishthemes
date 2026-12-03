# Reference research: AI landing, dev-tool landing, SaaS pricing (Dec 2026)

Researched 2026-12-03 for Wish Themes. Purpose: give the designers of three new themes a grounded picture of what the strongest current sites actually do. These are pattern notes, not templates. Nothing here is meant to be reproduced: names, copy and layouts of the references are cited as evidence only, and the new themes should be original.

## 0. Method, provenance, limits

What was done, per site:

- Fetched the live HTML (curl, desktop Chrome user agent) and extracted visible text and the h1 to h4 outline. This is where section order and copy patterns come from.
- Downloaded each site's linked CSS and read `font-family`, `@font-face` and colour variables. Font names below come from that, so they are first-hand. Where I could not confirm a font, I say so.
- Rendered the above-the-fold viewport at 1440 x 900 in headless Chromium and looked at the screenshot. Hero layout, scale and colour statements come from that. Type sizes are eyeballed from the screenshot, so treat them as approximate (marked "approx").
- Below-the-fold sections were NOT screenshotted. Their description comes from the heading outline and text extraction, so I describe content and order, not visual treatment.

Confidence key used in the tables: **S** = screenshot and text and CSS, **T** = text and CSS only (no screenshot), **2nd** = second-hand (search or inference), none used in this file except where flagged.

Limits and surprises:

- Lovable returned HTTP 403 to fetching. Dropped. No second-hand claims about it are made.
- Perplexity's HTML is an empty client-rendered shell, so the screenshot is the only source. It showed a logged-out app shell, not a marketing page (see 1.1).
- Cursor's hero, at fetch time, was a full-viewport interstitial (a rebrand notice with two buttons) over the normal homepage, so I can describe the nav, the interstitial and the page text, but not the usual hero artwork. Everything else on the page was read from text.
- Dates and model names on these pages reflect their state on 2026-12-03 (for example Raycast lists "Claude Opus 5 High" in its demo chat, Vercel's headline is about agents). Pages change weekly; do not treat these as stable.
- No site blocked CSS fetching. Hex values are quoted only when they appeared in the CSS and I could tie them to something visible; otherwise I describe colour in words.

### 0.1 Cross-cutting observations (all three page types)

These showed up on most of the pages I read, so they probably belong in all three themes' design.md files:

1. **A serif is back in the stack.** Of the roughly 20 sites I inspected, these load a serif or a literary display face: Anthropic/Claude (anthropicSerif), Granola (a custom display, "melange"), Cursor (EB Garamond), Resend (domaine), Fly.io (Mackinac), Railway (IBM Plex Serif), Raycast (Instrument Serif), ElevenLabs (Hedvig Letters Serif), Runway (timesNow), Notion (Lyon Text), Framer (EB Garamond). The default "Inter everywhere" is no longer a distinctive choice; Inter is now the baseline several of the same sites use for body (Raycast, Neon, Turso, Railway, Supabase, Framer).
2. **A mono face for labels, not just code.** Geist Mono, Commit Mono, Fragment Mono, Martian Mono, JetBrains Mono, Source Code Pro, Plex Mono appear for eyebrows, section numbers ("01", "02"), tabs and prices. Neon's eyebrow is an uppercase mono line above an Inter headline.
3. **Agent onboarding is now a first-class CTA.** Resend ("Setup prompt" next to Get started), Fly.io ("Onboard your agent", copies a prompt), Vercel ("Onboard your agent: Paste to your agent"), Clerk (a "Copy prompt" pill in the hero and a black top bar "Configure Clerk with your agent / Install the MCP"), Neon ("Ready for coding agents ... MCP, CLI, and SDK"), Railway (a secondary CTA literally labelled "Agents"), Claude (a "Copy as markdown" control and "Ask questions about this page" in the page chrome), Basecamp ("Bring your own AI agents" as a plan feature). For Wish Themes this is directly on-brand: an "Install this theme with your agent" copy button is a credible hero element.
4. **Product shown as a real artifact in a plausible in-progress state**, not as a screenshot with a gradient frame: Granola's note shows "Enhancing notes" with a spinner, Linear shows issue keys and a diff with +34 -18, Railway shows build logs mid-deploy, Clerk renders a live sign-up component whose email field types itself, Resend streams HTTP 200 responses with fresh ids when you press Send, Raycast's macOS window shows the real menu-bar date.
5. **Specific proof beats adjectives.** Named customers with a number each (Vercel: "Zapier serves over 100 million monthly website visits"; Turso: "Over 2 million databases created"), dated changelog items on the homepage (Cursor), exact counts in nav (Supabase "115.8K" GitHub stars, Neon 23.5k), "117,520 people are working in Basecamp right now".
6. **Voice in the small print.** Granola's cookie dialog ("OK with Cookies? Not the granola kind."), PostHog's cookie banner joke, Basecamp's first-person FAQ headings. Personality survives in places templates ignore.
7. **Light dominates marketing pages; dark dominates dev tools.** Light: Claude, Anthropic, Granola, ElevenLabs, Cursor, Vercel, Supabase, Clerk, Fly, Stripe, Notion, Cal.com, Basecamp. Dark: Linear, Raycast, Resend, Neon, Turso, Railway, Framer pricing, Linear pricing. A well-made dark AI page is still rarer than a well-made light one, and the reverse for dev tools.
8. **Logo strips sit at the fold or just under it** (Runway, Vercel, Neon, Stripe, Turso all show logos inside the first viewport or touching its bottom edge).

---

# Part 1. AI product landing page

## 1.1 References (nine, eight read in full)

| # | Site and URL | Conf. | What makes it work |
|---|---|---|---|
| 1 | **Claude, product overview** https://claude.com/product/overview | S | Centred serif H1 (approx 80 px) on warm off-white, 2 buttons (solid black "Try Claude", tan secondary "Download for macOS"). The hero is surrounded by floating labelled thumbnails of concrete work products ("Contract redline", "Month-end close", "Deposition prep", "Metrics dashboard"), some with photographs of people and several as plain paper-textured tiles (possibly images not yet loaded when captured), fading at the edges. Below: numbered 01/02/03 value props, "Put Claude to work" by role (Everyone, Marketing, Sales...), a fill-in-the-sentence picker ("I'm in Marketing and I need to make the Campaign readout"), FAQ, closing "Don't know where to start? Ask Claude." A "Latest news" toast sits bottom right with a lavender illustrated tile. |
| 2 | **Anthropic, home** https://www.anthropic.com | S | Almost no hero chrome. A very large statement paragraph is the H1: first sentence in bold sans, the rest in regular serif, in one paragraph. Below it a full-bleed macro photograph (amber bubbles, looks like an organic material close-up) instead of a product shot. Nav is a row of small pill buttons plus a centred wordmark. Dated announcement rows follow ("Introducing ..." with Model Details and System Card links) and a numbered "01 / 04" carousel. Shows how far a brand can go on typography and photography alone. |
| 3 | **Linear, AI and automations** https://linear.app/ai | S | Near-black. The hero is a dim, tilted, blurred photograph of code with green and red diff highlights, with a left-aligned H1 (approx 72 px, Inter, tight tracking) sitting low in the viewport under a small grey eyebrow ("AI and automations"). Following sections each pair a short verb-led heading with an authentic UI fragment: issue rows keyed like WEB-1842 and ENG-2498, a "2 / 15" progress counter, a diff card with +34 -18, a looping list of recurring agent runs ("Triggered triage check", "Weekly review", "Daily summary"). Five capability lines are literal tasks ("Create issues from conversation", "Draft project updates", "Plan the next cycle"). |
| 4 | **Granola** https://www.granola.ai | S | Warm paper background and a huge serif H1 (approx 90 to 100 px, four lines, left aligned), a small lime "New" pill with link, a dark-olive pill CTA "Download for free" with a downward arrow, and a platform caption ("Available for macOS, Windows, iOS, Android") with an icon. Right side: a real app window (traffic-light dots, note title in serif, "Enhancing notes" spinner) layered over a halftone, collaged image, with a small video-call tile of two people at the lower right. Next: three proof claims, "For the doers" logos, then a before / during / after story with realistic meeting content (a brief about a counterparty's pricing push-back, with an August 2026 delivery constraint and an open data-residency question). Ends on "Unlimited meeting notes for free". |
| 5 | **Raycast AI** https://www.raycast.com/core-features/ai | S | Near-black. A floating rounded nav bar (pill container) and a centred, tight Inter H1 (approx 52 px), one white CTA with an Apple glyph, and a hardware requirement caption underneath ("macOS Tahoe and Apple Silicon required"). The next thing in the fold is a big macOS desktop screenshot with a red and blue wallpaper, the real Finder menu bar and date, and a live-feeling chat in a sidebar of named sessions ("Fix a bug from Linear", "Keep my PRs up to date"), with a model chip ("Claude Opus 5 High"). Sections: Projects, Screen Awareness, Automations (schedules like "Daily at 09:00, next tomorrow"), Custom Agents (named agents each with its own model), BYO keys, "Your data is yours" (four short points), FAQs, pricing. |
| 6 | **ElevenLabs** https://elevenlabs.io | S | Light. A promo bar at the top ("Get your first month for only $1, ends December 15"). Split hero: regular-weight H1 at left (approx 52 px), one paragraph at right, black pill and outlined pill. Directly under it a segmented control that switches among three products (ElevenCreative, ElevenAgents, ElevenAPI), and a carousel of large gradient orbs, each a "voice" with a play button: the product is shown as sound, not UI. Later: a script sample with inline performance tags in square brackets, a 90+ language list, enterprise logo wall (Twilio, Disney Studios, Cisco, Nvidia, Meta, Stripe among them), then three product deep-dives. Fonts include Inter, Waldenburg, Hedvig Letters Serif, Geist Mono. |
| 7 | **Runway** https://runwayml.com | S | A rounded full-bleed video hero (a close-up of a shark underwater) inside a frame with small (approx 20 px) side margins, headline and one white CTA with arrow overlaid bottom left, and a gradient promo bar above the nav. Logos sit immediately below the video with a one-line caption. Then three platforms (Creative, Dev, Robotics) with model names (Gen-4.5, GWM-1) and a stated usage figure ("60m+ creatives"). Hero as film, not as UI. Fonts include abcNormal, timesNow, Geist Mono, Courier Prime. |
| 8 | **Cursor** https://cursor.com | T and S (interstitial only) | At fetch the fold showed a centred notice (logo, "Cursor is now Grok Build", two pill buttons) on white, with a warm-black "Download" pill and a warm-grey secondary pill. From text: a three-block story (hand off tasks, runs in parallel, in every tool) with a copyable install command, a testimonial wall of six named people with their titles (investor, CEOs, a creator of a UI library), a "Stay on the frontier" trio, and four dated changelog rows on the homepage (Nov 6, Nov 5, Oct 20, Oct 16, 2026). Fonts: CursorGothic (custom), EB Garamond. Palette from CSS: warm near-blacks (#26251e, #1d1b15, #201e18), a rose-red (#cf2d56) and a green (#1f8a65). |
| 9 | **Perplexity** https://www.perplexity.ai | S | There is no marketing hero when logged out. The page is the product: a left sidebar (New session, Automations, Artifacts, Plugins, "Teammates" card with a "Create new teammate" button, Projects and Sessions empty states) and a centred "What do you want to know?" composer with Search and Computer toggles and two suggestion cards. Shows the extreme end of "product as homepage". |

Other pages read for text only (no screenshot, so not in the table): Anthropic's Claude model announcements section confirms a dated model-release list pattern ("Introducing ... " with System Card links).

## 1.2 Section-by-section anatomy

The order below is what the strongest pages share. Items marked (opt) are present on some of them.

1. **Announcement layer (opt).** One line, a date or deadline, one link: ElevenLabs promo bar, Runway gradient bar, Claude's corner toast. Never a modal.
2. **Navigation.** Wordmark, 4 to 6 items with the product's own nouns (Raycast: Store, Pro, AI, iOS, Windows, Teams), then "Log in" as plain text and one filled pill. Raycast and Linear float or hairline it; Anthropic uses pill buttons.
3. **Hero.** Must contain:
   - An H1 of 4 to 9 words that is either a role-or-verb promise ("Give Claude more", "Meet your new virtual assistant") or a category definition with a differentiator ("The AI notepad for back-to-back meetings").
   - One supporting sentence, not a paragraph.
   - One primary CTA that names the platform or the action ("Download for macOS", "Try Claude"), at most one secondary.
   - A small trust or constraint line under the CTA ("Without a meeting bot", "Apple Silicon required"). This is what makes it feel honest.
   - A product artifact: a real-looking window, or output media (Runway video, ElevenLabs orbs). The artifact carries state (loading, mid-edit, a named person's data).
4. **Trust strip.** Logos (Runway, ElevenLabs) or named quotes with titles (Cursor). Where logos, 6 to 10 of them, monochrome, one caption line.
5. **Value triad or claim list.** Three short claims (Claude's 01/02/03, Granola's three lines under the hero). Each is a verb phrase plus one sentence.
6. **Capability deep dives (4 to 6).** Each is one H2 in plain verbs ("Create issues from conversation"), 1 to 2 sentences, and one UI fragment that looks like the real product at that moment. Alternate sides or stack; Linear loops a visible animation per fragment.
7. **A switcher for audiences or stages.** Claude: role picker; Granola: before, during, after the meeting; ElevenLabs: three platforms. This is the AI-page answer to "who is this for".
8. **Ecosystem and models.** What it connects to, which models it can use, MCP and extensions (Raycast "Any model. One interface.", Granola "Use your meeting notes anywhere", Cursor's model list).
9. **Control and privacy block.** Short, concrete, 3 to 4 points. Raycast: "Local first, No model training, Local models, Private AI Extensions". Claude: "You have control and the final say". Granola: "Private by default, ready to share". Every AI page I read has one; it is the section that answers the fear.
10. **Pricing hint or free statement.** Raycast has a pricing section on the page, Granola ends on an unlimited free tier line, ElevenLabs a promo.
11. **FAQ (opt).** Claude and Raycast. 4 to 6 real questions ("What is free and paid?", "Can I use my existing subscriptions or API keys?").
12. **Closing CTA.** Repeat the hero CTA, ideally in the product's own voice (Claude: "Don't know where to start? Ask Claude.").
13. **Footer** with product, models or capabilities, developers, legal.

What each section must contain "to feel real": the UI fragments use plausible names, times and keys (WEB-1842, "Thu Dec 3 11:46 AM", "Daily at 09:00 next tomorrow at 09:00"), not "Lorem", "John Doe", or "Feature 1".

## 1.3 Typography and colour observed

| Site | Type (CSS-verified unless noted) | Palette and mode | Accent use |
|---|---|---|---|
| Claude / Anthropic | anthropicSans, anthropicSerif, anthropicMono (custom, variables) | Light, warm greys: #faf9f5, #f5f4ed, #f0eee6, #e8e6dc, text near #3d3d3a | A single clay-orange asterisk logo; buttons black or tan, no coloured CTA |
| Linear AI | InterVariable (in HTML) | Near-black, grey text, dim photo hero | Green and red appear only as diff colours (#369347, #bf4044 in CSS) |
| Granola | "melange" (display serif), "quadrant" (sans), a mono (name not confirmed) | Warm paper; CSS accent set includes lime #d1e043, amber #febe29, pink #ff91e0, lilac #cebef8, greys #72726e #292929 | Lime for small pills and the "New" tag; CTA is dark olive |
| Raycast AI | Inter, Instrument Serif, Geist Mono, VT323 (pixel), JetBrains Mono | Near-black (#101111 / #18191a surfaces) | Red from the logo and wallpaper only; the only bright button is white |
| ElevenLabs | Inter, Waldenburg (display), Hedvig Letters Serif, Geist Mono | Light #fafafa-ish; soft orange to lilac gradients live inside the orb media | Black pills; colour lives only in the media |
| Runway | abcNormal, timesNow, Geist Mono, Courier Prime | White page, saturated video hero | White CTA on video; blue to purple promo bar |
| Cursor | CursorGothic, EB Garamond | Warm off-white page, warm black buttons | Rose and green only in small UI elements |
| Perplexity | not extracted (client-rendered shell) | White, sidebar tinted light | Teal text links and a dark round button; nothing else |

Patterns:

- **One accent at most, and it is small** (a logo, a pill, a status dot). The page's brand colour is its neutral (warm paper, warm black).
- **Display sizes 52 to 100 px (approx), tracking tightened, line-height about 1.0 to 1.1**, left aligned for dense products (Linear, Granola) and centred for assistants (Claude, Raycast).
- **Body 16 to 18 px in neutral grey, one line of 60 to 70 characters or less.** Captions 13 to 14 px.
- **Rounding is pill for buttons and 12 to 16 px for UI frames**, 0 for photographic hero (Anthropic).
- **Motion seen or implied:** floating thumbnails (Claude), looping run lists (Linear), typing and spinner states inside the UI fragment (Granola, Clerk's equivalent on the dev side), carousel of orbs with play (ElevenLabs), video (Runway). None of it is decorative blobs; every moving thing shows the product doing something.

## 1.4 Clichés to avoid (what makes an AI page read as generic today)

Marked as my synthesis from reading these pages against the many that look alike; not claims about any single site.

- **Purple to blue gradient blobs, glowing orbs and aurora backgrounds** behind a centred H1. (The best pages use photographs, collage, illustration, or none.)
- **The sparkle icon on every feature** and "AI-powered" as a badge on things that are just features.
- **Three equal rounded cards with a top-left icon, a 3-word title and 2 lines of text**, repeated twice.
- **Dark navy with a spotlight gradient and a 1 px glowing card border** (the "Linear clone" look). Linear itself uses it with real diffs and keys; copies use it with nothing inside.
- **Generic hero copy:** "Supercharge your workflow", "Unlock the power of AI", "The future of X, powered by AI", "Your AI-powered copilot for everything". The good pages are specific verbs about a specific job.
- **A chat bubble mock with "How can I help you today?"** as the product shot. Show a result (a diff, a note, a brief) instead.
- **Fake round numbers and unsourced superlatives:** "10x faster", "99% accuracy", "Trusted by 10,000+ teams" with no names.
- **Stock-photo smiling team headshots and invented avatar testimonials.** If testimonials are fictional, name a plausible fictional role and company and keep them about one concrete outcome.
- **Gradient text on every heading.** Use it, if at all, once.
- **Emoji as bullets, every section centred, every CTA the same weight.**
- **Inter at 600 on #6366f1 on white with `rounded-2xl` and a soft shadow.** That exact stack identifies a template from across the room.

## 1.5 Three distinct aesthetic directions

1. **Paper and ink.** Warm paper (a #f4efe6 family), a literary serif H1 at 90 px or more, one halftone or cut-paper collage, and a product shown as a document with margin notes and a cursor in it, not a chat. A single small saturated accent (a lime or vermilion pill). Why it stands out: the dark-neon default is everywhere; the warm-paper end is where Claude, Granola and Anthropic live, so it is credible, but a notebook or ledger conceit would still be original.
2. **Instrument panel.** Dark neutral, hairline grid, tabular numerals, mono labels, and a hero that is a running log of an agent's timestamped steps (queued, read 14 files, wrote diff, waiting for review). One signal colour (amber or phosphor green) used only for state. Why: it is honest about what agents do, and the data is the decoration; it answers "AI as black box" visually.
3. **Manifesto column.** A single centred column, no hero image, where the H1 is a four-line paragraph mixing bold sans and regular serif (the Anthropic pattern), with inline live chips (a model name, a number, a waveform) set into the sentence, and demos appearing as the reader scrolls. Why: nothing else on the web looks less like a SaaS template and it costs very little in assets.

## 1.6 Realistic content ideas

Primary: **Tallybook, an AI bookkeeper for small firms.**

- Hero H1 idea (pattern, not a slogan to ship): "Your books, closed by the 3rd." Support line: "Tallybook matches receipts, chases missing ones, and drafts the month-end close for your accountant to review." Trust line under CTA: "Reads your bank feed, never moves money."
- Primary CTA: "Connect a bank account". Secondary: "See a sample close".
- Product artifact: a month-end close checklist with 31 of 34 items checked, a review queue of 3 flagged transactions with amounts ($1,284.00 "Kessler Print Co", $86.40 "Parcelhaus"), and a status line "Matched 412 of 438 transactions (94.1%)".
- Capabilities (deep dives): Receipt matching, Missing-receipt chasing by email, Month-end close, Ask your ledger ("What did we spend on freight in Q3?"), Accountant handoff pack, Audit trail of every agent action.
- Audience switcher: Freelancers, Studios, Shops, Accountants.
- Control block: "Read-only bank access", "Every entry has a source and an undo", "Your ledger stays exportable to CSV and QuickBooks format".
- Pricing hint: Free (up to 40 receipts a month), Solo $19 a month, Studio $49 per seat a month (3 or more), Accountant $0 (invite unlimited clients, pay per client $6).
- Ecosystem: Plaid-style bank connections (use a fictional name), email, Slack, "Bring your own model key".
- Footer proof: "SOC 2 Type 1 observed, Type 2 in audit" (specific, honest, slightly awkward is believable).

Alternative: **Marrow, an AI field notebook for researchers** (transcribes interviews, tags themes, drafts the methods section). Good if the paper-and-ink direction is chosen.

## 1.7 Low-fidelity pattern sketch (a generic skeleton, not any site's layout)

```
[ wordmark ]        [ nav x4 ]                 [ log in ] [ CTA pill ]
------------------------------------------------------------------
 eyebrow (small, grey)
 H1: 4-9 words, 2-4 lines, tight tracking          +-----------------+
 one supporting sentence                           | real artifact   |
 [ primary CTA + platform ]  [ secondary ]         | with live state |
 trust / constraint caption                        +-----------------+
------------------------------------------------------------------
 logos x6-10  OR  3 named quotes with titles
------------------------------------------------------------------
 01 claim      02 claim      03 claim
------------------------------------------------------------------
 H2 (verb phrase)  +  1-2 sentences        | UI fragment 1
 UI fragment 2      |  H2 + 1-2 sentences  (alternate, 4-6 times)
------------------------------------------------------------------
 audience / stage switcher (tabs or sentence builder)
------------------------------------------------------------------
 control and privacy: 4 short points
------------------------------------------------------------------
 pricing hint / free tier line      FAQ x4-6      closing CTA
```

## 1.8 Checklist for the AI theme

- Hero H1 is a verb or a category with a differentiator, under 10 words, and does not contain "AI-powered".
- One filled CTA, one secondary, one caption under them that states a limit or a promise.
- The hero artifact has a state (loading, mid-edit, a named person's data) and invented-but-plausible specifics.
- Every moving element shows the product doing something; nothing floats for decoration.
- A control and privacy block exists and is concrete.
- One accent colour, used for state or a small pill, not for surfaces.
- A serif or a distinctive display face is chosen on purpose; body is a plain grotesque; a mono is used for labels.
- Customer proof is named and specific, or absent. No grey "Acme" strip.


---

# Part 2. Developer tool / API landing page

## 2.1 References (ten read)

| # | Site and URL | Conf. | What makes it work |
|---|---|---|---|
| 1 | **Resend** https://resend.com | S | Black page, H1 "Email for developers" in a large serif (domaine, approx 80 px) with a silver gradient fill, a dark 3D object (a dark puzzle-cube render) at right. CTAs: dark pill "Get started" and a ghost "Setup prompt" with a copy icon (agent onboarding). The "Integrate" section has a language strip (Node.js, Serverless, Ruby, Python, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP) over a framework strip (Next.js, Remix, Nuxt, Express, Hono, Redwood, Bun, Astro) and a line-numbered code sample with "View on GitHub" and "Download ZIP". Then a live "Send" box that streams `HTTP 200: { "id": ... }` rows, a "Test mode" with event types (delivered, clicked, opened, complained, bounced), webhooks, "Full email control through MCP" with the MCP URL and a terminal, and "Works with any agent you use" (agent names as a logo row). |
| 2 | **Vercel** https://vercel.com | S | Light #fafafa. Left-aligned H1 "Agentic Infrastructure" (Geist, approx 64 px), the triangle mark centred with a soft glow, and three short lines at right ("For coding agents / To ship apps and agents / Automated by agents"). Logo marquee on the bottom edge of the viewport (Meta, DoorDash, OpenAI, SpaceX, Polymarket). Body: three persona blocks (build agents, ship apps, host platforms), each with ONE customer stat ("Notion powers millions of agent conversations daily", "Zapier serves over 100 million monthly website visits", "Mintlify powers documentation for over 20,000 companies") and four feature chips. Then "Recently shipped" and "Built by you, or your agents" with a paste-to-agent button. Fonts: Geist Sans, Geist Mono, Geist Pixel (circle and square variants). |
| 3 | **Supabase** https://supabase.com | S | White, deep green accent. Dot-matrix banner ("Launch Week 16, December 7 to 11") above a hairline nav that includes a GitHub star count chip (115.8K). H1 is two lines, the second one in green ("Build in a weekend / Scale to millions"), with the paragraph in a right column. Under it, a bento of product cards (Postgres Database, Authentication, Edge Functions, Storage, Realtime, Vector, Data APIs), each with a micro-illustration (an outlined elephant, scrolling email chips, a wireframe globe) and a copyable chip like `$ supabase functions deploy`. Then dashboard tabs (Table Editor, SQL Editor, RLS Policies), a React code sample ("Use Supabase with React"), starter templates (Stripe Subscriptions Starter, Next.js Starter, AI Chatbot...), testimonials, "Open source from day one". Fonts: Inter, Manrope, Source Code Pro. |
| 4 | **Clerk** https://clerk.com | S | Light. Black announcement bar ("Configure Clerk with your agent / Install the MCP"). Heavy grotesque H1 "Everything you need for authentication" (approx 64 px, Suisse in CSS). A floating "Copy prompt" pill with framework icons sits at right. The product is the hero: a tab strip (User Authentication, Multi-tenancy, Enterprise Authentication, Agent Authentication) above a live, animated sign-up component (the email field types, a "Last used" badge on the Google button), flanked by blurred neighbour screens. Below: one row per feature, each with its own micro-demo (a list of blocked fraudulent sign-ups with timestamps, a device and session card, an SMS passcode bubble, a magic-link card). |
| 5 | **Neon** https://neon.com | S | Black. Hero is a full-bleed dark "equaliser" image of vertical green and teal bars with glitch scan-lines. An uppercase mono eyebrow ("NEON IS PART OF THE DATABRICKS PLATFORM"), a two-line Inter H1 with a dashed underline on one product term (probably a tooltip; not tested), a white pill CTA and an outlined one ("Read the docs"). Dim greyscale logo row (Outfront, DoorDash, BCG, Retool, Meta, Bitso). Sections carry mono numerals ("BUILD YOUR BACKEND 01", "OPERATE IT WITH AGENTS 02"). A pricing teaser with a free tier and "Pay for what you use". |
| 6 | **Fly.io** https://fly.io | S | Illustrated, lavender to pink, with a hand-drawn scene (rockets, floating island domes, balloons, a purple elephant) running off the right edge. Serif H1 ("Mackinac") "Computers for agents," with a second line in purple italic, coral pill CTA "Start free", ghost "Onboard your agent" with a copy icon. Floating pill nav. Then an integrations list (Claude Code, OpenAI Codex, Cursor, OpenAI Agents SDK, Google ADK and others), use-case blocks (Web Apps, APIs, Coding Agent Workspaces, Agent Fleets, Agent Products), the mega-menu states exact numbers ("18 regions"). Fonts: Mackinac, Fricolage Grotesque, Fragment Mono. |
| 7 | **Railway** https://railway.com | S | Dark navy. A full-width rounded panel with an illustrated night-sky painting; centred serif H1 (IBM Plex Serif, approx 56 px), sub-line with an underlined key word, a purple "Deploy" button and a dark "Agents" button. The real product canvas, with a build log mid-deploy ("DEPLOYING, Creating Containers"), overlaps the illustration under the fold. Body sections are verbs: Build and deploy, Network and connect, Scale and grow, Monitor and observe, Evolve, each with a two-line H2, three micro-claims and an "Alternative to" label (what follows it was not verified). |
| 8 | **Turso** https://turso.tech | S | Dark blue-grey with a thin vertical frame (hairlines at the edges) and a mint accent. Heavy H1, second sentence in mint ("One Architecture."), a mint pill CTA, and a code window with a filename tab (`setup.ts`) whose comments end "That's it. Encrypted. Replicated. Yours." Logos live in a bordered strip with a label cell. Then a problem diagram (one shared database versus a fleet of per-tenant ones), "Five properties of the architecture, not features layered on top" with numerals, "From zero to a database per entity in under a minute", and use cases with exact numbers ("Over 2 million databases created..."). Mint news banner at the top. Fonts: Inter, Geist Mono. |
| 9 | **PlanetScale** https://planetscale.com | S | The outlier. A whole page in a monospace, a sticker-yellow top banner, an orange "Get in touch" button next to an outlined "View sandbox", blue underlined inline links, a bordered 5-column logo grid (Square, Cash App, Blizzard, Cursor, Fin, Etsy, Cloudflare, Slack, Notion, Laravel, ...), and ASCII box-drawing diagrams of the architecture in the body. One customer quote from a named job title. Reads like documentation, not marketing. |
| 10 | **Stripe** https://stripe.com | S | Light with a flowing multicolour ribbon behind the H1 that fades from dark navy to slate in a two-tone headline (approx 48 px, sohne-var). A live-ticking line ("Global GDP running on Stripe: 1.76001596%"), indigo "Get started" and "Sign up with Google", visible column hairlines in the page grid, a logo band, a stat band ($1.9T, 99.999%, 135+, 200M+) and product cards with real demos (a card form with test number 4242). Fonts: sohne-var, SourceCodePro. |

## 2.2 Section-by-section anatomy

1. **Banner (opt).** Launch week, acquisition news, a changelog item: Supabase, Neon, Turso, PlanetScale, Stripe, Clerk all had one on the day I looked. One line with an arrow link.
2. **Nav.** Wordmark; Product, Docs, Pricing, Blog or Changelog; a GitHub stars chip (Supabase, Neon) or a Discord chip (Neon); "Sign in" plain and "Start your project" or "Get started" filled.
3. **Hero.** H1 that states the job in a noun phrase ("Email for developers") or a claim with a contrast ("Build in a weekend / Scale to millions"). One or two lines of support. CTAs: filled "Get started" plus one of Docs, Request a demo, or a **copy-prompt** button. Right or below: either a code window (Turso, Resend) or the product itself (Clerk's component, Railway's canvas).
4. **Logo strip.** Immediately after the hero, 6 to 10 marks. Turso and PlanetScale put them in a bordered box.
5. **Quickstart.** This is the section that makes a dev page real:
   - an install or init command with a copy button,
   - a code sample with line numbers or a filename tab,
   - language tabs (Resend lists 13) and a framework strip,
   - links straight to the repo (View on GitHub), a ZIP of the sample, or a docs page.
   The code must be runnable-looking: real import path, an env variable name, a real-looking id, an error-handling branch, a console.log of the response (Resend's sample does all of these).
6. **Primitives.** The product's 4 to 8 building blocks as a bento or list, each with a micro-illustration or a chip showing the CLI command or API call (Supabase).
7. **Live proof.** Something interactive or animated that is true: a Send button that returns a 200 and an id (Resend), a typing sign-up form (Clerk), a build log (Railway), a stream of blocked sign-ups (Clerk), a ticking stat (Stripe).
8. **Developer experience.** Test mode, local dev, CLI, SDK list, webhooks, MCP and agent skills (Resend, Neon: "Instant operations, Branch everything, Safe automation"), open source (Supabase: "Open source from day one").
9. **Scale or reliability with numbers.** 99.999% uptime, $1.9T volume, 18 regions, "100 Gbps internal networking". Specific numbers with units.
10. **Customer proof with an outcome.** One sentence each: Vercel's Notion, Zapier, Mintlify; Turso's "Tens of thousands of AI agent teams, each coordinating through its own database".
11. **Pricing teaser.** "Starts at $0", free tier summary, pay for what you use (Neon, Railway "hard spending limits", Vercel).
12. **Final CTA** with the same command or button as the hero. **Footer** with Docs, API reference, Changelog, Status, GitHub, Discord, Security.

## 2.3 Typography and colour observed

| Site | Faces (CSS) | Mode | Accent |
|---|---|---|---|
| Resend | domaine (serif display), aBCFavorit, Inter Website, Commit Mono | Black | Silver gradient text, no colour accent |
| Vercel | Geist Sans, Geist Mono, Geist Pixel | Light #fafafa | None: pure black and white |
| Supabase | Inter, Manrope, Source Code Pro | White | Deep green on the H1 second line and primary button |
| Clerk | Suisse, Soehne Mono, Mosaic (CSS var) | Light | Violet dot on active tab; the UI component supplies colour |
| Neon | Inter, IBM Plex Sans, Geist Mono | Black | Green and teal image; white CTA |
| Fly.io | Mackinac (serif), Fricolage Grotesque, Fragment Mono | Lavender gradient | Coral CTA; purple italic |
| Railway | Inter Tight, Inter, IBM Plex Serif, JetBrains Mono | Navy | Violet button |
| Turso | Inter, Geist Mono | Dark blue-grey | Mint on H1, CTA and code strings |
| PlanetScale | Monospace throughout | White | Orange CTA, yellow banner, blue links |
| Stripe | sohne-var, SourceCodePro | Light | Indigo CTAs, multicolour ribbon |

Patterns:

- **Code is typeset like a product asset:** a rounded window with a filename tab and a faint brand tag at the right (Turso), line numbers (Resend), syntax colours drawn from the accent family. It sits at the same visual weight as the H1.
- **Dark pages use one hue only**, usually a green or teal family (Neon, Turso), and keep everything else grey. Light pages use black, white and one brand colour (Supabase, Stripe).
- **Section numbering in mono** ("01", "02") and uppercase mono eyebrows give a spec-sheet feel for little cost.
- **Dense, small, exact:** 13 to 14 px captions, tabular numerals, hairline 1 px borders instead of shadows (Turso, Stripe, Vercel pricing).
- **Hero type 48 to 80 px.** Heavy weights for utilitarian brands (Clerk, Turso), light or serif for editorial ones (Resend, Fly, Railway).

## 2.4 Clichés to avoid

- **A fake terminal with only `$ npm install your-product`** and a blinking cursor. Show the actual next three lines of output.
- **Dummy code:** `import { Client } from "product"`, `apiKey: "YOUR_API_KEY"`, `foo`, `bar`, `hello world`. Real-looking identifiers, ids and env names make the sample believable.
- **A neon gradient glow and a "Trusted by developers worldwide" strip of grey placeholder logos with no names or numbers.**
- **"Get started in minutes", "Built for scale", "Enterprise-grade security"** with no number, no region count, no certificate, no latency.
- **The three-card "Fast / Secure / Scalable" row with a lightning bolt, a shield, a graph icon.**
- **Dashboards drawn as an unlabeled chart with a smooth purple line.** Real dashboards have table rows and mess.
- **Code-block theme in generic Dracula purple and pink with an Inter heading above.**
- **Language tabs that all show the same two lines of pseudo-code.** If there are tabs, each must be different, valid syntax.
- **A giant centred H1 over a dark grid-and-radial-glow background** (the 2022-2024 default). The strongest pages above all have something in the hero that is specific: a 3D object, a hand-drawn world, an equaliser, a live form.

## 2.5 Three distinct aesthetic directions

1. **Terminal-native documentation.** The whole page in one monospace on warm paper, bordered tables for logos and plans, ASCII architecture diagrams, a sticker-coloured banner, and links that look like links (PlanetScale pushed this furthest). Hero is a paragraph plus a runnable command. Why: maximum credibility for infra, almost free to build, and instantly un-templated.
2. **Illustrated and warm.** A single hand-drawn, two or three colour scene (risograph or gouache) bleeding off the edge, a serif H1 with an italic second line, and a rounded coral or yellow CTA (Fly.io's lane). Why: databases and queues are the least charming products on earth, so charm is a differentiator; it also gives the theme a distinct visual identity that survives a colour swap.
3. **Spec sheet on hairlines.** Visible column rules at the page edges, a bordered logo strip with a label cell, numbered mono sections, huge tabular stats, and a hero that is a code window with a filename tab (Turso and Stripe are the nearest). One signal colour for code strings and the CTA. Why: it makes a precise, measured brand feel with only borders and type.

## 2.6 Realistic content ideas

Primary: **Tern, a durable job queue and cron API.**

- H1 pattern: "Background jobs that finish." Support: "Enqueue from any language. Tern retries with backoff, dedupes with idempotency keys, and shows you every attempt." CTAs: "Start free" and "Copy setup prompt".
- Quickstart (believable snippets, not for copying):
  - Install: `npm i @tern/sdk`, env var `TERN_API_KEY`.
  - Enqueue: `await tern.jobs.enqueue("send-invoice", { invoiceId }, { idempotencyKey: invoiceId, retry: { attempts: 5, backoff: "exponential" } })`, then `console.log(job.id) // job_01JF7K...`.
  - Language tabs: TypeScript, Python, Go, Ruby, cURL, each with its own idiom (Go uses a context and a struct; cURL shows a header `Authorization: Bearer $TERN_API_KEY` and an `Idempotency-Key` header).
- Primitives: Retries with backoff, Idempotency keys, Dead-letter queue, Cron with time zones, Replays, Signed webhooks, OpenTelemetry export, Local dev server (`tern dev`).
- Live proof: a "Run a job" button that returns the attempt list (attempt 1 failed 503, attempt 2 succeeded in 412 ms).
- Numbers: p99 enqueue latency 18 ms; 6 regions; 99.99% SLA on Scale; 11.4 billion jobs last month; free tier 100,000 jobs a month.
- Customers with one outcome each: "Halden Pay replaced 3 cron boxes and cut missed invoices from 41 a week to 0."
- Pricing teaser: Hobby $0, Pro $25 a month with 5M jobs, Scale $400 a month with 100M jobs and SLA, additional jobs $0.40 per 100K, hard spending limit on every plan.
- Footer links: Docs, API reference, Changelog, Status, GitHub, Discord, Security, DPA.

Alternative: **Kestrel, feature flags and remote config** (the snippet is a one-line `flag("new-checkout", user)`; a live toggle in the hero that changes a mini page).

## 2.7 Low-fidelity pattern sketch (a generic skeleton, not any site's layout)

```
[ banner: one line + arrow link ]
[ wordmark ] [ Product Docs Pricing Changelog ] [ GitHub 12.4k ] [ Sign in ] [ Get started ]
------------------------------------------------------------------
 H1 (noun phrase or contrast)               +---------------------+
 one or two lines of support                | setup.ts      brand |
 [ Get started ]  [ Copy setup prompt ]     | 1 import ...        |
                                            | 2 const x = ...     |
                                            | 3 console.log(...)  |
                                            +---------------------+
------------------------------------------------------------------
 logos x6-10 (bordered strip with a label cell)
------------------------------------------------------------------
 QUICKSTART:  $ npm i @brand/sdk   [copy]
 language tabs: TS | Python | Go | Ruby | cURL     framework strip
 code sample (line numbers)                         [View on GitHub]
------------------------------------------------------------------
 01 primitive   02 primitive   03 primitive   04 primitive  (bento)
------------------------------------------------------------------
 LIVE PROOF: [ Run it ] -> HTTP 200 { "id": "..." }  (really works)
------------------------------------------------------------------
 DX: test mode | CLI | webhooks | MCP + agent skill | open source
 numbers: p99 latency | regions | uptime | volume (with units)
 customer outcome x3 (one sentence, one number each)
------------------------------------------------------------------
 pricing teaser: starts at $0 + hard spend limit      final CTA (same command)
 footer: Docs  API ref  Changelog  Status  GitHub  Discord  Security
```

## 2.8 Checklist for the dev-tool theme

- The quickstart is above the second fold and the code in it would run if pasted (real import path, env var, id format, error branch).
- Each language tab shows its own idiom, not the same pseudo-code with different keywords.
- There is at least one thing on the page that works or animates truthfully (a button that returns a response, a typing form, a log that scrolls).
- Numbers carry units and come from the product (p99 ms, regions, requests a day).
- An agent onboarding affordance exists (copy-prompt, MCP URL, SKILL file link).
- The footer carries the dev furniture: docs, API reference, changelog, status, GitHub, Discord.
- Code typography is treated as a hero asset: filename tab, line numbers, brand-family syntax colours.


---

# Part 3. SaaS pricing page

## 3.1 References (eight, all with screenshots)

| # | Site and URL | Conf. | What makes it work |
|---|---|---|---|
| 1 | **Linear** https://linear.app/pricing | S | Dark. Modest H1 "Pricing" (approx 44 px) and four columns with NO card backgrounds, only 1 px vertical hairlines. Per column: plan name (H3), price ("$10 per user/month", the unit in grey), a "Billed yearly" toggle in the paid plans, a single check-icon list, and a dark pill button anchored to the bottom of every column so they align. Free: $0, unlimited members, 2 teams, 250 issues, plus its agent platform and agent. Basic $10, Business $16 (adds Triage Intelligence, Code Intelligence, Insights, Asks, Zendesk and Intercom integrations), Enterprise custom. Business alone has two buttons (Get started, Contact sales). Below: a long comparison table grouped by Core, AI and agent workflows, Integrations, Team management, with literal "Included / Not included" cells and an "Add-on" tag; a "Trusted by more than 50,000 companies" line and a "Built for the future. Available today." close. |
| 2 | **Notion** https://www.notion.com/pricing | S | Light. A huge semi-bold H1 "One tool to run your company." (approx 72 px) with a customer logo row (OpenAI, Figma, Volvo, ramp, Cursor) directly under it, then a monthly / yearly segmented toggle with "Save up to 20% with yearly" and "Price in USD". The four plans are grouped into TWO panels with their own sub-headlines: "Essentials for staying organized" (Free $0, Plus $10) and a tinted-grey panel "The AI workspace for work that matters" (Business $20 with a "Recommended" badge, Enterprise custom, with a small illustration). Only the recommended plan has the black filled button. Below: a "Notion Credits" explainer, a "Plans and features" table with a one-line description under every row and custom domain add-on priced per domain ($8 a month yearly, $10 monthly), and "Questions & answers". Fonts: NotionInter, Lyon Text, iA Writer Mono. |
| 3 | **Vercel** https://vercel.com/pricing | S | Light. H1 "Scale your app, control your costs" (approx 64 px), then ONE bordered container split into three columns by hairlines (Hobby, Pro, Enterprise). Prices are oversized: "$0", "$20", "Custom" (Geist, approx 56 px) with a small mono "/mo." suffix. A neutral "Popular" chip next to Pro. Each feature row has its own icon. CTAs: outline (Start deploying), solid black (Start a free trial), outline (Get a demo). After the cards, usage is explained by product area (Delivery Network, Firewall, Compute, AI, Build & Deploy, Observability, Compliance) with included quantities ("1M / month included", "100 GB / month included"), explainers "No idle, no waste" and "Control your spending", an FAQ, and a "Can't decide?" close. |
| 4 | **Framer** https://www.framer.com/pricing | S | Black. H1 "Start free, then scale your site" (approx 52 px) over a four-column outlined grid. Each column has a plan name plus a one-line audience tagline ("Creative personal sites", "Growing professional sites", "Mission critical sites"). The price sits above a dropdown that sets a credit tier inside the plan (1,000 to 15,000 AI credits on Basic; 3,000 to 100,000 on Pro), so the price dial is in the card. Only the Pro column has a coloured (system blue) button; others are dark. A limits table below states overage prices in-line ("then $6 per 10 GB", "$50 per 100 GB (2 TB max)", "then $20 per 100 pages (700 max)") plus add-ons, and an FAQ of at least 11 questions ("What are credits?", "What happens if I go over a limit?", "What is your refund policy?"). Fonts: Inter, Inter Display, GT Walsheim. |
| 5 | **Stripe** https://stripe.com/pricing | S | Light blue-white. H1 "Pricing built for businesses of all sizes", and instead of a plan grid, TWO cards: a white "Standard" card with the whole price in one line ("2.9% + 30 cents per successful transaction for domestic cards") and a dark navy "Custom" card with four stacked tiles (IC+ pricing, Volume discounts, Multi-product discounts, Country-specific rates). A diagonal multicolour ribbon crosses behind them. A sticky pill sub-nav (Standard pricing, Custom pricing, FAQs). Then "Features available out of the box" (8 headed groups) and fee tables per product. Teaches that a pricing page can be a rate card. |
| 6 | **Basecamp** https://basecamp.com/pricing | S | The most unusual layout. A soft green panel; a heavy tight H1 ("Trying is believing. Sign up free, today.") and a live-feeling count ("117,520 people are working in Basecamp right now"). A single widget replaces the plan grid: a vertical radio list at the left (Free 1 project; Freelancer 3 projects, 10 GB; Pro "Not sure? Start here" 8 projects, 25 GB; Pro Plus "The sweet spot" 12 projects, 100 GB; Pro Unlimited unlimited projects, 1 TB) and a detail panel at the right with the selected price, a blue "Start a 30-day free trial" button, and a green-check and red-x feature list with "?" tooltips. Prices: $29, $79, $99, $199 a month (Unlimited billed annually, an FAQ answer says $329 a month on the monthly option). FAQ headings are first-person ("I have pricing questions..."), including non-profit 10% off and free for K-12. Fonts: Graphik, Sharpie, Martian Mono. |
| 7 | **PostHog** https://posthog.com/pricing | S | A playful desktop-OS metaphor: a windowed page over a 3D-rendered meadow wallpaper, desktop icons for Home, MCP, Self-driving, Pricing, Docs, Demo, a "Talk to a human" icon, a Trash icon. The H1 is a claim, "97% of companies use PostHog for free." with "for free." marked in a highlighter, then a chunky amber button with a hard bottom edge and "No credit card required". A parody boxed-software image ("PostHog 3000"). Then "What you get for free, every month" (a grid of quotas: 1M events, 5K recordings, 1M flag requests, 100K exceptions, 1,500 survey responses, 10 GB logs...), "Then why would I pay?" in two numbered steps (1 Free: "No credit card, not a trial", 2 Pay-as-you-go: "same free tier every month"), platform packages, "Doing serious volume? ... no SDRs, no discovery calls", an interactive pricing calculator that reports an estimated total, "Our pricing is designed to make you happy", and a long FAQ (about a dozen questions on data retention, trials, minimums, currency, non-profit discounts). A promise to refund a surprise bill. A "Copy page" control sits at the top. |
| 8 | **Cal.com** https://cal.com/pricing | S | Light, with a heavy display H1 in Cal Sans ("Choose your Cal.com subscription"), a small breadcrumb pill "Pricing" above it, and four cards: Individuals (Free), Teams ($12 per user/month, "Save 25%" tag, YEARLY toggle), Organizations ($28, rendered as an INVERTED dark card as the featured plan, with a white button), Enterprise (Custom). Under each CTA a micro-line ("Free forever", "14 day free trial", "Annual pricing"). Somewhere on the page a "How big is your team?" size picker (Just me, 1-20, 21-200, 201-1000, 1001-2000, 2001+, I need help) previews a team's available times: that is the product demoing itself, not a plan selector (its position on the page was not verified). A feature breakdown table follows, then cross-sells ("Building scheduling into your own product?"). |

Also read in text (no screenshot, not in the table): Supabase pricing and Clerk pricing were fetched and returned 200 but not analysed.

## 3.2 Section-by-section anatomy

1. **Header.** H1 (3 to 8 words) and ONE line: either an outcome ("Scale your app, control your costs") or an anti-pricing-page promise ("97% of companies use PostHog for free."). Some pages skip the line and put social proof under it (Notion logos, Linear's "50,000 companies" line).
2. **Billing control.** Monthly / yearly toggle with the discount stated beside it ("Save up to 20% with yearly", "Save 25%"). Currency note if relevant ("Price in USD"). A team-size picker or plan picker if the product has seat tiers (Basecamp's radio list).
3. **Plan cards or columns (3 to 4).** For each plan:
   - name,
   - the price with the unit ("per user/month", "/mo.", "per seat / month"), and an annual-billing note in grey,
   - ONE line of audience ("For small teams & startups with combined scheduling needs"),
   - one CTA whose label matches the plan's commitment ("Get started", "Start a free trial", "Try for free", "Talk to sales"),
   - "Everything in X, plus:" (Notion, Cal.com, Linear) and 5 to 8 specific features,
   - a micro-line under the button when there is a trial or a limit ("14 day free trial", "Free forever").
   Exactly one plan is marked as recommended: a chip (Vercel "Popular"), a badge (Notion "Recommended"), an inverted card (Cal.com), or a coloured button (Framer).
4. **Usage and limits explained.** Where there is metering, the page explains the meter in plain language and shows included quantities and overage prices: Vercel's per-area tables, Framer's in-line overages, PostHog's monthly free quotas and calculator, Stripe's rate card.
5. **Spend controls.** Vercel "Control your spending" (limit, alerts, stop before over budget), Railway's hard limits (dev tool page), PostHog's refund promise. This is the answer to the fear of a surprise bill.
6. **Comparison table.** Grouped by category with 6 to 10 groups, plan columns that stay visible, literal states ("Included", "Not included", "Add-on", numbers, "5 teams") and per-row tooltips (Notion). Sticky header with the plan names and prices.
7. **Add-ons.** Priced to the unit (Notion custom domain $8 a month per domain yearly, Framer bandwidth add-on $50 per 100 GB).
8. **Trust.** One line of customer count (Linear 50,000) or logos (Notion), and one quote at most. Compliance mentions where selling to larger teams (Cal.com lists SOC 2, HIPAA, ISO 27001 under Organizations).
9. **FAQ (10 to 12 questions).** Real objections: What happens at the limit? Can I downgrade? Refunds? Taxes? Discounts for non-profits and students? Do I need a card for the trial? (Basecamp, PostHog, Framer all have these.)
10. **Final CTA / sales route.** "Can't decide?" (Vercel), "Talk to a human" (PostHog), "Book a personal demo" (Basecamp).

## 3.3 Typography and colour observed

| Site | Faces | Mode | How the featured plan is marked |
|---|---|---|---|
| Linear | InterVariable | Near-black, no cards, hairlines | Business is the only column with two buttons; "Get started" button is light while others are dark |
| Notion | NotionInter, Lyon Text (serif), iA Writer Mono | Light | "Recommended" badge, tinted grey panel, only black filled button |
| Vercel | Geist Sans, Geist Mono | Light | "Popular" chip, white elevated middle column, solid black CTA |
| Framer | Inter, Inter Display, GT Walsheim, EB Garamond | Black | Only Pro has a blue button |
| Stripe | sohne-var, SourceCodePro | Light blue-white and navy | The dark navy card for Custom; Standard card is white with indigo CTA |
| Basecamp | Graphik, Sharpie, Martian Mono | Pale green panel, white card | Selected radio row highlighted blue, orange tag "The sweet spot" |
| PostHog | RoundHog (display), Source Code Pro, a serif variable | Meadow-green wallpaper, paper-beige window | Amber button with hard shadow |
| Cal.com | Cal Sans (display), a sans, a mono | Light | Dark inverted card |

Patterns:

- **Price numerals are the largest thing in the card** (Vercel at about 56 px) with the unit in a small grey or mono suffix.
- **Hairline structure instead of shadows or fills** for dense products (Linear, Vercel, Framer); soft fills and illustration for friendly ones (Notion, Basecamp, PostHog).
- **Accent colour is spent once** on the recommended plan's CTA.
- **Check icons are small and grey**, not bright green ticks (Linear, Notion, Framer). Basecamp keeps green checks and red x's because it also shows what is NOT included.
- **A toggle changes the price live** and the discount percentage is printed.
- **Copy voice** varies enormously and is a differentiator: Basecamp and PostHog write in first person with humour; Linear and Vercel are terse.

## 3.4 Clichés to avoid

- **"Starter / Pro / Enterprise" with a "Most Popular" ribbon on the middle card and three near-identical bullet lists** ("Priority support", "Advanced analytics", "Unlimited everything"). The real pages state quotas, not adjectives.
- **Round marketing prices with no unit:** "$9", "$29", "$99" with nothing about per what. Every reference shows the unit (per user/month, per seat / month, /mo.).
- **Plans differentiated only by features nobody can evaluate** ("AI insights", "Advanced security").
- **"Contact us" on every paid tier** to hide prices.
- **Countdown timers and fake scarcity** ("Only 3 spots left at this price").
- **A toggle with no stated discount** or a yearly price that is not the monthly price times 12 with a visible saving.
- **No FAQ, or a FAQ of softball questions** ("Is my data safe? Yes!"). Basecamp and PostHog show the useful form.
- **A comparison table that is 40 rows of the same check icon.** Use numbers and states.
- **Gradient border glow on the featured card.** Use inversion, a chip, or a single coloured button.
- **Dark-mode pricing page with purple gradient buttons on all plans.**

## 3.5 Three distinct aesthetic directions

1. **Receipt and ledger.** The page as an itemised invoice in monospace on cream paper: dotted leaders between feature and quantity, a running subtotal that updates as the reader moves a team-size slider, a "Total per month" line in the largest type, a tear-off edge between plans. Plan choice is a quote, not a grid. Why: pricing is where people want to do arithmetic, and a receipt makes the arithmetic the design (PostHog's calculator and Stripe's rate card point this way).
2. **Spec sheet on hairlines.** Dark, no cards, 1 px column rules, prices in giant tabular numerals and a sticky plan header over a long grouped table (Linear and Vercel are the nearest). Exactly one coloured control. Why: restrained, credible for developer-adjacent products, and the layout is cheap to make responsive.
3. **One selector, one answer.** A single configurator: pick a team size or a plan from a list on the left, the right side shows the price, the CTA, and a check and cross list for what is and is not included (Basecamp, with Framer's in-card credits dropdown as a relative). Add a first-person FAQ. Why: it removes the comparison-grid fatigue that every pricing page shares, and the interaction is a legitimate design.md component.

## 3.6 Realistic content ideas

Primary: **Plover, uptime monitoring and status pages.** (If the three themes are meant to feel like one family, Tern from Part 2 could take the same pricing structure.)

| Plan | Price | Who | Key limits |
|---|---|---|---|
| Free | $0 | Side projects | 5 monitors, 3-minute checks, 1 status page, email alerts, 7-day history |
| Team | $29 a month flat (not per seat) | Small teams | 50 monitors, 30-second checks, 3 status pages, Slack and webhook alerts, 90-day history, 5 teammates |
| Business | $99 a month flat | Companies | 200 monitors, 10-second checks, 10 status pages with custom domain, SSO, SMS (500 included), 13-month history, 25 teammates |
| Enterprise | Custom | Regulated and large | Unlimited monitors, 99.99% SLA, SCIM, audit log export, private probe locations |

- Annual billing: 2 months free (about 17%), stated next to the toggle, "Save 17%".
- Add-ons with units: extra monitors $2 per 10 a month, SMS $0.04 each after the included 500, extra teammates $4 each, private status page password $5 a month, extra history retention $9 per additional 12 months.
- Usage explainer: "A check is one request from one location. 50 monitors at 30-second checks from 3 locations is about 12.9 million checks a month, and that is included." (Realistic arithmetic: 50 x 2880 x 3 x 30 = 12.96M.)
- Spend control line: "No overage billing on checks. If you hit the check limit we pause the lowest-priority monitors and email you."
- Recommended plan: Team (chip "Recommended for most teams").
- Trust line: "Watching 1.8 million endpoints for 11,400 teams." plus one named quote with role and company.
- FAQ (real objections): What counts as a monitor? Do status page subscribers count toward limits? What happens if I downgrade with 80 monitors? Refund policy (30 days, no questions)? Do you charge VAT? Is there a nonprofit or open-source discount (yes, free Team plan for registered open-source projects)? Where are probes located (14 locations, list them)?
- Close: "Not sure which plan? Tell us how many endpoints you watch and we will tell you, in numbers, within a day."

## 3.7 Low-fidelity pattern sketch (a generic skeleton, not any site's layout)

```
[ wordmark ] [ nav ]                                   [ log in ] [ CTA ]
------------------------------------------------------------------
 H1 (3-8 words)  + one line      [ logos or "50,000 teams" line ]
 [ Monthly | Yearly  save 17% ]                   Price in USD
------------------------------------------------------------------
 | Free        | Team  (Recommended) | Business     | Enterprise |
 | $0          | $29 /mo flat        | $99 /mo flat | Custom     |
 | for whom    | for whom            | for whom     | for whom   |
 | [ CTA ]     | [ CTA, only filled ]| [ CTA ]      | [ Talk ]   |
 | note: free  | note: 14-day trial  | note: SSO    | note: SLA  |
 | Everything in the previous plan, plus:  (5-8 specific lines)   |
------------------------------------------------------------------
 how usage is metered + included quantities + overage prices
 spend control (limit, alert, refund promise)
------------------------------------------------------------------
 comparison table, grouped, sticky plan header, real states/numbers
------------------------------------------------------------------
 add-ons priced per unit
------------------------------------------------------------------
 FAQ x10-12 (limit behaviour, downgrade, refund, tax, discounts)
 closing: "Not sure?" + route to a human
```

## 3.8 Checklist for the pricing theme

- Every price has a unit, and the yearly toggle prints the saving.
- Exactly one plan is recommended, marked in one way only (chip, inversion, or a single coloured button).
- The plan with the most to explain gets a one-line audience statement, not a tagline.
- Limits are numbers; overage is stated in the same units as the plan.
- One sentence tells the reader what happens when they hit a limit.
- The comparison table is grouped, its header sticks, and its cells say something other than a tick.
- The FAQ answers the awkward questions (refunds, downgrades with usage over the lower plan's limit, tax).
- A way to reach a person exists for the buyer who does not fit the grid.


---

# Part 4. Implications for the three Wish Themes design.md files

Short, because the brief was references, not recommendations. For each theme's design.md to let an agent rebuild the page faithfully, the references suggest recording:

1. **Type system** as named roles: display (serif or grotesque, with size, weight, tracking, line-height), body, mono-label (uppercase, tracking), numerals (tabular for pricing and stats). Specify the actual fallback stack for free fonts, since Wish Themes ships single-file HTML.
2. **One accent colour and where it is allowed** (CTA of the recommended plan, state dots, code strings). The references spend colour once.
3. **Border and radius vocabulary**: pill buttons, 12 to 16 px frames, or hairline 1 px grid; do not mix.
4. **Product artifact spec**: what the hero shows (code window with filename tab; a document with spinner; a plan configurator) and the fake data it uses, so it is rebuilt with the same plausibility.
5. **Agent onboarding element** (copy-prompt pill) as a documented component; it is on 8 of the roughly 20 sites and fits the catalog's AI-agent story.
6. **Copy voice rules** (specific verbs, numbers with units, first-person FAQ if chosen) since the clichés above are mostly copy failures, not styling failures.
7. **Responsive behaviour for the three load-bearing pieces**: the code window (horizontal scroll vs wrap), the plan grid (stack order and which plan comes first on mobile), the hero artifact (what is hidden).

---

# Appendix. Source coverage

| Site | Text and outline | CSS fonts | Screenshot |
|---|---|---|---|
| claude.com/product/overview | yes | yes | yes |
| anthropic.com | yes | yes | yes |
| linear.app/ai | yes | font in HTML | yes |
| granola.ai | yes | yes | yes |
| raycast.com/core-features/ai | yes | yes | yes |
| elevenlabs.io | yes | inline CSS | yes |
| runwayml.com | yes | inline CSS | yes |
| cursor.com | yes | yes | yes (interstitial) |
| perplexity.ai | empty shell | no | yes |
| lovable.dev | HTTP 403 | no | no |
| resend.com | yes | yes | yes |
| vercel.com | yes | yes | yes |
| supabase.com | yes | yes | yes |
| clerk.com | yes | yes | yes |
| neon.com | yes | yes | yes |
| fly.io | yes | yes | yes |
| railway.com | yes | yes | yes |
| turso.tech | yes | yes | yes |
| planetscale.com | yes | not extracted | yes |
| stripe.com | yes | inline CSS | yes |
| linear.app/pricing | yes | font in HTML | yes |
| notion.com/pricing | yes | yes | yes |
| vercel.com/pricing | yes | inline CSS | yes |
| framer.com/pricing | yes | yes | yes |
| stripe.com/pricing | yes | inline CSS | yes |
| basecamp.com/pricing | yes | yes | yes |
| posthog.com/pricing | yes | yes | yes |
| cal.com/pricing | yes | yes | yes |

Not covered: supabase.com/pricing and clerk.com/pricing (fetched, not analysed), Midjourney, Mistral, OpenAI, v0 and Replit landing pages (not fetched), mobile viewports (all screenshots are 1440 x 900 desktop), dark or light theme toggles, and any animation timing.
