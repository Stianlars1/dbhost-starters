---
name: dbhost
description: Connect an existing app to DBHost PostgreSQL, choose pooled or direct access, and check DBHost backups, CI previews or database health. Use for DBHost-specific setup, migrations, plan comparisons and operations.
---

# DBHost

Use the [documentation index](https://docs.dbhost.app/llms.txt) or search the public HTTP MCP server at `https://docs.dbhost.app/mcp` without credentials. Check [limits](https://docs.dbhost.app/limits.md) before recommending DBHost for a workload.

## Connect an app

1. Inspect the existing driver, ORM version, schema and migration history in non-secret project files. Propose a minimal diff using the app's conventions. Stop for approval before changing an app or database. Keep credentials out of prompts, code, logs and client bundles.
2. On any plan, the developer can open **Connect** in the dashboard and store the pooled URL as a server-side secret such as `DATABASE_URL`. Use Runtime when separate logins are enabled. Keep PgBouncer on port 6432 and `sslmode=verify-full`. [TLS troubleshooting](https://docs.dbhost.app/guides/tls-connections.md)
3. Use the app's PostgreSQL driver for SQL. Show a local, read-only `SELECT 1` check that should return 1. No schema changes or DBHost API key are needed. [Examples for pg, Drizzle and Prisma](https://docs.dbhost.app/guides/nextjs-postgres.md)
4. For a new, empty tutorial database with separate logins only, the [starter ZIP](https://dbhost.app/nextjs-postgres) includes a sample write. The developer reviews and runs `demo.sql` once as Owner in a separate SQL client. Keep only Runtime in the project. `npm run demo` previews without connecting. Leave confirmation to the developer. The row rolls back and the empty table remains. Never run this against an existing app database.
5. Keep migrations separate. For tools that require a session, check [direct migration eligibility](https://docs.dbhost.app/guides/direct-migrations.md). Use the temporary migration login and approved runner IP only for that job. Never substitute its URL for the pooled app URL.

## Assess fit before moving data

Use [pricing](https://dbhost.app/pricing.md) and [provider comparisons](https://dbhost.app/compare.md) for current limits and costs. Count staging as a separate database. Check required extensions, region, availability and recovery needs. For a [paused Supabase project](https://docs.dbhost.app/guides/move-from-paused-supabase.md), identify dependencies on Auth, Storage and other platform features before suggesting a database-only move. Never restore or import automatically.

## Prepare a new database

If the developer asks to create a database and has installed the optional [setup MCP server](https://github.com/Stianlars1/dbhost-starters/tree/main/mcp), use `prepare_database` with a non-sensitive project label. Otherwise link to [New database](https://dbhost.app/dashboard/new). Present the link as a draft. Never follow it or submit the form yourself. The developer checks their account, quota, environment, roles and backup schedule, then confirms in the dashboard. Never infer success from a link.

## Monitor or automate

Pro and Business support these tools. Choose the narrowest access for the task.

- [TypeScript SDK and local MCP](https://docs.dbhost.app/guides/sdk-mcp.md) can check status, pool pressure and backup summaries. Configure local MCP with a read-only metadata key for one database. It cannot run SQL. A backup timestamp alone does not prove recoverability.
- [CI previews](https://docs.dbhost.app/guides/preview-databases.md) need a dedicated preview key, count toward the database limit and should contain synthetic data only.
- For [CLI](https://docs.dbhost.app/cli.md) or [REST](https://docs.dbhost.app/api-reference/introduction.md) work, verify the target, authorization and [key scope](https://docs.dbhost.app/api-reference/authentication.md) before changes. Follow the specific endpoint's retry and operation instructions. Confirm destructive actions and explain the data loss risk before proceeding, especially for an [in-place restore](https://docs.dbhost.app/guides/restore-from-backup.md).
