<p align="center">
  <a href="https://www.medusajs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/59018053/229103275-b5e482bb-4601-46e6-8142-244f531cebdb.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    <img alt="Medusa logo" src="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    </picture>
  </a>
</p>
<h1 align="center">
  Medusa DTC Starter
</h1>

<h4 align="center">
  <a href="https://docs.medusajs.com">Documentation</a> |
  <a href="https://www.medusajs.com">Website</a>
</h4>

<p align="center">
  Building blocks for digital commerce
</p>
<p align="center">
  <a href="https://github.com/medusajs/medusa/blob/develop/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Medusa is released under the MIT license." />
  </a>
  <a href="https://circleci.com/gh/medusajs/medusa">
    <img src="https://circleci.com/gh/medusajs/medusa.svg?style=shield" alt="Current CircleCI build status." />
  </a>
  <a href="https://github.com/medusajs/medusa/blob/develop/CONTRIBUTING.md">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat" alt="PRs welcome!" />
  </a>
    <a href="https://www.producthunt.com/posts/medusa"><img src="https://img.shields.io/badge/Product%20Hunt-%231%20Product%20of%20the%20Day-%23DA552E" alt="Product Hunt"></a>
  <a href="https://discord.gg/xpCwq3Kfn8">
    <img src="https://img.shields.io/badge/chat-on%20discord-7289DA.svg" alt="Discord Chat" />
  </a>
  <a href="https://twitter.com/intent/follow?screen_name=medusajs">
    <img src="https://img.shields.io/twitter/follow/medusajs.svg?label=Follow%20@medusajs" alt="Follow @medusajs" />
  </a>
</p>

# Medusa DTC Starter

A production-ready monorepo starter for direct-to-consumer ecommerce stores powered by Medusa and Next.js. Includes a fully featured storefront with product browsing, cart, checkout, customer accounts, and order management.

## Features

