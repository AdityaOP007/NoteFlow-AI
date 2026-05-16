# AI Notes Workspace - Backend

A scalable, production-quality Node.js/Express backend for the AI Notes Workspace application.

## Tech Stack
- **Node.js & Express.js**
- **PostgreSQL & Prisma ORM**
- **JWT Authentication** (Access + Refresh Tokens)
- **Zod Validation**
- **Gemini API** for AI summaries and task extraction
- **TypeScript**

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL database
- Gemini API Key

### Setup
1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Copy `.env.example` to `.env`.
   - Update `DATABASE_URL` and `GEMINI_API_KEY`.
4. Run Prisma migrations:
   ```bash
   npx prisma migrate dev
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and get tokens
- `GET /api/auth/me` - Get current user profile (Protected)

### Notes
- `GET /api/notes` - Get all notes for user (with search/filter/pagination)
- `POST /api/notes` - Create a new note
- `GET /api/notes/:id` - Get single note
- `PATCH /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### AI
- `POST /api/ai/summary/:noteId` - Generate AI summary for a note
- `POST /api/ai/action-items/:noteId` - Extract tasks from note content

### Analytics
- `GET /api/analytics/overview` - Dashboard stats
- `GET /api/analytics/tags` - Tag usage analytics
- `GET /api/analytics/ai-usage` - AI request logs
