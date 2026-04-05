# AI Playbook — Russell Jones Content Pipeline

How AI is used (and not used) across content creation, distribution, and consulting. Grounded in the principle: **AI for efficiency, humans for originality and strategy.**

Reference: Ruth's framework at ruthwriter.com — "AI won't replace content teams, but teams who use AI intentionally will outperform those who don't."

---

## The Line

| AI Does This | I Do This |
|---|---|
| Structure scattered notes into outlines | Decide what to write about and why |
| Generate zero-drafts from session transcripts | Write the actual post (voice, POV, lived experience) |
| Convert one post into platform-specific social copy | Review and refine every piece before it publishes |
| Optimize YouTube metadata (titles, tags, descriptions) | Record the video, choose the angle, be present on camera |
| Tighten prose, check consistency, flag voice drift | Define and evolve brand voice, messaging, positioning |
| Research acceleration (grants, trends, competitor scans) | Strategic decisions: what to build, who to serve, pricing |
| Repurpose blog content across 6 platforms | Write the newsletter (personal voice, not repurposed) |

---

## Brand-Level Rules

These apply to every AI interaction in the pipeline.

1. **Voice rules are non-negotiable.** Every AI output gets checked against `~/brand/identity.md` before publishing. No em dashes, no emoji in professional copy, no filler words, no corporate tone.
2. **"Ahnii!" and "Baamaapii" are mine.** AI can place them structurally, but the content between them must sound like me, not like a language model.
3. **Two brands, two voices.** NorthOps content and Web Networks/OIATC content never share prompts. Separate voice context for each.

| Brand | Tone | Audience | AI Boundary |
|---|---|---|---|
| Russell Jones (personal) | Direct, technical, conversational, builds in public | Developers, indie hackers, Indigenous tech community | AI assists writing and distribution. I write the blog. |
| NorthOps | Professional, confident, no-nonsense consulting | Commercial clients, startups, tech companies | AI drafts outreach copy. I write proposals and strategy. |
| Web Networks / OIATC | Community-centered, governance-aware, respectful | Non-profits, First Nations, government, public institutions | AI handles research and formatting only. All messaging is human-written. OIATC content carries extra weight: Indigenous digital sovereignty is not something AI should be framing. |

---

## Pipeline: What Touches AI and Where Human Review Happens

### Monday — Write (2 hours)

| Step | AI Role | Human Role |
|---|---|---|
| Choose topic | None | Russell picks from rotation |
| Session-to-blog (devlogs) | `session-to-blog` skill generates zero-draft from coding session | Russell rewrites for voice, adds context, cuts AI artifacts |
| Write post (non-devlog) | `blog-writing` skill for structure and drafting assist | Russell writes the post. AI is scaffolding, not author. |
| Review | `blog-reviewing` skill flags issues | Russell makes final call on every flag |
| Publish | Automated: `task build && task deploy` | Russell triggers the command |

**Human gate:** Nothing publishes without Russell reading the final version.

### Tuesday — Distribute (30 min)

| Step | AI Role | Human Role |
|---|---|---|
| Generate social copy | `social-media-posts` skill produces all platform variants | Russell reviews every variant |
| Refine LinkedIn | `marketing-linkedin-content-creator` agent | Russell approves before Buffer scheduling |
| Refine X/Bluesky | `marketing-twitter-engager` agent | Russell approves before Buffer scheduling |

**Human gate:** Every social post is read before it enters Buffer.

### Wednesday — Newsletter (30 min)

| Step | AI Role | Human Role |
|---|---|---|
| Draft newsletter | Template from `~/brand/templates/newsletter-issue.md` | Russell writes the newsletter. This is personal voice territory. AI can suggest structure, not content. |
| Schedule | None | Russell schedules in Substack |

**Human gate:** Newsletter is 100% human-written. AI may proofread.

### Thursday/Friday — YouTube (variable)

