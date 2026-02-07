Perfect! I understand everything now. Let me create a **COMPLETE, DETAILED AI PROMPTING GUIDE** for you to use with Claude AI and Google's Gemini (Antigravity). This will be your **master blueprint** to build this entire project.

---

# 🚀 **COMPLETE AI-ASSISTED PROJECT BUILD GUIDE**

## 📋 **Project Overview**

**Project Name:** Smart Wardrobe Hub  
**Goal:** A unified web application combining wardrobe management, AI outfit suggestions, background removal, shopping lists, and bill tracking.

**Tech Stack:**

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL + Prisma ORM
- **AI/Image Processing:** Python microservice (FastAPI + CarveKit)
- **Deployment:** Google Cloud VM or Hostinger

---

## 🎯 **PHASE 1: PROJECT INITIALIZATION (Day 1)**

### **Prompt for Claude AI - Project Setup**

```
I want to create a full-stack web application called "Smart Wardrobe Hub" with the following specifications:

TECH STACK:
- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- Backend: Next.js API Routes
- Database: PostgreSQL with Prisma ORM
- Image Processing: Python FastAPI microservice with CarveKit for background removal
- File Storage: Local filesystem for now
- Deployment: Docker containers on Google Cloud VM

PROJECT STRUCTURE:
Please create a complete folder structure with:
1. Root directory with monorepo setup
2. Frontend Next.js app in /apps/web
3. Python microservice in /services/bg-removal
4. Shared types in /packages/types
5. Database schema in /packages/database
6. Docker configuration files
7. Environment variable templates

REQUIREMENTS:
- Modern, friendly UI with light/dark mode toggle
- Mobile-responsive design
- Single user for now (no authentication yet)
- RESTful API design
- TypeScript strict mode
- ESLint and Prettier configured

Please provide:
1. Complete folder structure as a tree
2. package.json files for all Node.js projects
3. pyproject.toml or requirements.txt for Python service
4. .gitignore file
5. README.md with setup instructions
6. docker-compose.yml for local development
```

---

## 🗄️ **PHASE 2: DATABASE SCHEMA DESIGN (Day 1-2)**

### **Prompt for Claude AI - Prisma Schema**

```
Create a complete Prisma schema for my Smart Wardrobe Hub application with the following models:

MODELS NEEDED:

1. User (for future multi-user support):
- id, email, name, avatar, createdAt, updatedAt

2. WardrobeItem:
- id, userId, name, category (enum: tops, bottoms, shoes, accessories, outerwear)
- color, brand, size, season (enum: spring, summer, fall, winter, all)
- purchaseDate, price, currency
- imageUrl, processedImageUrl (after background removal)
- tags (string array)
- isFavorite, wearCount
- createdAt, updatedAt

3. Outfit:
- id, userId, name, description
- season, occasion (enum: casual, formal, sport, party, work)
- items (many-to-many with WardrobeItem)
- imageUrl
- createdAt, updatedAt

4. ShoppingListItem:
- id, userId, name, category, priority (enum: low, medium, high)
- estimatedPrice, currency, url
- imageUrl, isPurchased, purchasedDate
- notes
- createdAt, updatedAt

5. Subscription:
- id, userId, name, category
- amount, currency, billingCycle (enum: weekly, monthly, yearly)
- nextBillingDate, startDate, endDate
- isActive, logoUrl, websiteUrl
- notes, reminderDays
- createdAt, updatedAt

6. AIRecommendation:
- id, userId, type (enum: outfit, shopping, weather)
- content (JSON), outfitId (optional)
- weather (JSON for weather-based suggestions)
- createdAt

Please provide:
1. Complete schema.prisma file
2. Migration commands
3. Seed data script for testing
4. TypeScript types generated from Prisma
```

---

## 🎨 **PHASE 3: FRONTEND FOUNDATION (Day 2-3)**

### **Prompt for Claude AI - Next.js Setup**

