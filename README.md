# HireLoop Frontend

HireLoop is a job-search and hiring platform for job seekers and recruiters. This directory contains the Next.js web application and its Better Auth endpoints.

## Features

- Browse jobs and companies, and apply to jobs as a seeker.
- Create recruiter profiles and manage job listings.
- Sign up and sign in with email and password using Better Auth.
- Manage subscriptions through Stripe Checkout and verified webhooks.
- Upload profile and company images through the backend API.

## Requirements

- Node.js 20.9 or newer
- npm
- A MongoDB database (Atlas works)
- The HireLoop backend running locally, or its deployed API URL

## Run locally

From this directory:

```bash
npm install
```

Copy `.env.example` to `.env`, fill in the values described below, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string used by Better Auth. Keep credentials private. |
| `AUTH_DB_NAME` | Yes | MongoDB database containing Better Auth users and sessions. |
| `BETTER_AUTH_SECRET` | Yes | Long, random secret used by Better Auth. Use the same value across frontend instances. |
| `BETTER_AUTH_URL` | Yes | Full origin of this frontend, including protocol, such as `http://localhost:3000` or `https://your-site.vercel.app`. Do not omit `https://` in production. |
| `NEXT_PUBLIC_BASE_URL` | Yes | Base URL of the HireLoop Express backend, such as `http://localhost:5000` or `https://your-api.example.com`. |
| `STRIPE_SECRET_KEY` | For billing | Stripe secret key used to create Checkout sessions. |
| `IMGBB_API_KEY` | For image uploads | ImgBB API key used by the upload route. |

Never commit `.env` or put secret keys in `NEXT_PUBLIC_` variables. In Vercel, configure these values in the project's Environment Variables settings and redeploy after changing them.

## Frontend and backend URLs

The Next.js app serves the website and `/api/auth/*` Better Auth routes. The Express backend serves the application API on `/api/*` and a health endpoint at `/`.

For local development, use:

```dotenv
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:5000
```

For deployment, `BETTER_AUTH_URL` must be a complete URL with `https://`; `NEXT_PUBLIC_BASE_URL` must point to the separately deployed backend. Set the backend's `CLIENT_URL` to the frontend origin.

## Commands

```bash
npm run dev     # Start the development server
npm run build   # Create a production build
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

## Deploy to Vercel

Import the repository into Vercel and set the project **Root Directory** to `hireloop_client`. Use the commands above or Vercel's Next.js defaults. Add all required environment variables for the correct deployment environments. Ensure `BETTER_AUTH_URL` includes `https://` and `NEXT_PUBLIC_BASE_URL` points to the deployed backend before building.

## Related project

The Express API, its environment template, and deployment notes are in [`../hireloop-server`](../hireloop-server/README.md).
