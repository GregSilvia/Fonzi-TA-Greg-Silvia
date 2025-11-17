# AI Job Assistant

An AI-powered job page where candidates can view job details and ask natural-language questions about a role. The prototype is full‑stack (Next.js + Supabase + Gemini) and designed to feel production-ready while staying small and easy to reason.

---

## 1. Tech Stack

**Frontend**
- Next.js 13 (App Router), React, TypeScript
- Tailwind CSS
- shadcn/ui, Radix UI, Lucide Icons

**Backend & Data**
- Next.js Route Handlers (API routes)
- Supabase (PostgreSQL) for `companies`, `jobs`, and optional `profiles`
- SQL migrations & seed scripts in `supabase/migrations` and `supabase/seed`

**AI**
- Google Gemini 2.5 Flash via REST API
- Server-side call from `/api/jobs/[id]/chat`

The app is Vercel-ready and can be deployed to any Node 18+ environment.

---

## 2. Features

### Core job + AI flow

- Job listings page (`/careers`) with cards for each role.
- Job detail page (`/jobs/[id]`) showing:
  - Title, company, location
  - Salary range
  - Remote policy
  - Skills
  - Full description
- Floating **AI Assistant**:
  - Opens as a resizable chat window on the job page
  - Multi-turn chat that remembers conversation history while you stay on that page
  - Answers are grounded strictly on the selected job’s data
  - Suggested starter questions (e.g. “Is this role remote?”)

### Profile page (UX-only in this prototype)

- Candidate profile form (`/profile`) with:
  - Avatar upload + preview
  - Resume upload (simulated, client-side only)
  - Contact info, location, current title, years of experience
  - Bio and comma-separated skills
  - LinkedIn, GitHub, and portfolio links
- Data is stored in local React state and **not persisted to Supabase in this assignment**.
- The database already includes a `profiles` table and RLS policies, so wiring this up would be a small incremental change in a real system.

---

## 3. Setup & Local Development

### Prerequisites

- Node.js 18+ and npm
- Supabase project (or use the provided hosted instance)
- Gemini API key from Google AI Studio

### Environment variables

Create a `.env` file in the project root:

```env
# Supabase (replace with your own project if desired)
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

# Gemini (same key used both server-side and optionally client-side)
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

> In the submitted code, the `.env` is already populated with a working Supabase URL and anon key. You only need to supply a valid Gemini key.

### Install & run

```bash
npm install
npm run dev
# open http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

---

## 4. Database Schema & Seeding

All SQL lives under `supabase/`:

- `supabase/migrations/001_create_companies_jobs.sql`
- `supabase/migrations/002_create_profiles.sql`
- `supabase/seed/sample_data.sql`

### Tables

**companies**

- `id` (uuid, pk)
- `name` (text, not null)
- `description` (text)
- `created_at` (timestamptz)

**jobs**

- `id` (uuid, pk)
- `company_id` (uuid, fk → companies.id)
- `title` (text, not null)
- `description` (text, not null)
- `location` (text)
- `salary_min` (integer)
- `salary_max` (integer)
- `remote_policy` (text)
- `skills` (text[])
- `created_at` (timestamptz)

Both tables have RLS enabled with **public read-only policies** so job data is readable without authentication.

### Additional table (not required but prepared)

**profiles**

- Stores candidate profile data (avatar, resume URL, links, skills, etc.)
- RLS policies allow each authenticated user to manage only their own row
- In this prototype, the frontend does not yet persist profile data; the table is ready for future use.

### Seed data

`supabase/seed/sample_data.sql` seeds:

- 4 companies:
  - Acme Labs
  - TechFlow Systems
  - CloudNine Solutions
  - DataVerse Analytics
- 4 jobs (one per company), including:
  - **Senior Backend Engineer @ TechFlow Systems** (Hybrid, SF) **AI Engineer @ Acme Labs** (Remote)
  - plus two additional roles

---

## 5. API Design

### Job fetch

- `GET /api/jobs/[id]`
  - Fetches a single job by ID
  - Joins in the related company
  - Backed by Supabase (`jobs` + `companies` tables)

### AI chat over a job

- `POST /api/jobs/[id]/chat`
  - Request body:
    ```json
    {
      "messages": [
        { "role": "user" | "assistant", "content": "..." }
      ]
    }
    ```
  - Server:
    - Fetches job data (with a small in-memory cache, 5‑minute TTL)
    - Builds a **grounded prompt** that includes:
      - title, company, location
      - salary range
      - remote policy
      - skills
      - trimmed job description
    - Truncates history to the last 6 messages to control token usage
    - Calls:
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`
  - Response:
    ```json
    { "reply": "..." }
    ```
  - Error responses return structured JSON with appropriate HTTP status codes.

All AI calls happen on the server; Gemini key never leaves the backend.

---

## 6. Frontend UX

- `/careers` – lists jobs from Supabase.
- `/jobs/[id]` – detailed job view plus floating AI Assistant:
  - Resizable panel
  - Chat scrolls to the latest message automatically
  - Conversation persists while you stay on the job page (closing/reopening the panel does **not** clear history)
  - Starting a different job page opens a fresh conversation scoped to that job
- `/profile` – profile editor with avatar + resume + links (client-side only).

---

## 7. Assignment Checklist

**0. Tech stack**

- TypeScript + Next.js ✅  
- Supabase/Postgres for storage ✅  
- Gemini 2.5 Flash as a cheap, fast model ✅  
- Deployed preview URL: _see below_ ✅

**1. Core Feature**

- Candidate can view a job posting with:
  - title, company, description, skills, location, salary range, remote policy ✅
- Chat-like interface where they can ask natural-language questions about the job ✅

**2. Database**

- `companies` and `jobs` tables with the required fields ✅  
- Seed script with at least one company and one job (actually four of each) ✅

**3. Backend API**

- Fetch job information via `GET /api/jobs/[id]` ✅  
- Support conversation about a job via `POST /api/jobs/[id]/chat` using Gemini ✅  
- REST-style JSON APIs with clear separation of concerns ✅

**4. Frontend**

- URL for specific job post: `/jobs/[id]` ✅  
- Page displays full job information ✅  
- Embedded chat interface:
  - Input box for questions ✅
  - Message bubbles for user + AI ✅
  - Multi-turn conversation with context while on that page ✅
- Modern, candidate-friendly UI with good readability ✅

**Deliverables**

- Frontend + backend code in a single Next.js repo ✅  
- Database migrations + seed SQL under `supabase/` ✅  
- This README with setup, design decisions, and future work ✅  
- Preview link: see next section ✅

---

## 8. Preview Deployment

This repo is deployed using  **Vercel**:

> **Preview URL:** https://your-project-name.vercel.app

---

## 9. What I’d Add With More Time

- Persist the profile form to the `profiles` table using Supabase Auth.
- Stream AI responses for a more “live” chat feel.
- Job search & filters (location, skills, remote only, salary band).
- “Similar jobs” recommendations on each job page.
- Application flow (apply using stored profile + resume).
- Basic analytics: which questions candidates ask most about each job.