```
Set up a complete Next.js 14 App Router application with the following:

CONFIGURATION:
- TypeScript with strict mode
- Tailwind CSS with custom theme (modern, friendly colors)
- shadcn/ui components library
- React Icons or Lucide icons
- Light/dark mode toggle using next-themes
- Mobile-first responsive design

PROJECT STRUCTURE:
/app
  /layout.tsx (root layout with theme provider)
  /page.tsx (dashboard/home page)
  /wardrobe
    /page.tsx (wardrobe gallery view)
    /[id]/page.tsx (single item detail)
    /upload/page.tsx (upload new item)
  /shopping
    /page.tsx (shopping list)
  /bills
    /page.tsx (subscriptions/bills tracker)
  /api
    /wardrobe/route.ts
    /shopping/route.ts
    /bills/route.ts
    /bg-remove/route.ts

/components
  /ui (shadcn components)
  /layout
    /Header.tsx (navigation with theme toggle)
    /Sidebar.tsx (desktop navigation)
    /MobileNav.tsx (mobile bottom navigation)
  /wardrobe
    /ItemCard.tsx (display wardrobe item)
    /ItemGrid.tsx (grid of items)
    /CategoryFilter.tsx
    /UploadForm.tsx
  /shopping
    /ListItem.tsx
    /AddItemForm.tsx
  /bills
    /SubscriptionCard.tsx
    /AddSubscriptionForm.tsx

Please provide:
1. Complete file structure
2. tailwind.config.ts with custom theme
3. Layout component with header and navigation
4. Home dashboard with stats cards
5. Theme toggle component
6. Mobile-responsive navigation
```

---

## 🖼️ **PHASE 4: WARDROBE MANAGEMENT (Day 3-5)**

### **Prompt for Claude AI - Wardrobe Features**

```
Create a complete wardrobe management system with the following features:

FEATURES:
1. Upload wardrobe items (images + metadata)
2. Categorize by type, color, season
3. Grid/list view toggle
4. Filter and search functionality
5. Item detail page with edit/delete
6. Favorite items
7. Track wear count
8. Optional background removal integration

COMPONENTS TO BUILD:

1. WardrobeGallery (main page):
- Display items in responsive grid
- Filter by category, season, color
- Search by name/tags
- Sort by date, name, wear count
- Stats: total items, most worn, favorites

2. UploadForm:
- Multi-image upload with preview
- Form fields: name, category, color, brand, size, season, price, tags
- Optional background removal checkbox
- Progress indicator during upload
- Success/error notifications

3. ItemCard:
- Image with fallback
- Item name and category
- Favorite toggle
- Wear count badge
- Quick actions: view, edit, delete

4. ItemDetail:
- Full-size image gallery
- All metadata display
- Edit mode toggle
- Delete confirmation modal
- Wear count tracker (increment button)
- Similar items suggestions

API ROUTES:
- POST /api/wardrobe - Create new item
- GET /api/wardrobe - Get all items with filters
- GET /api/wardrobe/[id] - Get single item
- PATCH /api/wardrobe/[id] - Update item
- DELETE /api/wardrobe/[id] - Delete item
- POST /api/wardrobe/[id]/wear - Increment wear count

Please provide complete code with:
- TypeScript types
- Form validation with zod
- Error handling
- Loading states
- Optimistic updates
- Image optimization
```

---

## 🐍 **PHASE 5: PYTHON BACKGROUND REMOVAL SERVICE (Day 4-5)**

### **Prompt for Claude AI - Python Service**

```
Create a Python FastAPI microservice for background removal using CarveKit with the following:

REQUIREMENTS:
- FastAPI framework
- CarveKit for background removal
- CORS enabled for Next.js frontend
- File upload endpoint
- Health check endpoint
- Docker support

SERVICE STRUCTURE:
/services/bg-removal
  /app
    /main.py (FastAPI app)
    /routers
      /removebg.py (background removal endpoint)
    /services
      /carvekit_service.py (CarveKit wrapper)
    /models
      /schemas.py (Pydantic models)
  /Dockerfile
  /requirements.txt
  /.dockerignore

ENDPOINTS:
1. POST /api/remove-bg
   - Accept image file
   - Process with CarveKit
   - Return processed image
   - Support multiple formats (JPEG, PNG, WebP)

2. GET /health
   - Check service status

3. POST /api/batch-remove-bg
   - Accept multiple images
   - Process in batch
   - Return array of processed images

FEATURES:
- Input validation
- Error handling
- File size limits
- Image format validation
- Request timeout handling
- Logging

Please provide:
1. Complete Python code
2. requirements.txt with versions
3. Dockerfile for deployment
4. API documentation
5. Example usage from Next.js
```

---

## 🔗 **PHASE 6: INTEGRATION (Day 6-7)**

### **Prompt for Claude AI - Backend Integration**