- All of [Medusa's commerce features](https://docs.medusajs.com/resources/commerce-modules)
- Multi-region support with automatic country detection
- Product catalog with variant selection
- Cart with promotion codes
- Multi-step checkout with shipping and payment
- Customer accounts with order history and address management
- Order transfer between accounts

## Getting Started

### Deploy with Medusa Cloud

The fastest way to get started is deploying with [Medusa Cloud](https://cloud.medusajs.com):

1. [Create a Medusa Cloud account](https://cloud.medusajs.com)
2. Deploy this starter directly from your dashboard

### Local Installation

> **Prerequisites:**
>
> - [Node.js](https://nodejs.org/) v22.23.4+
> - [PostgreSQL](https://www.postgresql.org/) v15+
> - npm v11.20.0

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/sckj-company/smbb-store.git
cd smbb-store
npm ci
```

2. Set up environment variables for the backend:

```bash
cp apps/backend/.env.template apps/backend/.env
```

3. Set the database URL in `apps/backend/.env`:

```bash
# Replace with actual database URL, make sure the database exists.
DATABASE_URL=postgres://medusa:CHANGE_ME@localhost:5432/medusa-backend
```

4. Run migrations (this also seeds initial store data):

```bash
cd apps/backend
npm exec medusa db:migrate
```

5. Add admin user:

```bash
cd apps/backend
npm exec medusa user -e admin@example.com -p 'use-a-unique-password'
```

6. Start Medusa backend:

```bash
cd apps/backend
npm run dev
```

7. Open the admin dashboard at `localhost:9000/app` and log in. Retrieve your publishable API key at Settings > Publishable API key.

8. Set up environment variables for the storefront:

```bash
cp apps/storefront/.env.template apps/storefront/.env.local
```

9. Update `apps/storefront/.env.local` with your Medusa publishable API key:

```bash
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_replace_with_store_publishable_key
```

10. Start the storefront:

```bash
cd apps/storefront
npm run dev
```

The development storefront runs on `http://localhost:8001`.

You can also start both the backend and storefront from the root:

```bash
npm run dev
```

## Project Structure

```text
apps/
├── backend/      # Medusa application: API routes, workflows, modules, admin extensions
└── storefront/   # Next.js storefront (optional)
```

## Building with AI Agents

This repo is set up for AI coding agents such as Claude Code, Cursor, and Codex:

- [`AGENTS.md`](./AGENTS.md) holds the project's commands, conventions, and off-limits paths. `CLAUDE.md` points to it.
- Installed `@medusajs/*` packages ship their own `AGENTS.md` in `node_modules`, documenting the API of the exact version you have installed.
- Install the [Medusa agent skills](https://docs.medusajs.com/learn/introduction/build-with-llms-ai/agentic-skills) and [MCP server](https://docs.medusajs.com/learn/introduction/build-with-llms-ai/mcp-server) for documentation-backed answers:

```bash
claude mcp add --transport http medusa https://docs.medusajs.com/mcp
```

- If you deploy on [Medusa Cloud](https://cloud.medusajs.com), add the Medusa Cloud MCP server so your agent can inspect deployments, build and runtime logs, environment variables, and your store's data. It authenticates with your Medusa Cloud account:

```bash
claude mcp add --transport http medusa-cloud https://cloud.medusajs.com/mcp
```

## Configuration

The storefront is configured via environment variables in `apps/storefront/.env.local`:

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` | Publishable API key from your Medusa backend | — |
| `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | URL of your Medusa backend | `http://localhost:9000` |
| `NEXT_PUBLIC_DEFAULT_REGION` | Default region country code | `pt` |
| `NEXT_PUBLIC_BASE_URL` | Base URL of the storefront | `http://localhost:8001` |
| `NEXT_PUBLIC_STRIPE_KEY` | Stripe publishable key (optional) | — |
| `NEXT_PUBLIC_ADYEN_CLIENT_KEY` | Adyen client key (optional), when the Adyen payment provider is registered in the backend | — |
| `NEXT_PUBLIC_ADYEN_ENVIRONMENT` | Adyen environment, `test` or `live` (optional) | `test` |

## Resources

- [Medusa Documentation](https://docs.medusajs.com)
- [Medusa Cloud](https://cloud.medusajs.com)
- [Build with AI agents](https://docs.medusajs.com/learn/introduction/build-with-llms-ai)
- [Medusa docs for LLMs (`llms.txt`)](https://docs.medusajs.com/llms.txt)

## Deploying on a VPS with Docker

The Compose stack runs PostgreSQL, Redis, the Medusa backend, and the Next.js storefront. It publishes the storefront on port `5320` and the backend/admin on port `9000`; PostgreSQL and Redis are only reachable inside the Docker network.

1. Copy `.env.example` to `.env` on the VPS and replace all secret placeholders with unique random values. Set the public URLs and CORS origins to match the VPS. Do not commit `.env`.
2. Build and start the database and cache, then run migrations and start the backend:

   ```bash
   docker compose up -d postgres redis
   docker compose run --rm --build --no-deps backend npx medusa db:migrate
   docker compose up -d --build backend
   ```

3. Create an admin user with `docker compose exec backend npx medusa user -e admin@your-domain.tld -p 'use-a-unique-password'`, then open the backend dashboard and create or retrieve a publishable key.
4. Put that key in `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` in `.env`, then build and start the storefront:

   ```bash
   docker compose up -d --build storefront
   docker compose logs -f backend storefront
   ```

For the example VPS IP, the storefront is at `http://2.29.174.170:5320` and the backend/admin at `http://2.29.174.170:9000/app`. Configure the VPS firewall to allow these application ports. Before accepting real customer or payment traffic, put both services behind a TLS reverse proxy and update the `.env` URLs and CORS origins to HTTPS.

The storefront URL, backend URL, publishable key, and default region are build-time values; rebuild the storefront whenever they change.

### Updating an existing VPS

Back up the database to a location outside this repository before applying updates. Then pull the reviewed GitHub changes, run migrations, and rebuild the application containers:

```bash
git pull --ff-only
docker compose run --rm --build --no-deps backend npx medusa db:migrate
docker compose up -d --build backend storefront
```

The SQL database dump is intentionally excluded from Git and Docker build contexts. Keep backups outside the repository and protect them as production data.
