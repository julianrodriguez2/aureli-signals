# Aureli Signals

Aureli Signals is a signal-based prospecting platform. This initial scaffold includes the application shell, PostgreSQL/Prisma configuration, and environment validation—without database models, authentication, API routes, dashboards, or business logic.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS, and ESLint
- PostgreSQL with Prisma ORM
- Zod for environment-variable validation

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file and set the PostgreSQL connection string:

   ```bash
   cp .env.example .env
   ```

   On PowerShell, use `Copy-Item .env.example .env` instead. Set `DATABASE_URL` in `.env` to your database connection string.

3. Generate the Prisma client:

   ```bash
   npx prisma generate
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint
- `npx prisma generate` — generate the Prisma client after schema changes
