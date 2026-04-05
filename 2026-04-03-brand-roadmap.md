# Russell Jones Brand Roadmap 2026

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tighten, grow, and monetize a personal brand at the intersection of AI-augmented development and Indigenous digital sovereignty — driving consulting leads to NorthOps, building the OIATC/Waaseyaa/Minoo ecosystem audience, and establishing education revenue.

**Architecture:** Four phases in sequence: (1) Brand Foundation locks identity and copy across all platforms, (2) Pipeline Infrastructure establishes the semi-automated content distribution system, (3) Content Engine runs the weekly publishing flywheel, (4) Monetization converts audience into revenue. Phases 1-2 are one-time setup. Phases 3-4 are ongoing operations.

**Tech Stack:** Hugo (blog), Substack (newsletter), YouTube, Buffer (scheduling), dev-to-git (cross-posting), X, LinkedIn, Facebook, Bluesky, dev.to, GitHub

---

## Phase 1: Brand Foundation

### Task 1: Lock Brand Identity

**Files:**
- Create: `~/brand/identity.md` — canonical reference for all brand copy

- [ ] **Step 1: Save the positioning statement**

```
Russell Jones · Ojibwe developer from Sagamok · Building Waaseyaa, Minoo, and OIATC —
the infrastructure stack for Indigenous digital sovereignty · 20+ years in web &
infrastructure · NorthOps consulting
```

- [ ] **Step 2: Write and save the short bio (160 chars — X/Twitter/Bluesky)**

```
Ojibwe dev from Sagamok · Building Waaseyaa, Minoo & OIATC — Indigenous digital
sovereignty infrastructure · NorthOps consulting · Ahnii!
```

- [ ] **Step 3: Write and save the LinkedIn headline**

```
Founder, NorthOps | Building Indigenous Digital Sovereignty Infrastructure | Waaseyaa · Minoo · OIATC
```

- [ ] **Step 4: Write and save the LinkedIn summary**

```
Ahnii! I'm Russell Jones, an Ojibwe developer from Sagamok Anishnawbek in Northern Ontario.

For 20+ years I've built web systems, IT infrastructure, and community internet for
organizations the tech industry typically overlooks.

I'm currently building three things that work together:

· Waaseyaa — a PHP framework designed for Indigenous governance: entity system, access
  control, AI-native, no black-box dependencies
· Minoo — a language and cultural preservation platform: dictionary, teachings,
  community, data sovereignty
· OIATC — the Ontario Indigenous Technology Council: governance, digital sovereignty,
  infrastructure stewardship

Through NorthOps, I work with non-profits, First Nations organizations, and
mission-driven businesses who need enterprise-quality technical leadership without
extractive pricing.

I write and make videos about AI-augmented development, building open source
infrastructure, and what digital sovereignty looks like in code.

Find me at jonesrussell.github.io/me
```

- [ ] **Step 5: Write and save the GitHub profile bio**

```
Ojibwe dev from Sagamok · Building Waaseyaa (PHP framework), Minoo (language
preservation), and OIATC · NorthOps consulting · 20+ years in web & infrastructure
```

- [ ] **Step 6: Confirm unified handle**

Handle to use everywhere: `jonesrussell`
Already active on: GitHub (`jonesrussell`), LinkedIn (`jonesrussell42` — update if possible)

- [ ] **Step 7: Write and save identity.md**

Save all copy above to `~/brand/identity.md`. This is the single source of truth.
Pull from it every time you update a platform. Never write bios from scratch again.

- [ ] **Step 8: Commit**

```bash
cd ~/brand && git init && git add identity.md && git commit -m "feat: lock brand identity"
```

---

### Task 2: Update All Platform Profiles

**Reference:** `~/brand/identity.md`

- [ ] **Step 1: Update X/Twitter**
  - Bio: 160-char bio from Task 1 Step 2
  - Website: `https://jonesrussell.github.io/me`
  - Pinned post: write after Task 10 (first YouTube video)

