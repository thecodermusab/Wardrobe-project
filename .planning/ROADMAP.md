# Roadmap: Smart Wardrobe Hub

## Overview

Building a unified personal web application from scratch that combines wardrobe management with professional photo cataloging, AI-powered outfit suggestions, shopping list tracking, and subscription/bills management. The journey starts with foundational infrastructure (Next.js + PostgreSQL + Prisma), builds the core visual catalog with Python-based background removal, expands to shopping and bills tracking, integrates open-source AI for outfit recommendations, and concludes with production-ready deployment configuration.

## Domain Expertise

None

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Project Foundation** - Initialize Next.js 14 + TypeScript + Tailwind + PostgreSQL + Prisma
- [x] **Phase 2: Database Schema** - Design and implement complete data models for all features
- [ ] **Phase 3: UI Framework** - Set up shadcn/ui components, theme system, and navigation (PLANNED)
- [ ] **Phase 4: Image Upload System** - File upload infrastructure and storage management
- [ ] **Phase 5: Python Background Removal Service** - FastAPI + CarveKit microservice for image processing
- [ ] **Phase 6: Background Removal Integration** - Connect Next.js to Python service with error handling
- [ ] **Phase 7: Wardrobe Management** - Complete wardrobe CRUD with filtering, search, and wear tracking
- [ ] **Phase 8: Shopping List Feature** - Shopping list management with categories and purchase tracking
- [ ] **Phase 9: Bills Tracker Feature** - Subscription/bills tracking with billing cycles and cost calculations
- [ ] **Phase 10: AI Outfit Suggestions** - Open-source AI integration for outfit recommendations
- [ ] **Phase 11: Production Polish** - Docker setup, optimization, and deployment preparation

## Phase Details

### Phase 1: Project Foundation
**Goal**: Complete Next.js 14 App Router project with TypeScript, Tailwind CSS, PostgreSQL database, and Prisma ORM configured and running locally
**Depends on**: Nothing (first phase)
**Research**: Unlikely (standard Next.js + Prisma setup with established patterns)
**Plans**: 5 plans

Plans:
- [ ] 01-01: Initialize Next.js 14 project with TypeScript and App Router
- [ ] 01-02: Configure Tailwind CSS with custom theme for modern, friendly UI
- [ ] 01-03: Set up PostgreSQL database locally
- [ ] 01-04: Initialize Prisma ORM and configure database connection
- [ ] 01-05: Create development scripts and environment configuration

### Phase 2: Database Schema
**Goal**: Complete Prisma schema with all models (User, WardrobeItem, Outfit, ShoppingListItem, Subscription, AIRecommendation) and migrations applied
**Depends on**: Phase 1
**Research**: Unlikely (schema is well-defined in specification)
**Plans**: 4 plans

Plans:
- [x] 02-01: Define core models (User, WardrobeItem with enums)
- [x] 02-02: Define outfit and shopping models (Outfit, ShoppingListItem)
- [x] 02-03: Define financial models (Subscription with billing cycles)
- [x] 02-04: Create migrations, seed data, and generate Prisma Client types

### Phase 3: UI Framework
**Goal**: Complete UI foundation with shadcn/ui components, light/dark theme toggle, mobile-responsive navigation, and layout system
**Depends on**: Phase 1
**Research**: Unlikely (shadcn/ui is well-documented with standard setup)
**Plans**: 6 plans

Plans:
- [ ] 03-01: Install and configure shadcn/ui component library
- [ ] 03-02: Implement theme provider with light/dark mode toggle
- [ ] 03-03: Create root layout with header and theme toggle
- [ ] 03-04: Build desktop sidebar navigation
- [ ] 03-05: Build mobile bottom navigation
- [ ] 03-06: Create dashboard home page with stats cards

### Phase 4: Image Upload System
**Goal**: Working file upload system with image validation, storage, and retrieval for wardrobe items
**Depends on**: Phase 2
**Research**: Likely (file handling patterns and optimization strategies)
**Research topics**: Next.js 14 file upload best practices with App Router, image optimization strategies, local filesystem storage patterns, multipart form data handling
**Plans**: 4 plans

Plans:
- [ ] 04-01: Create file upload API route with validation
- [ ] 04-02: Implement local filesystem storage with organized directory structure
- [ ] 04-03: Build image upload form component with preview
- [ ] 04-04: Add image optimization and format handling

### Phase 5: Python Background Removal Service
**Goal**: Working Python FastAPI microservice with CarveKit that accepts images and returns background-removed versions
**Depends on**: Nothing (independent service)
**Research**: Likely (CarveKit library integration and optimization)
**Research topics**: CarveKit installation and configuration, FastAPI best practices, image processing optimization, CORS setup for Next.js, Docker containerization for Python service
**Plans**: 5 plans

Plans:
- [ ] 05-01: Initialize FastAPI project with project structure
- [ ] 05-02: Install and configure CarveKit library
- [ ] 05-03: Create background removal endpoint with image processing
- [ ] 05-04: Add batch processing endpoint and error handling
- [ ] 05-05: Create Dockerfile and test service independently

