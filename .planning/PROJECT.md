# Smart Wardrobe Hub

## What This Is

A unified personal web application that combines wardrobe management, AI outfit suggestions, shopping list tracking, and subscription/bills management. Think of it as a complete fashion and spending hub where you can catalog your clothes with professional-looking photos (background removed), get smart outfit recommendations, track what you want to buy, and manage fashion-related subscription costs.

## Core Value

**Daily wardrobe usage with professional visual catalog.** If everything else fails, I must be able to upload my clothes, see them beautifully organized with clean background-removed photos, and browse my wardrobe daily. This replaces my current wardrobe organization method entirely.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Upload wardrobe items with images and metadata (name, category, color, brand, size, season, price, tags)
- [ ] Automatic background removal for professional-looking wardrobe photos using CarveKit
- [ ] Browse wardrobe in responsive grid view with filtering (category, season, color) and search
- [ ] Track individual item details (wear count, favorite status, purchase info)
- [ ] AI outfit suggestions based on wardrobe items, weather, and occasion (using open-source AI models)
- [ ] Shopping list with items, estimated prices, categories, and purchase tracking
- [ ] Subscription/bills tracker with amounts, billing cycles, next payment dates, and monthly cost calculations
- [ ] Light/dark mode toggle with modern, friendly UI design
- [ ] Mobile-responsive design (web-based, works on all devices)
- [ ] All data stored locally with PostgreSQL database

### Out of Scope

- **Multi-user support / Authentication** — Single user only for v1; no login system, user accounts, or permissions
- **Social features / Sharing outfits** — Keep it personal; no sharing, social feed, or collaborative features
- **Mobile apps (iOS/Android)** — Web-only for now; native mobile apps deferred to future versions
- **Third-party integrations** — No syncing with shopping sites, wardrobe APIs, or external fashion services
- **Advanced AI features** — No style learning, trend analysis, or personalized fashion recommendations beyond basic outfit combinations
- **E-commerce functionality** — No direct purchasing, affiliate links, or payment processing

## Context

**User's situation:**
- Working 1 hour daily on this project with flexible timeline (no hard deadline)
- Wants to make incremental progress in each session (small wins daily)
- Prefers professional-quality wardrobe photos (background removal is critical)
- All three pillars (wardrobe, shopping, bills) are equally important
- Success metric: Using it daily for wardrobe management

**Technical environment:**
- Greenfield project (starting from scratch)
- Local development environment initially
- Deployment to cloud (Google Cloud VM or similar) deferred until core features working
- No existing infrastructure set up yet

**Design philosophy:**
- Modern, friendly UI with warm colors
- Clean, professional aesthetic for wardrobe catalog
- Simple, focused features (avoid over-engineering)
- Mobile-first responsive design

## Constraints

- **Tech Stack**: Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui for frontend; Python FastAPI + CarveKit for background removal microservice; PostgreSQL + Prisma ORM for database — per detailed specification
- **AI Models**: Open-source alternatives only (no paid OpenAI API) — cost consideration and preference for self-hosted solutions
- **Development Time**: 1 hour daily sessions — requires atomic, completable tasks that show progress
- **Single User**: No authentication or multi-tenancy for v1 — simplifies initial implementation significantly
- **Deployment**: Local development first, cloud deployment later — focus on features before infrastructure

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Background removal is critical, not optional | Professional photos are a key differentiator; user wants daily usage with beautiful catalog | — Pending |
| All three features (wardrobe, shopping, bills) in v1 | User confirmed all three pillars are equally important; comprehensive personal hub vs single-purpose tool | — Pending |
| Open-source AI instead of OpenAI API | Avoid recurring costs; prefer self-hosted solutions; acceptable tradeoff in suggestion quality | — Pending |
| Python microservice for background removal | CarveKit is Python-based; separation of concerns; can scale independently | — Pending |
| Single-user architecture for v1 | Dramatically simplifies data model, auth, and deployment; can add multi-user later if needed | — Pending |
| Next.js App Router + Prisma + PostgreSQL | Modern full-stack setup; type-safe end-to-end; excellent DX; matches specification | — Pending |

---
*Last updated: 2026-02-07 after initialization*
