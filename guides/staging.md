# When is a second Postgres database worth it?

![Two separate database stacks in violet glass](https://dbhost.app/media/guides/staging.webp)

[Read the illustrated guide on DBHost](https://dbhost.app/guides/postgres-staging-database?utm_source=github&utm_medium=referral&utm_campaign=guides)

A local database is usually enough while you build alone. The decision changes when a reviewer opens a hosted preview. Which database receives the first form submission?

Consider an invoicing app. A reviewer wants to try the new “mark as paid” flow. A staging URL that points to production will still change real invoices. Giving the reviewer a separate web login does not change the server's connection string.

## Choose the smallest setup that works

| Workflow | Databases on DBHost | What to isolate |
| --- | ---: | --- |
| Local development plus one live app | 1 | Keep development on a local PostgreSQL server. |
| One app plus persistent shared staging | 2 | Give staging its own database, credentials and synthetic invoices. |
| Two client apps, each with staging | 4 | Separate both targets for each client. |
| Five production apps | 5 | A further staging database requires a sixth slot. |

[DBHost Free](https://dbhost.app/pricing?utm_source=github&utm_medium=referral&utm_campaign=staging) includes one 250 MB database. Pro includes five databases of up to 1 GB each. Temporary previews also occupy slots. These are separate databases sharing compute and storage infrastructure. They do not provide independent failure domains.

## A release rehearsal

1. Create a blank staging database. Choose the staging environment explicitly. Save its actual database name independently of the URL.
2. Apply the reviewed schema with the appropriate owner or migration credentials. Seed synthetic invoices. Disable real mail and payment integrations.
3. [Check the deployed target](vercel.md) using the app login. Test a synthetic invoice and check the new state from the same staging app.
4. Review the production migration separately. A rehearsal does not tell you how long a production lock will last on a larger table.

For a short CI run use [temporary preview databases](https://docs.dbhost.app/guides/preview-databases). Check expiry and quota before you start. For a stable QA URL, choose a persistent staging database.