```
Integrate the Python background removal service with the Next.js application:

TASKS:
1. Create Next.js API route that proxies to Python service
2. Handle file uploads from frontend
3. Call Python service for background removal
4. Save both original and processed images
5. Update database with image URLs
6. Handle errors and timeouts

API ROUTE: /app/api/bg-remove/route.ts
- Accept FormData with image file
- Validate file type and size
- Forward to Python service
- Save processed image to filesystem
- Return image URLs
- Error handling with retry logic

FRONTEND INTEGRATION:
- Add background removal option to upload form
- Show processing progress
- Display before/after comparison
- Allow user to choose which version to keep

Please provide:
- Complete API route code
- Frontend upload component with BG removal
- File handling utilities
- Image optimization
- Error handling
```

---

## 🛒 **PHASE 7: SHOPPING LIST (Day 7-8)**

### **Prompt for Claude AI - Shopping List Feature**

```
Create a simple shopping list feature with:

FEATURES:
- Add items with name, category, estimated price
- Mark items as purchased
- Filter: all, pending, purchased
- Delete items
- Drag-and-drop reordering (optional)

COMPONENTS:
1. ShoppingList page
2. AddItemForm
3. ListItem component with checkbox
4. Category badges
5. Total estimated cost calculator

API ROUTES:
- POST /api/shopping - Add item
- GET /api/shopping - Get all items
- PATCH /api/shopping/[id] - Update item (toggle purchased)
- DELETE /api/shopping/[id] - Delete item

Please provide complete code with TypeScript types.
```

---

## 💰 **PHASE 8: BILLS TRACKER (Day 8-9)**

### **Prompt for Claude AI - Subscription Tracker**

```
Create a subscription/bills tracker with:

FEATURES:
- Add subscriptions with amount, billing cycle, next billing date
- Visual calendar view of upcoming bills
- Monthly cost calculator
- Category grouping
- Mark as paid
- Reminder notifications (future feature)

COMPONENTS:
1. BillsDashboard
   - Monthly spending chart
   - Upcoming bills list
   - Total monthly/yearly cost
   - Category breakdown

2. AddSubscriptionForm
   - Name, category, amount, currency
   - Billing cycle selector
   - Next billing date picker
   - Logo URL (optional)

3. SubscriptionCard
   - Display subscription info
   - Days until next payment
   - Quick actions: edit, delete, mark paid

4. BillingCalendar
   - Calendar view of all bills
   - Highlight payment dates

API ROUTES:
- POST /api/subscriptions - Create subscription
- GET /api/subscriptions - Get all subscriptions
- PATCH /api/subscriptions/[id] - Update subscription
- DELETE /api/subscriptions/[id] - Delete subscription
- GET /api/subscriptions/stats - Get spending statistics

Please provide complete code with date handling using date-fns.
```

---

## 🤖 **PHASE 9: AI OUTFIT SUGGESTIONS (Day 9-10)**

### **Prompt for Claude AI - AI Integration**

```
Integrate AI outfit suggestions using OpenAI GPT-4 API (or open-source alternative):

FEATURES:
1. Generate outfit combinations from wardrobe items
2. Weather-based outfit suggestions (use weather API)
3. Shopping recommendations based on wardrobe gaps

AI SERVICE:
- Create service to call OpenAI API
- Provide wardrobe context (items, categories, colors)
- Get weather data from external API
- Generate structured recommendations

IMPLEMENTATION:
1. /lib/ai/outfit-generator.ts
   - Function to generate outfit combos
   - Input: user's wardrobe items, weather, occasion
   - Output: Suggested outfits with item IDs

2. /app/api/ai/suggest-outfit/route.ts
   - API endpoint for AI suggestions
   - Cache recommendations

3. OutfitSuggestions component
   - Display AI-generated outfits
   - Show item combinations visually
   - Save favorite outfits
   - Share functionality (future)

Please provide:
- AI integration code
- Prompt engineering for good suggestions
- Frontend UI for suggestions
- Error handling
```

---

## 🐳 **PHASE 10: DEPLOYMENT (Day 10-11)**

### **Prompt for Claude AI - Docker & Deployment**

```
Create deployment configuration for Google Cloud VM:

DOCKER SETUP:
1. Dockerfile for Next.js app
2. Dockerfile for Python service (already created)
3. docker-compose.yml for full stack:
   - PostgreSQL container
   - Next.js app
   - Python BG removal service
   - Nginx reverse proxy (optional)

4. Environment variables setup:
   - Database connection
   - Service URLs
   - API keys
   - Upload directories

DEPLOYMENT STEPS:
1. Build Docker images
2. Set up PostgreSQL
3. Run migrations
4. Start services
5. Configure nginx (if needed)
6. Set up SSL with Let's Encrypt

PRODUCTION OPTIMIZATIONS:
- Image optimization
- Static file serving
- Database connection pooling
- Logging setup
- Health checks
- Auto-restart policies

Please provide:
1. Complete docker-compose.yml
2. Production Dockerfile for Next.js
3. nginx.conf (if using nginx)
4. Deployment script
5. Environment variables template
6. Setup guide for Google Cloud VM
```

