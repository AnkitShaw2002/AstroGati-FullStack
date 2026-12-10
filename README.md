# AstroGati | Full-Stack Astrology Marketplace

AstroGati brings personalized astrology tools, astrologer discovery and booking, and gemstone shopping into one marketplace. It supports guest, client, and admin journeys. Guest Kundali details and cart items can be synced to an account during signup.

## Live apps

- **Customer website:** [astrogati-web.vercel.app](https://astrogati-web.vercel.app/)
- **Admin portal:** [astrogati-admin.vercel.app](https://astrogati-admin.vercel.app/)
- **API and Swagger docs:** [Backend](https://astrogati-fullstack.onrender.com/) | [API docs](https://astrogati-fullstack.onrender.com/api-docs)

## Customer journey

```mermaid
flowchart LR
    V[Visitor / Guest] --> B[Explore astrologers and gemstones]
    V --> K[Enter birth details]
    K --> C[Generate Kundali]
    V --> G[Keep chart and cart locally]
    G --> S[Sign up / Log in]
    S --> Y[Sync guest chart and cart]
    Y --> A[Client account]
    A --> P[Personalized Kundali and Dasha]
    A --> M[Book astrologer or shop gemstones]
    P --> API[Express API]
    M --> API
    API --> DB[(MongoDB)]
```

## Admin login and management journey

```mermaid
flowchart LR
    U[Admin] --> L[Admin Next.js portal]
    L -->|Login credentials| API[POST /auth/login]
    API --> V[Validate credentials and issue token]
    V -->|Authenticated session| D[Protected admin dashboard]
    D -->|Manage astrologers, categories, gemstones| API
    API --> DB[(MongoDB)]
    DB --> API --> SITE[Updated customer catalog]
```

## Stack

| Area | Technologies |
| --- | --- |
| Customer and admin apps | Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn, Motion |
| Frontend state and data | Redux Toolkit, Redux Persist, TanStack Query, Axios |
| API | Node.js, Express 5, Mongoose, Joi, JWT, bcrypt |
| Astrology engine | `vedic-astrology` with custom Kundali and Vimshottari Dasha services |
| Data and integrations | MongoDB, Redis, Cloudinary, Nodemailer / Gmail SMTP |
| API security and docs | Helmet, CORS, request validation, Swagger / OpenAPI |
| Hosting | Vercel (frontends), Render (API) |

## Performance and engineering highlights

- **Cached Kundali calculations:** Redis cache with an in-memory fallback; birth-profile changes invalidate stale chart data.
- **Progressive Dasha data:** Load a compact summary first, then fetch Antardasha and Pratyantardasha details on demand.
- **Smaller API payloads:** Express compression reduces response size.
- **Responsive data experience:** TanStack Query manages server data; Redux Toolkit supports shared UI/session state and persisted auth.
- **Guest continuity:** Guest cart and birth-chart data are synchronized to the account after signup.
- **Next.js navigation configuration:** Cache Components and partial prefetching are enabled in both apps.
- **Maintainable API:** Shared async/error helpers, Joi validation, access-token middleware, and documented routes.

## Repository map

```text
Astrologer_backend/          Express API: config, routes, controllers, models, services
frontend-user-astrologer/    Customer Next.js app: astrology, astrologers, shop, cart
frontend-admin/              Admin Next.js app: dashboard and catalog management
```

## Environment setup

Create `Astrologer_backend/.env` and a `.env.local` in each frontend. Keep secrets server-side; never put secrets in `NEXT_PUBLIC_*` variables.

| App | Variables | Purpose |
| --- | --- | --- |
| Backend | `MONGO_URL`, `JWT_SECRET`, `REFRESH_TOKEN_SECRET` | Database and token signing; required |
| Backend | `ASTROGATI_WEBSITE`, `ASTROGATI_ADMIN` | Exact allowed CORS origins, no trailing slash |
| Backend | `BACKEND_URL`, `PORT`, `NODE_ENV` | Verification links and runtime configuration (`PORT` is assigned by Render) |
| Backend | `REDIS_URL` | Optional Redis cache; defaults to local Redis with in-memory cache fallback |
| Backend | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image and media uploads |
| Backend | `SMTP_EMAIL`, `SMTP_PASSWORD` | Email delivery; use a Gmail app password |
| Backend | `ACCESS_TOKEN_EXPIRES_IN`, `REFRESH_TOKEN_EXPIRES_IN`, `GUEST_ACCESS_TOKEN_EXPIRES_IN`, `GUEST_REFRESH_TOKEN_EXPIRES_IN` | Optional token lifetime overrides |
| Customer app | `NEXT_PUBLIC_API_BASE_URL` | API base URL, e.g. `http://localhost:5000` locally |
| Admin app | `NEXT_PUBLIC_API_URL` | API base URL, e.g. `http://localhost:5000` locally |

For production, set both frontend API variables to `https://astrogati-fullstack.onrender.com`. Set the backend CORS variables to `https://astrogati-web.vercel.app` and `https://astrogati-admin.vercel.app`. Redeploy each service after changing its environment variables.

## Run locally

Run each app in a separate terminal. Configure MongoDB and the environment variables above first.

```bash
# Terminal 1: API
cd Astrologer_backend
npm install
npm run dev

# Terminal 2: Customer website
cd frontend-user-astrologer
npm install
npm run dev

# Terminal 3: Admin portal
cd frontend-admin
npm install
npm run dev
```

The API runs on port `5000`; the first Next.js app runs on port `3000`. Start the other frontend with `npm run dev -- --port 3001` if needed. Each app also provides `npm run build`; the frontends provide `npm run lint`.
