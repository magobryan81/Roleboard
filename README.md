<p align="center">
  <img src="apps/web/public/roleboard-logo.png" width="96" alt="Roleboard logo" />
</p>

# Roleboard

Roleboard is a job application tracker. Each application lives in one place, moves through stages as the search goes on, and can carry notes about the company and the interviews. It is a monorepo with an Express API, a React web app, and a React Native app that is planned but not built yet.

## Status

Roleboard is under active development.

| Area | State |
| --- | --- |
| Authentication (API and web) | Done |
| Job applications: create, edit, archive, interview stage (API) | Done |
| Notes (API) | In progress |
| App shell and sidebar (web) | In progress |
| Kanban board, search, calendar | Planned |
| Document uploads, resume and cover letter tailoring | Planned |
| Mobile app | Planned |

## What works today

- Register, log in and log out, with email verification and password reset.
- Sessions stored in httpOnly cookies, with token refresh.
- Create and edit job applications.
- Archive and restore applications. Archived jobs stay in the database, and archiving a job that is already archived returns an error.
- Set an interview stage on each application.

## Tech stack

API:

- Node.js, Express and TypeScript
- MongoDB with Mongoose
- Zod for request validation
- JWT access and refresh tokens in httpOnly cookies
- bcrypt for password hashing

Web:

- React and TypeScript, built with Vite
- Tailwind CSS v4
- React Router
- TanStack Query for server data
- React Hook Form with Zod for forms
- Axios and lucide-react
- shadcn/ui for the sidebar (being added)

Planned for the web app: `@dnd-kit` for the board and FullCalendar for the calendar.

## Project structure

```
Roleboard/
  apps/
    api/       Express API
    web/       React web app
    mobile/    React Native app (planned)
```

The API follows a controller, service and model split:

```
apps/api/src/
  config/        database and app setup
  constants/     env variables, HTTP status codes, error codes
  controllers/   request handlers and their Zod schemas
  middleware/    authentication and error handling
  models/        Mongoose models
  routes/        route definitions
  services/      business logic
  utils/         helpers: bcrypt, JWT, cookies, error handling
```

The web app groups code by feature:

```
apps/web/src/
  app/           router and route components
  components/    shared UI and layouts
  config/        API client and query client
  features/      auth, jobs: each with its own components, types and hooks
  hooks/         shared hooks, such as useAuth
  lib/           API functions
```

## Getting started

You need a current LTS version of Node.js, npm, and a MongoDB database (Atlas or local).

```bash
git clone https://github.com/magobryan81/Roleboard.git
cd Roleboard
```

### API

```bash
cd apps/api
npm install
```

Create `apps/api/.env`:

```
PORT=5000
APP_ORIGIN=http://localhost:5173
```

Add the remaining variables too: the database URL, JWT secrets and email settings. `src/constants/env.ts` lists all of them. Then start the server:

```bash
npm run dev
```

### Web

```bash
cd apps/web
npm install
```

Create `apps/web/.env`:

```
VITE_API_URL=http://localhost:5000
```

Then start the dev server:

```bash
npm run dev
```

Open http://localhost:5173. The API and the web app both need to be running.

### Common problems

- CORS error in the browser: `APP_ORIGIN` in the API's `.env` has to be the web app's address, `http://localhost:5173`, not the API's own address.
- Logged out after a refresh: the API sets httpOnly cookies, so requests from the web app must send credentials. The shared Axios client already does this.
- Env changes do nothing: restart the dev server after editing a `.env` file.
- The API cannot reach the database: if you use MongoDB Atlas, add your IP address to the project's network access list.

## API overview

Everything except the auth routes needs a logged-in session.

| Area | Route | Purpose |
| --- | --- | --- |
| Auth | `POST /auth/register` | Create an account |
| Auth | `POST /auth/login` | Log in |
| Auth | `GET /auth/refresh` | Get a new access token |
| Auth | `GET /auth/logout` | Log out |
| Auth | `GET /auth/email/verify/:code` | Verify an email address |
| Auth | `POST /auth/password/forgot` | Send a password reset email |
| Auth | `POST /auth/password/reset` | Set a new password |
| User | `GET /user` | Current user |
| Jobs | `POST /job/create` | Create an application |
| Jobs | `GET /job` | List your applications |
| Jobs | `GET /job/:jobId` | Get one application |
| Jobs | `PATCH /job/:jobId` | Update fields |
| Jobs | `PATCH /job/:jobId/archive` | Archive |
| Jobs | `PATCH /job/:jobId/unarchive` | Restore |
| Jobs | `PATCH /job/:jobId/interview/stage` | Change the interview stage |

The notes routes are still being built.

## Design decisions

- Every job query filters by the logged-in user's ID, so one user cannot read or change another user's applications.
- `archived` and `archivedAt` are not part of the general update schema. Only the archive and restore routes change them.
- Notes are a separate collection with an optional `jobId`. A note can stand alone or belong to a job, and job notes also show up on the Notes page.
- Controllers validate input with Zod and call a service. Services throw typed errors through `appAssert`, and one error handler turns them into responses.
- The web app keeps server data in TanStack Query. Forms use React Hook Form with a Zod schema.

## Roadmap

1. Accounts, job CRUD, dashboard, profile.
2. Kanban board with drag and drop, search, calendar, and document uploads through Cloudinary.
3. Resume and cover letter tailoring with AI, analytics based on status history, and notifications.

The mobile app follows the web app, no more than one phase behind it.

## Git workflow

Work happens on short-lived branches named `feature/<app>-<scope>`, such as `feature/web-kanban-board`. Each one is merged into `main` through a pull request and then deleted.

## Author

Built by Bryan Mago.