---

## 📚 **BONUS: DOCUMENTATION PROMPTS**

### **Prompt for Claude AI - Documentation**

```
Create comprehensive documentation:

1. README.md:
   - Project overview
   - Tech stack
   - Features list
   - Prerequisites
   - Installation steps
   - Development commands
   - Environment variables
   - Deployment guide

2. API Documentation:
   - All endpoints
   - Request/response examples
   - Error codes
   - Rate limiting (future)

3. Component Documentation:
   - Storybook setup (optional)
   - Component props
   - Usage examples

4. Database Schema Documentation:
   - Entity relationships
   - Field descriptions
   - Migrations guide

Please provide complete documentation with examples.
```

---

## 🎯 **HOW TO USE THIS GUIDE WITH AI**

### **Strategy for 1 Hour Daily Work:**

**Week 1 (Days 1-7):**

- Day 1: Project setup + Database schema
- Day 2-3: Frontend foundation
- Day 4-5: Wardrobe management + Python service
- Day 6-7: Integration

**Week 2 (Days 8-14):**

- Day 8: Shopping list
- Day 9: Bills tracker
- Day 10: AI suggestions
- Day 11: Deployment
- Day 12-14: Testing, fixes, polish

---

## 💡 **TIPS FOR WORKING WITH CLAUDE/GEMINI:**

1. **Copy each phase prompt one at a time**
2. **Review the generated code before moving to next phase**
3. **Ask follow-up questions:**
   - "Can you add error handling to this function?"
   - "Make this component more mobile-friendly"
   - "Add loading states to this API call"

4. **Use iterative refinement:**

   ```
   "The upload form works, but can you:
   1. Add drag-and-drop support
   2. Show image preview before upload
   3. Add file size validation"
   ```

5. **Request explanations:**
   ```
   "Explain how the background removal integration works"
   ```

---

## 🚀 **QUICK START COMMAND SEQUENCE**

Once you have all the code, run these commands:

```bash
# 1. Clone/create project
mkdir smart-wardrobe-hub && cd smart-wardrobe-hub

# 2. Initialize projects (AI will give you these commands)
npm create next-app@latest apps/web
cd services/bg-removal && python -m venv venv

# 3. Install dependencies
cd apps/web && npm install
cd ../../services/bg-removal && pip install -r requirements.txt

# 4. Setup database
cd apps/web
npx prisma generate
npx prisma migrate dev

# 5. Start development
docker-compose up
# OR
npm run dev (in apps/web)
python -m uvicorn app.main:app --reload (in services/bg-removal)
```

---

## 🎨 **UI/UX DESIGN PROMPT**

```
Create a modern, friendly UI design system for Smart Wardrobe Hub:

DESIGN TOKENS:
- Primary color: Warm, inviting (e.g., teal, coral, or purple)
- Secondary color: Complementary
- Neutral colors: Modern gray scale
- Font: Inter or Poppins
- Border radius: Rounded (8px-12px)
- Shadows: Subtle, layered

COMPONENTS STYLE:
- Cards: Elevated with soft shadows
- Buttons: Rounded with hover animations
- Forms: Clean with inline validation
- Navigation: Bottom bar on mobile, sidebar on desktop
- Icons: Rounded, consistent size
- Images: Rounded corners, aspect ratio maintained

DARK MODE:
- Dark background: #1a1a1a
- Surface: #2d2d2d
- Text: #ffffff, #a0a0a0
- Inverted colors for dark mode

Please provide:
1. Tailwind config with custom theme
2. Component examples with both themes
3. Color palette visualization
```

---

## ✅ **SUCCESS CHECKLIST**

After completing all phases, you should have:

- [ ] Next.js app running on localhost:3000
- [ ] Python service running on localhost:8000
- [ ] PostgreSQL database with all tables
- [ ] Upload wardrobe items with images
- [ ] Optional background removal working
- [ ] View wardrobe in grid/list
- [ ] Filter and search items
- [ ] Add shopping list items
- [ ] Track subscriptions/bills
- [ ] Light/dark mode toggle
- [ ] Mobile responsive
- [ ] Docker deployment ready

---