- [ ] **Step 2: Update LinkedIn**
  - Headline: from Task 1 Step 3
  - About: from Task 1 Step 4
  - Featured section: add links to OIATC site, Waaseyaa GitHub repo, Minoo
  - Custom URL: confirm `linkedin.com/in/jonesrussell42`

- [ ] **Step 3: Update GitHub profile (jonesrussell/jonesrussell repo)**

Edit `README.md` in the special profile repo to include:

```markdown
# Ahnii! I'm Russell Jones

Ojibwe developer from Sagamok Anishnawbek, Northern Ontario.

Building the infrastructure for Indigenous digital sovereignty:

- [Waaseyaa](https://github.com/waaseyaa/framework) — PHP framework for Indigenous governance
- [Minoo](https://minoo.live) — language and cultural preservation platform
- [OIATC](https://oiatc.ca) — Ontario Indigenous Technology Council

20+ years in web development and IT infrastructure.
[NorthOps](https://northops.ca) consulting for non-profits and First Nations organizations.

Find my writing at [jonesrussell.github.io/me](https://jonesrussell.github.io/me)
```

  - Pin repos: waaseyaa/framework, oiatc-waaseyaa, minoo, jonesrussell/me

- [ ] **Step 4: Update dev.to profile**
  - Bio: medium bio condensed to 2 sentences
  - Website: blog URL
  - Confirm all existing posts have `canonical_url` set (see Task 7)

- [ ] **Step 5: Update Facebook**
  - Bio: positioning statement from Task 1 Step 1
  - Website link: OIATC site or blog

- [ ] **Step 6: Verify consistency across all platforms**
  - Open each profile side by side
  - Check: name spelling, bio accuracy, website link, profile photo is same on all

---

### Task 3: YouTube Channel Rebrand

**Current:** @fullstackdev42
**Target:** Channel aligned with actual work and identity

- [ ] **Step 1: Change channel name**

In YouTube Studio → Customization → Basic info:
  - Channel name: **Russell Jones**
  - Handle: `@jonesrussell` (check availability) or `@jonesrussell42`

- [ ] **Step 2: Update channel description**

```
Ahnii! I'm Russell Jones, an Ojibwe developer from Sagamok building the infrastructure
for Indigenous digital sovereignty.

I make videos about:
· Waaseyaa — the PHP framework I'm building for Indigenous governance
· AI-augmented development (Cursor, GitHub Copilot, agentic workflows)
· Minoo — language and cultural preservation in code
· Practical web development tutorials

Blog: [blog URL]
Newsletter: [Substack URL]
NorthOps consulting: northops.ca
```

- [ ] **Step 3: Update channel links**

Add: blog, OIATC site, Substack, NorthOps

- [ ] **Step 4: Update channel banner**

Text on banner: `Russell Jones · Ojibwe developer · Waaseyaa · Minoo · OIATC`
(Create in Canva or Figma — 2560x1440px, safe zone 1546x423px)

- [ ] **Step 5: Set channel trailer**

Point to the return video from Task 10 once recorded.
Until then: leave as-is or remove existing trailer.

---

### Task 4: Launch Substack

- [ ] **Step 1: Create Substack publication**

Go to substack.com → New publication:
  - Publication name: **Ahnii!**
  - Subtitle: `Building Indigenous digital sovereignty infrastructure — Waaseyaa, Minoo, OIATC, and the code behind it`
  - URL slug: `ahnii` or `jonesrussell`

- [ ] **Step 2: Write the About page**

```
Ahnii! I'm Russell Jones — Ojibwe developer from Sagamok, Northern Ontario.

This newsletter is where I think out loud about building Waaseyaa (a PHP framework
for Indigenous governance), Minoo (language and cultural preservation), OIATC (the
Ontario Indigenous Technology Council), and AI-augmented development in practice.

Published weekly. Free to read.

Ahnii — welcome.
```

- [ ] **Step 3: Configure welcome email**

In Settings → Emails → Welcome email:

