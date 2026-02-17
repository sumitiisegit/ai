
***

## `PRODUCT.md`

```md
# AI Hub – Product Specification

## 1. Product vision

AI Hub is a one-stop AI platform that helps different kinds of users:

- Understand what AI is in simple language.
- Learn AI at the right level for them.
- Discover and use AI tools for real-life tasks.
- Stay updated with AI news and research.
- Explore AI games and interactive experiences.

The platform does **not** aim to build every AI tool itself. Instead, it:

- Curates and organizes external tools, courses, and content.
- Provides an easy, guided way for users to find what matters to them.
- Offers some light "try it yourself" AI experiences via APIs.

Strict exclusions:
- No medical AI content (no diagnosis, treatment, or health advice).
- No financial recommendation engine (only stock-related analysis and summaries).

---

## 2. Target users

We support multiple user types:

1. Everyday non-technical users
   - Have heard of AI but feel confused or overwhelmed.
   - Want simple explanations and easy tools (no coding).

2. Busy enterprise developers (Java, .NET, etc.)
   - Already managing complex systems and tech stacks.
   - Want practical AI use-cases (coding, testing, docs) in short, actionable pieces.

3. Parents and kids
   - Parents want safe AI-powered educational games.
   - Kids learn maths, science, English in a gamified way.

4. Practicing AI professionals
   - Data scientists, ML engineers, researchers.
   - Need curated news and research paper summaries.

5. Business / team leaders
   - Founders, managers, product owners.
   - Want use-case-focused AI learning and tools (support, reports, operations).

6. Stock-analysis-oriented users
   - Want AI-assisted stock and market analysis only.
   - No trading or investment recommendations.

---

## 3. Onboarding quiz

### 3.1 Goals

- Understand who the user is.
- Capture what they want to do with AI.
- Estimate how much time they can spend.
- Use this to personalize the dashboard and recommendations.

### 3.2 Quiz behavior

- Shown right after registration or first login.
- 5–6 total questions defined in the system.
- At runtime, each user sees only 2–4 questions, based on previous answers.
- Questions are stored in the database; branching logic lives in code/config.
- Users can retake the quiz later from "My Profile" to update their preferences.

### 3.3 Example questions (simple English)

**Q1 – User type**

> “What best describes you?”

Options:
- Everyday user (not very technical)
- Developer (Java, .NET, etc.)
- Parent or student
- AI professional
- Business / team leader
- Investor or stock-analysis user

**Branching from Q1 (examples)**

If answer = Developer:

> “Which technology stack do you use most?”
> - Java / Spring
> - .NET
> - Other

If answer = Parent or student:

> “What age is the child you want to help?”
> - 5–10 years
> - 11–16 years
> - 17+ years

If answer = Business / team leader:

> “What role are you in?”
> - Founder / owner
> - Manager
> - Team lead / product owner

If answer = Investor or stock-analysis user:

> “What kind of analysis interests you most?”
> - Company earnings and news
> - Market trends
> - Both

**Q3 – Interests**

> “What are you most interested in?” (choose up to 3)

Options:
- Learn basics of AI
- Practical AI for my job
- AI-powered tools (writing, coding, design, etc.)
- AI games for kids
- Latest AI news & research
- AI for business / operations
- Stock-related AI analysis

**Q4 – Time available**

> “How much time can you spend per week?”

Options:
- Less than 1 hour
- 1–3 hours
- 3–5 hours
- 5+ hours

**Q5 – Extra info (optional)**

> “Any other interests we should know about?”

Options:
- Yes, I’d like to add something
- No, that’s all

### 3.4 Output of quiz

At the end, the backend should derive:

- `segment` (one of: everyday, developer, parent, ai_pro, business, investor)
- `interests` (array: basics, practical_job, tools, kids_games, news_research, business_ai, stock_analysis)
- `time_commitment` (enum: <1h, 1-3h, 3-5h, 5+h)

These values are stored on the user profile and used for personalization.

---

## 4. Sitemap and navigation

### 4.1 Global navigation (top bar)

Top navigation should always show exactly these items:

1. Home
2. Learn AI
3. Play & Explore
4. Tools & Agents
5. News & Research
6. My Profile

No dropdowns in the top bar. Each item leads to a main page. Subsections are rendered inside the page.

---

## 5. Pages and sections

### 5.1 Home (Dashboard)

Path: `/`

Sections on the dashboard:

**Common sections (for all users)**

1. Welcome & quiz
   - Short welcome message.
   - Button: "Take the quiz" or "Update your preferences".

2. "What is AI?" section
   - Simple cards explaining AI in plain language.
   - 2–3 cards max.

3. "Top AI tools this week"
   - 4–6 curated tool cards.
   - Each card: name, one-line description, category, "Open" button.

4. "Latest AI news"
   - 3–5 news items.
   - Each item: title, source, date, 1–2 sentence summary, "Read more" link.

**Personalized sections (based on segment + interests)**

Examples (show 2–4 of these):

- "For you: Learn AI"
  - Personalized selection of courses and learning paths.

- "For you: Practical AI for your job"
  - For developers: code, testing, documentation use-cases.
  - For business: reports, support, operations use-cases.

- "For you: AI games for kids"
  - For parents/students: games filtered by age.

- "For you: Business AI"
  - For business leaders: business-oriented resources and tools.

- "For you: Stock-analysis helpers"
  - For investors: AI-powered summaries of companies/markets.
  - Always show a visible disclaimer: "Analysis only. Not investment advice."

Layout suggestion:
- Top: welcome + quiz button.
- Middle: 2-column grid (left: "What is AI?" + tools; right: news).
- Bottom: horizontal carousels for each personalized section, with "See all" links.

---

### 5.2 Learn AI

Path: `/learn`

Subsections (could be tabs or a simple sidebar):

1. AI basics
   - For everyday users and beginners.
   - Short, simple courses and learning paths.

2. Practical AI for developers
   - For Java, .NET, and other developers.
   - Short, applied tutorials and recipes:
     - Code generation
     - Test generation
     - Documentation
     - Prompt examples

3. Advanced AI & research
   - For AI professionals.
   - Advanced courses, labs, and research-oriented content.

Each subsection shows:
- Intro text.
- List of courses / learning paths.
- Filters: level (beginner, intermediate, advanced) and time commitment.

---

### 5.3 Play & Explore

Path: `/play`

Subsections:

1. AI games for kids
   - Educational games (maths, science, English).
   - Filterable by age: 5–10, 11–16, 17+.
   - Each game: name, subject, age range, "Play" button.

2. AI-powered experiments
   - Small "try it yourself" experiences:
     - Text generation demo
     - Image or code demo (as feasible)
   - Emphasis on exploration and learning.

---

### 5.4 Tools & Agents

Path: `/tools`

Subsections:

- Writing & content
- Coding & development
- Video & design
- Business & operations
- Stock-analysis helpers

Each tool item:
- Name
- One-line description
- Category tags (beginner, developer, business, etc.)
- "Open" / "Try" button (link to external tool or internal integration)

For "Stock-analysis helpers":
- Show a fixed disclaimer banner at the top:
  - "Important: Analysis only. This is not investment advice or a recommendation engine."

---

### 5.5 News & Research

Path: `/news`

Subsections:

1. Latest AI news
   - List of news items with:
     - Title
     - Source
     - Date
     - Short summary
     - "Read full article" link

2. Research paper summaries
   - Plain-English summaries of key AI research.
   - Each item: title, source (e.g., arXiv), date, summary, "Read paper" link.

---

### 5.6 My Profile

Path: `/profile`

Tabs or sections:

1. Profile & preferences
   - Basic user info (name, email, avatar).
   - Display segment and interests.

2. Quiz & preferences
   - Button: "Take the quiz again".
   - Possibly show current quiz answers.

3. Saved items
   - Saved courses
   - Saved tools
   - Saved games
   - Saved news/research items

---

## 6. Data model (high level)

Initial entities (simplified):

- `User`
  - id
  - email
  - password hash
  - name
  - segment
  - interests (array)
  - time_commitment

- `QuizQuestion`
  - id
  - text
  - type (single choice, multi choice, etc.)
  - options (list)
  - branching rules / next question configuration (to be defined)

- `QuizAnswer`
  - id
  - user_id
  - question_id
  - answer_value

- `SavedItem`
  - id
  - user_id
  - item_type (course, tool, game, news, research)
  - item_id or external URL

Content items like courses, tools, news, games can be modeled as separate entities or as a unified "ContentItem" with types, depending on implementation preference.

---

## 7. Non-goals / out of scope (v1)

- No medical AI content.
- No financial recommendation engine.
- No complex SaaS tooling like a full IDE or full video editor.
- No multi-tenant enterprise admin in v1 (this can come later).

---

## 8. Design principles

- Simple language, minimal jargon.
- Very clear navigation: users should never guess which menu an item is under.
- Consistent layout:
  - Each page: short intro + list/grid of items + filters.
- Mobile-friendly from the start.

This document is the main reference for implementation in both the frontend (React) and backend (Java + Spring Boot).

