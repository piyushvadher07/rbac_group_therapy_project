# RBAC + Group Therapy Management + Third-Party Integration Project

**What this contains**
- Node.js + Express backend (ES Modules) with MongoDB (Mongoose)
- Role-Based Access Control (Admin, Editor, User)
- CRUD for Posts (Editor can create/edit; Users can view; Admin can manage users)
- Auth with JWT
- Third-party API integration (configurable URL) and a cron job that batches new records every N minutes (default 3 minutes) and inserts in batches of 50.
- Seed script to create initial users and roles.

## Quick start

1. Copy `.env.example` to `.env` and edit values (especially MONGO_URI and JWT_SECRET).
2. Install dependencies:
   ```
   npm install
   ```
3. Start MongoDB locally (or provide a cloud URI).
4. Run seed to create Admin/Editor/User:
   ```
   npm run seed
   ```
5. Start the server:
   ```
   npm run dev
   ```
6. The cron job runs automatically and fetches from `THIRD_PARTY_API` every `BATCH_INTERVAL_MINUTES`, inserting new posts in batches of `BATCH_SIZE`.

## API overview

- `POST /api/auth/register` - register (role default: User)
- `POST /api/auth/login` - login, returns JWT
- `GET /api/posts` - list posts (public for authenticated users)
- `POST /api/posts` - create post (Editor+)
- `PUT /api/posts/:id` - edit post (Editor+)
- `DELETE /api/posts/:id` - delete post (Admin only)
- `GET /api/users` - list users (Admin only)
- `PUT /api/users/:id/role` - change user role (Admin only)

## Scope of work: Group Therapy Management (documented)
See `docs/group_therapy_scope.md` inside the project for the defined modules and workflows.

## Notes
- This is a backend-focused deliverable. You can connect any frontend to these endpoints.
- Third-party API incremental fetching is implemented by tracking the highest `externalId` inserted so subsequent fetches only insert new posts.