```
Subject: Ahnii — welcome

Thanks for subscribing.

One email a week. Real work, real problems, real code. No fluff.

I'm currently building:
· Waaseyaa — a PHP framework for Indigenous governance
· Minoo — language preservation and community platform
· OIATC — Ontario Indigenous Technology Council

Through NorthOps I work with non-profits and First Nations organizations who need
solid technical leadership.

Reply to this email anytime if you want to talk.

Ahnii,
Russell
```

- [ ] **Step 4: Write and publish Issue 1**

Topic: **"Why I named my framework Waaseyaa"**

Structure:
```
- What Waaseyaa means in Ojibwe
- The problem I was trying to solve (Indigenous communities + black-box systems)
- What I built and why it's different
- Where it's going (OIATC, Minoo)
- Call to action: follow the build, subscribe
```

Length: 500-800 words. Personal, direct. First person throughout.

- [ ] **Step 5: Add Substack link to all platform profiles and newsletter footer**

---

### Task 5: Add Bluesky

- [ ] **Step 1:** Create account at bsky.app
- [ ] **Step 2:** Handle: `jonesrussell.bsky.social`
  - Optional later: set custom domain `jonesrussell.ca` as handle
- [ ] **Step 3:** Bio: use 160-char bio from Task 1 Step 2
- [ ] **Step 4:** Follow starter packs: Indigenous tech, PHP community, AI dev
- [ ] **Step 5:** First post:

```
Ahnii! I'm Russell Jones, an Ojibwe developer from Sagamok.

I'm building:
· Waaseyaa — PHP framework for Indigenous governance
· Minoo — language preservation platform
· OIATC — Ontario Indigenous Technology Council

Newsletter: [Substack URL]
Blog: [blog URL]

Good to be here.
```

---

## Phase 2: Content Pipeline Infrastructure

### Task 6: Set Up Buffer

Buffer schedules posts across X, LinkedIn, Facebook, and Bluesky from one queue.

- [ ] **Step 1:** Create account at buffer.com
  - Free tier: 3 channels, 10 scheduled posts (enough to start)
  - Paid ($6/mo): unlimited posts, more channels — upgrade when weekly cadence is established

- [ ] **Step 2:** Connect channels
  - X (Twitter)
  - LinkedIn
  - Facebook
  - Bluesky (Settings → Channels → Add → Bluesky)

- [ ] **Step 3:** Set posting schedule

```
X:        Mon, Wed, Fri — 9:00am ET
LinkedIn: Tue, Thu — 8:00am ET
Facebook: Mon, Fri — 12:00pm ET
Bluesky:  Mon, Wed, Fri — 9:00am ET
```

- [ ] **Step 4:** Install Buffer browser extension

Chrome/Firefox extension for one-click queue from any webpage.

- [ ] **Step 5:** Add 5 post ideas to Buffer queue immediately so the pipeline isn't empty**

Example first posts (write these now):
  1. X: "Building a PHP framework from scratch in 2026 because the existing ones weren't built for Indigenous governance. Here's what that means in practice. 🧵"
  2. LinkedIn: the NorthOps + OIATC positioning story (medium bio adapted as post)
  3. Facebook: warm intro — Ahnii, here's what I'm building and why
  4. Bluesky: intro post from Task 5 Step 5
  5. X: "Waaseyaa means [Ojibwe meaning]. Named it that because [reason]. It's a PHP framework. Here's what makes it different."

---

### Task 7: Hugo → dev.to Automated Cross-Posting

- [ ] **Step 1:** Add canonical URL to all existing Hugo blog post front matter

For each post in `~/dev/blog/content/posts/`:
```yaml
---
title: "Post Title"
date: 2026-04-07
canonical_url: https://[your-blog-domain]/posts/post-slug/
---
```

Run to find posts missing canonical_url:
```bash
grep -rL "canonical_url" ~/dev/blog/content/posts/
```

- [ ] **Step 2:** Install dev-to-git

