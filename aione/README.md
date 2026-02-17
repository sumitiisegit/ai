# AI Hub – One-Stop AI Platform

AI Hub is a web platform that helps different types of users discover, learn, and use AI in their daily life and work. It acts like an "Amazon/Lazada for AI" with a strong focus on clarity, simplicity, and practical value, not on building every AI tool ourselves.

The platform targets:
- Everyday users who have heard of AI but are confused about tools.
- Busy enterprise developers (Java, .NET, etc.) who want practical AI use-cases.
- Parents and kids who want AI-powered educational games.
- Practicing AI professionals who want to stay updated.
- Business / team leaders who need simple AI onboarding.
- Users interested in AI-assisted stock analysis (analysis only, no recommendations).

---

## 1. Core concept

AI Hub is a **personalized AI home page** with:

- A short onboarding quiz to understand the user.
- A clean, simple dashboard with common sections for everyone.
- Personalized sections based on the user’s role and interests.
- Clear top-level navigation with well-defined sections.

The platform:
- Aggregates and links out to existing courses, tools, and content.
- Provides simple "try it yourself" AI experiences.
- Avoids medical content and financial recommendations.

---

## 2. Tech stack

**Frontend**
- React (TypeScript)
- React Router
- Tailwind CSS (or similar utility-first CSS)
- Lightweight state management (Context + hooks, or Zustand)

**Backend**
- Java + Spring Boot 3.x
- Spring Web (REST APIs)
- Spring Data JPA
- Spring Security
- Spring AI (for AI API integration)

**Database**
- PostgreSQL (primary)
- Optional: Redis for caching

**Infrastructure (initial suggestion)**
- Frontend: Vercel / Netlify
- Backend: AWS EC2 / Cloud Run / Render
- Database: Managed PostgreSQL (RDS / Cloud SQL / Supabase)

---

## 3. Project structure

Suggested high-level structure:

```bash
ai-hub/
├── docs/
│   ├── PRODUCT.md
│   ├── SITEMAP.md          # (optional, can be derived from PRODUCT.md)
│   ├── DASHBOARD_LAYOUT.md # (optional, can be derived from PRODUCT.md)
│   └── USER_STORIES.md     # (optional, for detailed stories)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── LearnAI.tsx
│   │   │   ├── PlayExplore.tsx
│   │   │   ├── ToolsAgents.tsx
│   │   │   ├── NewsResearch.tsx
│   │   │   └── Profile.tsx
│   │   ├── hooks/
│   │   └── services/       # API clients
│   └── public/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/aihub/
│   │   │   │   ├── controller/
│   │   │   │   ├── service/
│   │   │   │   ├── repository/
│   │   │   │   ├── model/
│   │   │   │   └── config/
│   │   └── resources/
│   │       └── application.yml
│   └── pom.xml
├── database/
│   └── schema.sql
└── README.md





4. High-level features
User registration and login

Basic auth (email/password).

Profile page with preferences and ability to retake quiz.

Onboarding quiz

Short, friendly quiz.

5–6 questions total in the system.

At runtime, only 2–4 questions shown, with simple branching based on answers.

Questions stored in DB; logic in code / config.

Personalized dashboard

Common sections visible to all.

Personalized sections based on user segment and interests.

Top-level sections (pages)

Home (Dashboard)

Learn AI

Play & Explore

Tools & Agents

News & Research

My Profile

Content aggregation

Link out to external courses, tools, news, research.

No need to build full SaaS tools initially.

## 5. How to run (local prototype)

**Backend (Spring Boot 3, H2 in-memory)**

```bash
cd backend
./mvnw spring-boot:run
```

- API base: `http://localhost:8080`
- H2 console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:aihub`)
- Seed data: one demo user (id=1, email `demo@aihub.example`) and 4 quiz questions are created on startup.

**Frontend (React + Vite)**

```bash
cd frontend
npm install
npm run dev
```

- App: `http://localhost:5173`
- API proxy: requests to `/api/*` are forwarded to the backend (e.g. `/api/quiz/questions` → `http://localhost:8080/quiz/questions`).

**Quick API check (prototype user id = 1)**

- `GET /quiz/questions?userId=1` – list quiz questions
- `POST /quiz/submit` – body: `{ "userId": 1, "answers": [ { "questionId": 1, "answerValue": "Developer (Java, .NET, etc.)" }, ... ] }`
- `GET /profile/1` – get user profile
- `GET /profile/1/saved` – get saved items

6. Notes for AI-assisted development (Cursor)
Use docs/PRODUCT.md as the main source of truth for features and flows.

Keep naming consistent between product concepts and code:

e.g., User, QuizQuestion, QuizAnswer, PersonalizedSection, SavedItem.

Ask the AI to generate:

React components for pages and shared UI.

Spring Boot controllers and services for quiz, user profiles, and content feeds.

DTOs and TypeScript interfaces that mirror the domain model.