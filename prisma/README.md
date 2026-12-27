# DBHost · Next.js + prisma

Use Node.js 24 LTS. Install dependencies with npm install. In the DBHost
dashboard, open Connect and copy the pooled Runtime URL, or the single login
if your database has only one. Create .env.local next to package.json with
DATABASE_URL="your pooled connection string". Keep sslmode=verify-full.
Never commit this file or use a NEXT_PUBLIC_ variable.

Run npm run dev and open http://localhost:3000. This local demonstration runs
one read-only SELECT on each page load. No migrations, account API key or
paid subscription are required. Keep the check private. Remove it before
publishing your app to avoid running queries for public traffic.

## Optional: write and read one project

Use a new, empty tutorial database with separate logins. Never use an app
database or put Owner credentials in the project. Stop the local dev server
after the read-only check above. No DBHost API key is needed.
Use npm run dev first to generate Prisma Client. The demo does not generate it.

1. Run npm run demo to preview the exercise without connecting.
2. Review demo.sql. As Owner, run it once in a separate SQL client such as
   psql. This creates public.dbhost_demo_projects. Skip this step if you
   already used the same recipe under Connect → Create your first table.

   In Connect → Owner → Test your connection, copy the psql example.
   Keep -W for the password prompt. The final -c 'SELECT 1' runs the check
   and exits. Remove it for an interactive session or replace it with
   -f demo.sql to run the reviewed file from this folder.

3. Keep only the pooled Runtime URL in .env.local. To confirm, run
   npm run demo -- --confirm-tutorial in this folder.

Expect to read back DBHost sample project by its generated ID. The command
rolls back the row in the same transaction. The empty table remains.
If the check fails, verify the target and login. Do not clear existing data.
Prisma Migrate and other session-dependent tools use a separate temporary
direct connection: https://docs.dbhost.app/guides/direct-migrations

Optional on Pro and Business: preview.yml is an inactive example. Copy it as
directed in the file, add a DBHOST_PREVIEW_CI_KEY repository secret and run it
manually. Each run requests a temporary database in your existing quota.
A pending result needs a status check. No application data is copied.
The preview expires after one hour and normal deletion recovery applies.
https://docs.dbhost.app/guides/preview-databases