```bash
cd ~/dev/blog
npm install --save-dev dev-to-git
```

- [ ] **Step 3:** Create `.env` in blog root (gitignored)**

```bash
echo "DEV_TO_API_KEY=your_api_key_here" >> ~/dev/blog/.env
echo ".env" >> ~/dev/blog/.gitignore
```

Get API key: dev.to → Settings → Extensions → DEV Community API Keys → Generate

- [ ] **Step 4:** Create `dev-to-git.json` in blog root

```json
[]
```

(Starts empty. You add entries for each post you want cross-posted.)

- [ ] **Step 5:** Add to blog Taskfile.yml

```yaml
publish:devto:
  desc: Cross-post to dev.to
  cmds:
    - npx dev-to-git
```

- [ ] **Step 6:** Test with one post

Add the most recent post to `dev-to-git.json`:
```json
[
  {
    "id": null,
    "relativePathToArticle": "./content/posts/your-post-slug.md"
  }
]
```

Run: `task publish:devto`
Expected: post appears as draft on dev.to. Review and publish manually first time.

---

### Task 8: Create Content Templates

**Save to:** `~/brand/templates/`

- [ ] **Step 1: Create `x-thread.md`**

```markdown
# X/Bluesky Thread Template

[Hook — one line that stops the scroll. Strong claim, provocative question, or specific
number. No "I" to start. No "just".]

[Context — 1-2 lines. Why this matters, who it affects.]

[Substance — 3-5 short paragraphs or bullets. Each one could stand alone.]
· Point one
· Point two  
· Point three

[Payoff — the insight. What the reader now understands that they didn't before.]

[CTA]
Full post: [URL]
Newsletter: [Substack URL]

#IndigenousTech #WebDev [1 specific tag]
```

- [ ] **Step 2: Create `linkedin-post.md`**

```markdown
# LinkedIn Post Template

[Hook line — bold claim, specific number, or unexpected statement. Under 150 chars.
This is what shows before "see more".]

[Personal angle — 1-2 sentences. Why YOU are talking about this. Credibility line.]

[Main content]
· Point one (specific, not vague)
· Point two
· Point three

[Observation or conclusion — what you want them to walk away thinking]

What do you think? [Optional question to drive comments]

---
Building Waaseyaa, Minoo & OIATC — Indigenous digital sovereignty infrastructure.
Subscribe: [Substack URL]
```

- [ ] **Step 3: Create `facebook-post.md`**

```markdown
# Facebook Post Template

[Warm opener — can start with Ahnii! for community-facing posts. Personal, human.]

[Story or context — what you're working on, a moment from the week, a problem you hit.]

[The thing you want to share — progress update, insight, question for the community.]

[Invite — "Anyone else dealing with this?" or "Thoughts?" or just leave it open.]

[Link if applicable — blog post, OIATC update, Substack]
```

- [ ] **Step 4: Create `youtube-brief.md`**

```markdown
# YouTube Video Brief Template

**Title:** [Outcome] in [Time OR Tool] | [Year if tutorial]
Title formula: specific + useful + searchable. Under 60 chars.

**Hook (first 30 seconds):**
- Problem: [what the viewer is struggling with]
- Why it matters: [consequence of not solving it]
- Promise: [what we'll build/fix by the end]

**Body:**
- Step-by-step, show terminal/code
- Narrate decisions, not just actions ("I'm using X because Y, not Z")
- One concept per section

**Payoff:**
- Working result shown in full
- What to do next / where this leads

**End screen CTA:**
- Subscribe
- Newsletter: [Substack URL]
- GitHub: [repo URL]

**Tags:** [5-8 tags, mix broad and specific]
**Description (150 words):** [What it covers, who it's for, links]
**Thumbnail:** Face + outcome text. High contrast. No clutter.
```

- [ ] **Step 5: Create `newsletter-issue.md`**