| Step | AI Role | Human Role |
|---|---|---|
| Script/outline | AI can help structure from notes | Russell writes the script or talks from outline |
| Record | None | Russell on camera. No AI avatars, no voice clones for published content. |
| Metadata | `marketing-video-optimization-specialist` agent generates titles, tags, description | Russell picks from options |
| Thumbnail | AI can generate concepts | Russell approves or creates manually |

**Human gate:** Russell is the face and voice. AI handles the SEO wrapper.

### Weekend — Facebook (10 min)

| Step | AI Role | Human Role |
|---|---|---|
| Draft post | Template at `~/brand/templates/facebook-post.md` | Russell writes community-tone updates. Warm, personal. AI can suggest but doesn't draft. |

---

## Danger Zones (Things AI Must Never Do Here)

Mapped from Ruth's framework to this specific pipeline:

| Danger Zone | Why It Matters Here |
|---|---|
| **Write OIATC messaging or positioning** | Indigenous digital sovereignty requires Indigenous voice. AI framing would be extractive in exactly the way OIATC exists to counter. |
| **Generate NorthOps proposals or pricing** | These require understanding the client's situation, budget, politics. AI can format; Russell decides substance. |
| **Replace customer/community research** | AI cannot detect what Sagamok community members actually need or how a non-profit client feels about a deliverable. |
| **Create "thought leadership" from nothing** | If Russell hasn't lived it, built it, or learned it, AI shouldn't be writing about it as if he did. |
| **Publish without human review** | No automated publishing. Ever. Buffer is the last stop, and Russell queues manually. |

---

## Tool Inventory (Single Source of Truth)

No new AI tools get added without updating this list. This prevents the "accidental patchwork" Ruth warns about.

| Tool | Purpose | Status |
|---|---|---|
| Claude Code (Claudia) | Writing assist, social copy, content skills, distribution orchestration | Active, primary |
| Buffer | Social scheduling: Facebook, X, LinkedIn | Active, manual via Playwright MCP |
| Hugo + GitHub Actions | Blog build and deploy, Dev.to cross-posting | Active, automated |
| `social-media-posts` skill | Generate platform-specific social copy from blog posts | Active |
| `blog-writing` skill | Blog drafting assistance | Active |
| `blog-reviewing` skill | Pre-publish review | Active |
| `session-to-blog` skill | Convert coding sessions to blog zero-drafts | Active |
| `marketing-linkedin-content-creator` agent | Refine LinkedIn copy | Active |
| `marketing-twitter-engager` agent | Refine X/Bluesky threads | Active |
| `marketing-video-optimization-specialist` agent | YouTube metadata optimization | Active |
| north-cloud social-publisher | Go microservice, Redis-driven, X adapter | Built, not wired. **Decision needed: wire or deprecate.** |
| ElevenLabs voice clone | Voice synthesis | Planned. **Restricted to non-published use only (internal demos, prototyping).** |
| HeyGen avatar | AI video avatar | Planned. **Do not use for published content. Russell on camera only.** |

---

## Quarterly Review Checklist

Every 3 months, review this playbook against actual usage:

- [ ] Is any tool on this list unused? Remove or note why it's kept.
- [ ] Has a new tool been adopted informally? Add it here with clear boundaries.
- [ ] Has AI output been published without human review? Fix the process gap.
- [ ] Does the content still sound like Russell? Read the last 4 blog posts aloud. If they sound interchangeable with any other dev blog, something drifted.
- [ ] Are the two brand voices still distinct? Compare last NorthOps piece to last personal post.

---

## One Rule to Remember

> AI scales what you already have. If you have clear messaging, strong voice, and real expertise, AI makes you faster. If you don't, AI makes the mess bigger.

Russell has the messaging (`identity.md`), the voice (20+ years of building, Anishinaabe perspective, builds in public), and the expertise (Waaseyaa, Minoo, OIATC, NorthOps). AI is the accelerant. The fire is his.
