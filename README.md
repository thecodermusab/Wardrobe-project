# Smart Wardrobe Hub

A unified personal web application for wardrobe management, AI outfit suggestions, shopping lists, and bills tracking.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Database**: PostgreSQL + Prisma ORM
- **Background Removal**: Python FastAPI + CarveKit (Phase 5)
- **AI**: Open-source LLM integration (Phase 10)

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+
- macOS/Linux (for development)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   # Update DATABASE_URL with your username if needed
   ```

3. Initialize database:
   ```bash
   # PostgreSQL should be running locally
   # Database 'wardrobe_hub' should exist
   npm run db:generate
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Development Commands

- `npm run dev` - Start Next.js dev server
- `npm run build` - Build for production
- `npm run db:studio` - Open Prisma Studio (database browser)
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and apply migrations
- `npm run type-check` - Check TypeScript types

## Project Structure

```
src/
  app/          # Next.js App Router pages
  components/   # React components (Phase 3+)
  lib/          # Utility functions and configs
prisma/
  schema.prisma # Database schema (Phase 2)
```

## Current Status

Phase 1 complete: Project foundation with Next.js, TypeScript, Tailwind, PostgreSQL, and Prisma.

## License

Personal project - all rights reserved.