```markdown
# Newsletter Issue Template

**Subject:** [Specific thing I did or thought about] — Ahnii! #[issue number]
Good subject: "I rewrote Waaseyaa's access layer — here's why — Ahnii! #4"
Bad subject: "Weekly update #4"

---

Ahnii,

[What I built or worked through this week — 2-3 paragraphs. Personal voice.
Specific details. What broke, what surprised me, what I learned.]

**What I shipped**
· [Specific thing with link]
· [Specific thing with link]

**What I'm thinking about**
[One observation, question, or tension from the week. Not a list. A thought.]

**Worth your time**
[One external link. One sentence on why it's worth reading.]

Ahnii,
Russell

---
Forwarded this? Subscribe: [Substack URL]
NorthOps consulting: northops.ca
Working on something for your community? Let's talk: russell@web.net
```

---

## Phase 3: Content Engine (Weekly Flywheel)

### Task 9: Weekly Content Workflow

This is the repeating weekly operation. Block time for it or it won't happen.

**Topic rotation (cycle through these):**
1. Waaseyaa devlog — what you built, why, what broke
2. AI-augmented dev technique — specific workflow or tool
3. OIATC / Minoo update — progress, decisions, the mission
4. Indigenous tech perspective — the "why" behind the work
5. Practical tutorial — searchable, beginner-friendly, builds YouTube audience

---

**Monday — Write (2 hours)**

- [ ] Choose topic from rotation
- [ ] If topic is a coding session (Waaseyaa/Minoo devlog): run `session-to-blog` skill on the session
- [ ] Otherwise: write blog post using `blog-writing` skill
  - Voice: opens "Ahnii!", closes "Baamaapii", second person, no em dashes
  - File: `~/dev/blog/content/posts/YYYY-MM-DD-slug.md`
  - Length: 600-1200 words
  - Include `canonical_url` in front matter
- [ ] Review draft using `blog-reviewing` skill before publishing
- [ ] Publish: `cd ~/dev/blog && task build && task deploy`
- [ ] Cross-post to dev.to: `task publish:devto` — review draft, add tags, publish

**Tuesday — Distribute (30 min)**

- [ ] Generate all social copy in one pass using `social-media-posts` skill
  - Input: the published blog post
  - Output: `~/dev/blog/content/posts/{slug}-social.md` with Facebook, X, LinkedIn, Bluesky copy
- [ ] Refine LinkedIn copy using `marketing-linkedin-content-creator` agent
  - Schedule via Buffer: Thursday 8am
- [ ] Refine X/Bluesky thread using `marketing-twitter-engager` agent
  - Queue in Buffer: Wednesday 9am (X and Bluesky simultaneously)

**Wednesday — Newsletter (30 min)**

- [ ] Write newsletter issue using template from `~/brand/templates/newsletter-issue.md`
- [ ] Voice: same as blog — direct, no em dashes, no filler
- [ ] Include: link to Monday's post + one additional item (shipped thing, external link)
- [ ] Schedule in Substack: Thursday 8am

**Thursday or Friday — YouTube (variable)**

- [ ] Option A: Record one tutorial video (7-12 min) — use `~/brand/templates/youtube-brief.md`
- [ ] Option B: Record a short devlog (3-5 min) — what you shipped this week
- [ ] Run `marketing-video-optimization-specialist` agent to generate: optimized title (5 variants), description, tags, thumbnail concept
- [ ] Upload to YouTube, apply optimized metadata, schedule for following Tuesday 9am
- [ ] Queue teaser post in Buffer (X/LinkedIn/Bluesky) for publish day

**Weekend — Facebook (10 min)**

- [ ] Write community-tone update using `~/brand/templates/facebook-post.md`
- [ ] Warm, personal, uses "Ahnii!" where appropriate
- [ ] Link to blog post or OIATC update if relevant

---

### Task 10: YouTube Return Video

**This is the first video back. It reintroduces you and sets the new direction.**

Topic: **"I built a PHP framework for Indigenous governance — here's why"**

- [ ] **Step 1: Write script from this outline**

