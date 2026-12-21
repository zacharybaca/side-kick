<div align="center">
  <img src="./client/public/images/side-kick-logo.png" alt="SideKick - Never handle a call alone." width="900">
</div>

SideKick is a planned multi-tenant employee community and live-call support platform for call centers. It brings a company's agents and managers into one workspace for real-time help, shared policy knowledge, and team recognition.

## What it aims to provide

- **Company workspaces:** Organizations register first; employees find and join their company's tenant through approval, email-domain matching, or a join code.
- **Live support queue:** Agents can ask structured questions in live-call, callback, or general lanes. Teammates can claim questions, reply, and see live hold timers.
- **Verified answers:** Search approved internal guidance and customer-safe scripts, with expiry and review status to help keep policy answers current.
- **Escalations and operational tools:** Warm handoff packets, recurring-issue spike alerts, a personal after-call wrap queue, and manager metrics.
- **Employee community:** A policy and shoutout feed, team chat, agent profiles and presence, and manager-awarded achievement badges.
- **Privacy-conscious workflows:** Client-side warnings and server-side masking are planned to reduce accidental sharing of customer PII. Handoff summaries should not contain raw PII.

## Project status

The blueprint describes the intended product and build order; it is not a claim that every feature is implemented. The repository currently has frontend and backend package manifests and a Vite proxy, but core application entry points (including `client/src/App.jsx` and `server/src/server.js`) are empty. As a result, the full application is not yet runnable end to end. Build the company signup and join flow first, then the live queue, followed by verified answers and privacy guardrails, handoffs and operational tools, and finally the social features.

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React, React DOM, Vite, React Router |
| Styling | Modular Vanilla CSS and CSS custom properties; no CSS framework |
| API requests | Native browser `fetch()` with cookie credentials; no Axios |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Real-time features | Socket.IO on the server and `socket.io-client` in the browser |
| Authentication | bcryptjs, JSON Web Tokens, and HttpOnly cookies |

## Packages and third-party libraries

These are the planned application dependencies, reflected in the current `server` and `client` package manifests unless noted otherwise.

### Backend (`server`)

| Package | Purpose |
| --- | --- |
| `express` | HTTP server, REST API, and middleware |
| `mongoose` | MongoDB schemas, validation, and queries |
| `socket.io` | Tenant-scoped real-time events |
| `bcryptjs` | Password and optional join-code hashing |
| `jsonwebtoken` | Session token signing and verification |
| `cookie-parser` | Parse authentication cookies |
| `cors` | Allow credentialed requests from the frontend |
| `dotenv` | Load local environment configuration |
| `helmet` | Set standard HTTP security headers |
| `express-rate-limit` | Limit sensitive routes such as login and signup |
| `zod` | Validate request payloads |
| `nodemon` (development) | Restart the server when files change |

### Frontend (`client`)

| Package | Purpose |
| --- | --- |
| `react`, `react-dom` | Build and render the user interface |
| `react-router-dom` | Client-side page routing |
| `socket.io-client` | Receive real-time queue, feed, and chat updates |
| `lucide-react` | Optional SVG icons |
| `vite`, `@vitejs/plugin-react` (development) | Frontend development server, React integration, and production build |
| `eslint` and React ESLint plugins (development) | Frontend linting |

`multer` is an optional future dependency for avatar uploads; it is not currently included in the manifests. The blueprint intentionally avoids Axios and CSS frameworks in favor of native `fetch()` and Vanilla CSS.

## Local development

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB connection string

### Setup

1. Clone the repository and install workspace dependencies from the repository root:

   ```sh
   npm install
   ```

2. Create `server/.env` for local backend configuration:

   ```dotenv
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/sidekick
   JWT_SECRET=replace-this-with-a-long-random-secret
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

   Use a unique secret for local development and do not commit `.env` files.

3. Start the frontend and backend development processes from the repository root:

   ```sh
   npm run dev
   ```

   Vite is configured for `http://localhost:5173` and proxies `/api` and `/socket.io` to the backend at `http://localhost:5000`.

The repository is currently a scaffold: the server entry point and main React app are empty, so the development command will not provide a working application until those pieces are implemented.

### Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the client and server development commands together |
| `npm run client` | Start only the Vite development server |
| `npm run server` | Start only the backend in development mode |
| `npm run build` | Create the client production build |
| `npm run lint --prefix client` | Lint the client source |

## Multi-tenant and privacy principles

- Every tenant-owned record should include an indexed `organizationId`; backend reads and writes must be scoped to the authenticated user's organization.
- Socket.IO connections and broadcasts should be authenticated and isolated to organization-specific rooms.
- Store password hashes rather than plaintext passwords, and never expose password hashes in API responses.
- Mask detected customer PII before storing questions or chat messages. Client-side scanning improves the experience but does not replace server-side validation and masking.
- Keep internal guidance distinct from customer-safe scripts, and avoid raw PII in handoff packets.

## Blueprint and build order

The supplied build guide organizes implementation into backend phases **B1–B6** and frontend phases **F1–F7**. Start with tenant registration, employee joining, authentication, and the frontend foundation (**B1–B2, F1–F2**). Then implement the live queue and real-time timers (**B3, F3**), verified answers and PII protections (**B4, F4–F5**), handoffs, spike alerts, wrap queue, and metrics (**B5, F6**), and finish with the home feed, chat, profiles, and badges (**B6, F7**).