### Phase 6: Background Removal Integration
**Goal**: Next.js can send images to Python service, receive processed results, and handle the complete upload + processing workflow
**Depends on**: Phase 4, Phase 5
**Research**: Likely (cross-service communication patterns)
**Research topics**: Next.js API route as proxy to external service, timeout and retry strategies, before/after image comparison UI, error handling for external service failures
**Plans**: 4 plans

Plans:
- [ ] 06-01: Create Next.js API route to proxy background removal requests
- [ ] 06-02: Implement file forwarding and response handling with retries
- [ ] 06-03: Update upload form with background removal option and progress
- [ ] 06-04: Build before/after comparison UI for processed images

### Phase 7: Wardrobe Management
**Goal**: Complete wardrobe feature with upload, browse (grid/list), filter by category/season/color, search, item details, edit/delete, favorite toggle, and wear count tracking
**Depends on**: Phase 6
**Research**: Unlikely (CRUD operations following patterns established in earlier phases)
**Plans**: 8 plans

Plans:
- [ ] 07-01: Create wardrobe item upload flow with all metadata fields
- [ ] 07-02: Build wardrobe gallery page with responsive grid layout
- [ ] 07-03: Implement category, season, and color filters
- [ ] 07-04: Add search functionality by name and tags
- [ ] 07-05: Create item detail page with all metadata display
- [ ] 07-06: Implement edit mode and update functionality
- [ ] 07-07: Add favorite toggle and wear count increment
- [ ] 07-08: Build delete confirmation and soft delete handling

### Phase 8: Shopping List Feature
**Goal**: Complete shopping list with add/edit items, category organization, purchase status toggle, estimated price tracking, and total cost calculation
**Depends on**: Phase 3
**Research**: Unlikely (similar CRUD patterns to wardrobe with simpler data model)
**Plans**: 4 plans

Plans:
- [ ] 08-01: Create shopping list API routes (CRUD operations)
- [ ] 08-02: Build add shopping item form with priority levels
- [ ] 08-03: Create shopping list view with filters (all/pending/purchased)
- [ ] 08-04: Implement purchase toggle and total cost calculator

### Phase 9: Bills Tracker Feature
**Goal**: Complete subscription/bills tracker with add/edit subscriptions, billing cycle management, next payment date calculations, monthly/yearly cost totals, and visual calendar
**Depends on**: Phase 3
**Research**: Unlikely (date calculations using date-fns library with standard patterns)
**Plans**: 6 plans

Plans:
- [ ] 09-01: Create subscriptions API routes (CRUD operations)
- [ ] 09-02: Build add subscription form with billing cycle selector
- [ ] 09-03: Implement next billing date calculations with date-fns
- [ ] 09-04: Create bills dashboard with upcoming payments list
- [ ] 09-05: Build monthly/yearly cost calculator and breakdown by category
- [ ] 09-06: Create visual billing calendar component

### Phase 10: AI Outfit Suggestions
**Goal**: Working AI outfit suggestion system using open-source models that generates outfit combinations from wardrobe items, considers weather data, and allows saving favorite outfits
**Depends on**: Phase 7
**Research**: Likely (open-source AI model integration and prompt engineering)
**Research topics**: Open-source LLM alternatives (Ollama, LocalAI, Hugging Face), running local AI models, prompt engineering for outfit suggestions, weather API integration (OpenWeatherMap), structured output from AI models
**Plans**: 6 plans

Plans:
- [ ] 10-01: Research and select open-source AI solution (Ollama/LocalAI)
- [ ] 10-02: Set up local AI model and test basic prompts
- [ ] 10-03: Integrate weather API for location-based suggestions
- [ ] 10-04: Create AI service wrapper with outfit suggestion prompts
- [ ] 10-05: Build outfit suggestion API route with caching
- [ ] 10-06: Create outfit suggestions UI with save functionality

### Phase 11: Production Polish
**Goal**: Production-ready deployment with Docker Compose for all services, environment configuration, database migrations, performance optimization, and deployment documentation
**Depends on**: Phase 10
**Research**: Likely (multi-container deployment patterns)
**Research topics**: Docker Compose for Next.js + Python + PostgreSQL, production environment variables, PostgreSQL connection pooling, image optimization for production, health checks and restart policies
**Plans**: 5 plans

Plans:
- [ ] 11-01: Create Dockerfile for Next.js production build
- [ ] 11-02: Create docker-compose.yml for full stack (Next.js + Python + PostgreSQL)
- [ ] 11-03: Configure environment variables and secrets management
- [ ] 11-04: Implement production optimizations (image compression, caching)
- [ ] 11-05: Write deployment documentation and startup scripts

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Project Foundation | 5/5 | ✓ Complete | 2026-02-07 |
| 2. Database Schema | 4/4 | ✓ Complete | 2026-02-07 |
| 3. UI Framework | 0/6 | Planned | - |
| 4. Image Upload System | 0/4 | Not started | - |
| 5. Python Background Removal Service | 0/5 | Not started | - |
| 6. Background Removal Integration | 0/4 | Not started | - |
| 7. Wardrobe Management | 0/8 | Not started | - |
| 8. Shopping List Feature | 0/4 | Not started | - |
| 9. Bills Tracker Feature | 0/6 | Not started | - |
| 10. AI Outfit Suggestions | 0/6 | Not started | - |
| 11. Production Polish | 0/5 | Not started | - |

**Total**: 9/57 plans complete (16%)