```
0:00 Hook:
"Most PHP frameworks are built by people who don't care who runs them or who owns
the data they process. I do care. So I built one."

0:30 Who I am:
Name, Ojibwe from Sagamok, 20 years building web systems, what I've been working on.

1:30 The problem:
Indigenous communities getting locked into black-box systems. Extractive data
practices. Governance added as an afterthought. No way to own your own infrastructure.

3:00 What Waaseyaa is:
Entity system. Access control with real granularity. AI-native from the start.
Built on PHP 8.4 and Symfony components. Show the OIATC site running on it.

5:00 Minoo and OIATC:
What they are. How they connect to Waaseyaa. Where this is all going.

6:30 What's next:
I'm making videos about building this. Subscribe if you want to follow along.
Newsletter: [Substack URL]. GitHub: [Waaseyaa repo].

7:30 End.
```

- [ ] **Step 2:** Record (aim for 8-10 minutes, no longer)
- [ ] **Step 3:** Run `marketing-video-optimization-specialist` agent to generate:
  - 5 title variants (pick the strongest)
  - Thumbnail concept: face + outcome text, high contrast
  - 150-word SEO description
  - 8 tags (mix broad and specific)
- [ ] **Step 4:** Upload with optimized metadata from Step 3
- [ ] **Step 5:** Set as channel trailer (completes Task 3 Step 5)
- [ ] **Step 6:** Run `social-media-posts` skill to generate platform copy for the video
- [ ] **Step 7:** Queue posts in Buffer using `marketing-twitter-engager` (X/Bluesky) and `marketing-linkedin-content-creator` (LinkedIn)

---

## Phase 4: Monetization

### Task 11: NorthOps Consulting Positioning

- [ ] **Step 1:** Confirm NorthOps website exists and is live at northops.ca

If not live yet, minimum viable page:
```html
NorthOps
Technical leadership for non-profits and First Nations organizations.

Services:
· Web infrastructure and DevOps
· AI-augmented development
· Waaseyaa-based custom builds
· Strategic technical advisory

Who we work with:
First Nations organizations, non-profits, mission-driven businesses who need
enterprise-quality technical leadership without extractive pricing.

[Book a discovery call — Calendly link]
[russell@web.net]
```

- [ ] **Step 2:** Add NorthOps link to all platform profiles and newsletter footer (if not done in Phase 1)

- [ ] **Step 3:** Write one LinkedIn post per month that explicitly describes NorthOps services

Template:
```
If your organization is:
· A First Nations community with tech that doesn't serve you
· A non-profit running on systems nobody understands anymore
· A mission-driven business that needs real technical leadership

NorthOps might be the right fit.

I'm Russell Jones — Ojibwe developer, 20+ years building web infrastructure.
I work with organizations the tech industry typically overlooks.

Discovery call: [Calendly URL]
```

---

### Task 12: Grant Research (Run Quarterly)

**Save findings to:** `~/brand/grants/YYYY-QN-research.md`

- [ ] **Step 1:** Search these sources each quarter

```
Federal:
· Canada Council for the Arts — Digital Originals (digital media, Indigenous content)
· Canadian Heritage — Indigenous Languages and Cultures (→ Minoo)
· NRC IRAP — innovation funding (→ Waaseyaa framework development)
· CDAP (Canada Digital Adoption Program) — digital transformation

Ontario:
· Ontario Creates — Interactive Digital Media
· Ontario Trillium Foundation — community impact tech
· Northern Ontario Heritage Fund

Indigenous-specific:
· First Nations Information Governance Centre
· National Aboriginal Capital Corporations Association
· Local community foundations (Sagamok, surrounding area)
```

- [ ] **Step 2:** For each relevant grant, create `~/brand/grants/YYYY-grant-name.md`**

```markdown
# [Grant Name]

**Funder:** [Organization]
**Amount:** [Range]
**Deadline:** [Date]
**Eligibility:** [Key requirements]
**Fit:** [How Waaseyaa/Minoo/OIATC qualifies]
**Contact:** [Name and email if known]
**Status:** [Researching / Preparing / Submitted / Awarded / Declined]
```

