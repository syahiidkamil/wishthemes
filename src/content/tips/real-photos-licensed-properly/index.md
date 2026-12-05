---
title: "Real photos, licensed properly"
description: "Use real photographs instead of illustrations, know what CC0 and CC BY ask of you, and keep a PHOTOS.md that credits every image."
date: "2026-12-05"
tags: ["photography", "licensing", "credits", "imagery"]
themes: ["real-estate-agency-site", "photographer-portfolio", "crm-dashboard"]
cover: "cover.png"
sources:
  - title: "Creative Commons, CC0 1.0 Universal deed"
    url: "https://creativecommons.org/publicdomain/zero/1.0/"
  - title: "Creative Commons, Public Domain Mark 1.0 deed"
    url: "https://creativecommons.org/publicdomain/mark/1.0/"
  - title: "Creative Commons, Attribution 4.0 International deed"
    url: "https://creativecommons.org/licenses/by/4.0/"
  - title: "Creative Commons, Attribution 2.0 Generic deed"
    url: "https://creativecommons.org/licenses/by/2.0/"
  - title: "Creative Commons, About CC licenses"
    url: "https://creativecommons.org/cc-licenses/"
  - title: "Creative Commons wiki, Recommended practices for attribution"
    url: "https://wiki.creativecommons.org/wiki/Recommended_practices_for_attribution"
  - title: "Wikimedia Commons, Reusing content outside Wikimedia"
    url: "https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia"
---

A client asks where the photograph on their new home page came from. You remember a search and a free site, in a tab you closed months ago, and nothing else.

If a real site in your category would show a photograph, show a real one, and license it properly: know what its licence asks for, give the credit it asks for, and write it all down in one file next to the images. This post is practical guidance from how the catalog works, not legal advice. For anything with real money or risk behind it, ask a lawyer.

![The first screen of Vang & Holm, the estate agency theme, with a real street photograph of a red brick apartment block in Copenhagen](cover.png)

## A photograph carries details nobody invents

A flat illustration of people around a laptop could belong to any product, and visitors have seen it a thousand times. A photograph carries the light of a particular afternoon, a real street, the texture of a brick.

[Vang & Holm](/themes/real-estate-agency-site), an estate agency site, opens on a red brick block on Egilsgade in Copenhagen, and its one accent colour is sampled from that brick. [Tove Brandel](/themes/photographer-portfolio), a photographer's portfolio, is all photographs, chosen from one photographer so the page reads as one body of work. Neither would survive a swap to illustration.

There are places where photographs do not belong, and those matter too. [Ferrule CRM](/themes/crm-dashboard) shows a face only where a person would really have uploaded one: all six members of the sales team, and 5 of the 26 contacts. The other 21 get initials, because customers do not send you their headshot.

## The catalog accepts CC0, Public Domain Mark and CC BY

| Licence | What it asks of you | Credit |
|---|---|---|
| CC0 1.0 | Nothing. The creator waived their copyright, so you can copy, change and use the work commercially without asking | Not required, but worth giving |
| Public Domain Mark | Nothing. Marks a work as free of known copyright, such as an old photograph whose term has ended | Not required, but worth giving |
| CC BY (2.0, 3.0, 4.0) | Give appropriate credit, link the licence, and indicate if changes were made | Required, and kept wherever the image goes |

Other Creative Commons licences add conditions. NC rules out commercial use, which includes most client work. ND forbids adaptations, and SA asks you to share adaptations under the same licence. Each of those is easy to break by accident on a website, so the catalog does not use them.

Two warnings that catch people. First, CC0 deals with copyright and nothing else. The CC0 deed says plainly that it does not affect publicity or privacy rights. A CC0 portrait of a private person at a party does not mean that person agreed to appear as your customer. For portraits, the catalog uses only stock photographs of adult models, who posed knowing the picture would stand for someone. Second, a licence is tied to its version. Many photographs on Flickr and Wikimedia Commons are CC BY 2.0, and Creative Commons' own guidance notes that licences of version 3.0 and earlier require the title in the credit when the creator supplied one.

## A credit names title, author, source, licence and changes

Creative Commons recommends a short formula, TASL:

- **Title** of the work, if it has one.
- **Author**, as they ask to be credited.
- **Source**, a link to the page where the work lives (the original page, not a shortened link).
- **Licence**, named and linked.

Add a fifth item when you changed the image: a note of what you did, such as "cropped and resized". The licence deeds for both CC BY 2.0 and 4.0 ask you to indicate changes, and every web image gets cropped, resized and recompressed.

On the page itself, a short line is enough when it points to the full record. Vang & Holm's footer reads: "Street photographs by Fred Romero, CC BY 2.0", with the licence linked. The full credit lives in a file.

## Keep a PHOTOS.md next to the images

Every catalog theme with photographs ships a `PHOTOS.md` next to the images. It opens by saying the photographs are not covered by the theme's MIT licence, says which licences apply, then has one row per file:

| File | What it shows | Creator | Licence | Source | Changes |
|---|---|---|---|---|---|
| photo-hero.webp | A red brick apartment block on Egilsgade, Islands Brygge | Fred Romero (Wikimedia Commons) | CC BY 2.0 | Link to the Commons file page | Cropped to 3840 x 1670, resized to 1920 x 835, light blur, WebP |
| photo-agent-signe.webp | A smiling woman with short grey hair and glasses, holding a tablet | Direct Media (StockSnap) | CC0 1.0 | Link to the StockSnap page | Cropped to 4:5, WebP |

That table is a shortened excerpt from Vang & Holm's file. Whoever adopts the theme can see what each image allows, check a doubt against its source in a minute, and find the changes CC BY asks you to note.

Tove Brandel's `PHOTOS.md` adds something worth copying: honesty about what the page pretends. It states in bold that Tove Brandel is an invented photographer who did not take any of the photographs, and that thirteen of them are by one real Flickr photographer under CC BY 2.0. The footer gives the short version: whose photographs, which licence, and that the name is invented.

## Where to find openly licensed photographs

- **Wikimedia Commons** states the licence and author on every file page, and its guide to reusing content outside Wikimedia explains how to credit them.
- **Stock libraries that publish under CC0**, such as StockSnap and the public domain set on rawpixel, are where the catalog finds portraits of models.

Sites with their own licence, rather than Creative Commons, set their own terms. They are not CC0 by another name.

## Check these six things before you ship

1. Every image is a real photograph, or there is a reason it is not.
2. Each licence is CC0, Public Domain Mark or CC BY, read from the source page, not from memory.
3. Portraits are stock photographs of adults posed as models, and no face appears twice across your product.
4. `PHOTOS.md` has a row per file: file, subject, creator, licence, source, changes. Add the title for CC BY images that have one.
5. A visible credit line on the page for every CC BY image, linking the licence.
6. If you give the theme to an AI coding agent, tell it to keep the credit line and `PHOTOS.md` in step when it swaps an image. Agents delete footers they think are boilerplate.

## Test one image in two minutes

Pick any photograph on your page. Without opening your browser history, can you name who took it, the page it came from and its licence? Now open the file that is meant to say so. If the answer is not written down next to the images, start the `PHOTOS.md` today, beginning with that photograph.
