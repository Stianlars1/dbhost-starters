# Next.js + PostgreSQL starters

Try the same query in [node-postgres](pg), [Drizzle](drizzle) or [Prisma](prisma). Each example connects on the server and shows whether `SELECT 1` returned 1. No table, migration or DBHost API key is required.

[Create a free PostgreSQL database](https://dbhost.app/nextjs-postgres?utm_source=github&utm_medium=referral&utm_campaign=starters) · [Read the setup guide](https://docs.dbhost.app/guides/nextjs-postgres) · [Compare plans](https://dbhost.app/pricing)

## Run locally

Use Node.js 24 and a disposable development database. Pick one directory. Each has its own dependency lockfile.

```sh
git clone https://github.com/Stianlars1/dbhost-starters.git
cd dbhost-starters/pg
npm ci
```

Create `.env.local` in that directory. In DBHost, go to **Connect** and copy the pooled Runtime connection string for databases with separate logins. Use the single login otherwise. Keep the actual URL out of chat, Git and browser code.

```dotenv
DATABASE_URL="paste the pooled URL here"
```

Keep `sslmode=verify-full`. Run `npm run dev` and open [localhost:3000](http://localhost:3000). You should see **Connected**. The sample runs a query per page load. Remove the diagnostic page before making your app public.

For a write exercise, use a **new empty DBHost tutorial database with separate logins**. Read the chosen starter's README first. The example rolls back the row. The empty table stays. The preview workflow files are optional, inactive examples.

## Use a coding agent

[Review the project skill](skills/dbhost/SKILL.md) before installing it from the root of your own project.

```sh
npx skills add Stianlars1/dbhost-starters -s dbhost -a codex claude-code -p
```

- [Plan a connection in an existing project](https://dbhost.app/ai?utm_source=github&utm_medium=referral&utm_campaign=skill). The prompt works without an install.
- [Search the docs](https://docs.dbhost.app/introduction#search-dbhost-docs-from-your-editor) via HTTP MCP without a database key.
- [Prepare a database draft](mcp) with a separate local MCP tool. Review and confirm in the dashboard.
- [Monitor an existing database](https://dbhost.app/developer-tools?utm_source=github&utm_medium=referral&utm_campaign=monitoring) with the read-only MCP server or TypeScript SDK on Pro or Business.

## Field guides

- [When is a second database worth it?](guides/staging.md)
- [Verify the database behind a Vercel preview](guides/vercel.md)
- [Can this Supabase app move to plain Postgres?](guides/supabase.md)

These examples are maintained by [DBHost](https://dbhost.app). Please use [support](https://dbhost.app/support) for account issues. Never include keys, URLs with credentials or customer data in a public issue.