- [ ] **Step 3:** Write a reusable one-page OIATC project summary**

Save to `~/brand/grants/oiatc-project-summary.md`:
```
OIATC — Ontario Indigenous Technology Council

What it is: A technology council building Indigenous-governed digital infrastructure
in Ontario. Led by Russell Jones (Ojibwe, Sagamok Anishnawbek).

What we're building:
· Waaseyaa — a PHP framework for Indigenous governance (open source)
· Minoo — a language and cultural preservation platform (data sovereignty)

Why it matters: Indigenous communities currently depend on black-box systems built by
organizations with no accountability to those communities. OIATC builds the alternative.

Requested funding: [adjust per application]
Use of funds: [adjust per application]
Contact: russell@web.net
```

---

### Task 13: Education Revenue

- [ ] **Step 1:** Enable Substack paid tier**

Settings → Payments → Enable paid subscriptions:
  - Free tier: weekly newsletter (all subscribers)
  - Paid tier ($8/month or $80/year): deep-dive technical posts, early course access, monthly Q&A

- [ ] **Step 2:** Check YouTube monetization eligibility**

YouTube Studio → Earn tab:
  - Threshold: 1,000 subscribers + 4,000 watch hours in 12 months
  - If not yet eligible: note current numbers and set target date
  - Priority videos to hit threshold (searchable topics): Cursor AI workflow, PHP 8.4 features, AI pair programming

- [ ] **Step 3:** Outline the first course: "AI-Augmented PHP Development"**

Save to `~/brand/course-outline.md`:

```markdown
# AI-Augmented PHP Development with Waaseyaa

Platform: Udemy or Gumroad
Price: $49-79
Length: ~4 hours

## Module 1: Waaseyaa Setup and Project Structure
- Installing Waaseyaa
- Entity system basics
- First route and controller

## Module 2: Entity System and Access Control
- Defining entity types
- Access policies
- Field-level access control

## Module 3: AI-Augmented Workflow
- Cursor + Waaseyaa: setting up CLAUDE.md and rules
- Prompt patterns for framework-specific code
- Agentic workflows for repetitive tasks

## Module 4: Deploying a Waaseyaa Application
- Environment config (12-factor)
- SQLite vs. production database
- Deploy script walkthrough (rsync-based)

## Module 5: Real Project — Build the OIATC Site
- Walk through oiatc-waaseyaa as a real example
- Twig templates and CSS design system
- Queue jobs and background processing
```

---

## Monthly Metrics Tracker

Review these on the first Monday of each month.

| Metric | Source | Month 1 | Month 3 | Month 6 target |
|---|---|---|---|---|
| Substack subscribers | Substack dashboard | — | — | 500 |
| Newsletter open rate | Substack dashboard | — | — | 40%+ |
| YouTube subscribers | YouTube Studio | — | — | 2,000 |
| YouTube watch hours | YouTube Studio → Analytics | — | — | 4,000 |
| LinkedIn followers | LinkedIn analytics | — | — | +200/mo |
| NorthOps inquiries | Your inbox | — | — | 2-3/mo |
| Bluesky followers | bsky.app | — | — | 300 |
| dev.to followers | dev.to dashboard | — | — | 500 |

Fill in Month 1 baseline on the first review. Set Month 3 targets based on Month 1 actuals.

---

## Execution Order

Run phases in sequence. Do not skip to monetization before the pipeline works.

```
Week 1:  Phase 1 — Tasks 1-5 (brand foundation, platform updates, Substack launch)
Week 2:  Phase 2 — Tasks 6-8 (Buffer, dev.to cross-posting, templates)
Week 3+: Phase 3 — Task 9 begins (weekly flywheel, runs forever)
         Task 10 — record and publish return YouTube video
Month 2: Phase 4 — Tasks 11-13 (monetization, grants, course)
```
