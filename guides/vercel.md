# Which database is behind your Vercel preview?

![A blue marble taking one of two tracks](https://dbhost.app/media/guides/vercel.webp)

[Read the illustrated guide on DBHost](https://dbhost.app/guides/vercel-preview-postgres?utm_source=github&utm_medium=referral&utm_campaign=guides)

A successful `SELECT 1` proves that a server answered. The wrong database can answer just as quickly. Verify the expected target before migrations, fixtures or write tests.

## Scope the secret

Start with a trusted staging branch. In [Vercel environment variables](https://vercel.com/docs/environment-variables), scope the production URL only to Production. Give only the trusted staging branch a Preview value. Remove any catch-all Preview fallback for that connection. Other branches should stop database work when the variable is missing. Never expose a database secret to untrusted branch code.

Use the actual database identifier shown in **Connect**, independently recorded as `EXPECTED_STAGE_DB`. A display label like “QA” may differ. Deriving both values from the same URL would make the check meaningless.

## Test a positive and a negative case

Use the [complete server-side check](https://docs.dbhost.app/guides/vercel-staging) in a trusted staging deployment. It checks the URL before opening the connection and binds the expected name as a parameter.

1. With the staging URL and correct expected name, expect a successful exit and `true`.
2. In an isolated test with that same staging URL, set the expected name to a different synthetic value. Expect the check to fail. Never substitute a production URL for this test.
3. Verify that the deployment fails closed when the expected name is absent. Restore the correct value and redeploy the trusted branch.

A name check alone cannot distinguish two hosts with identical database names. Review the hostname and environment scope independently. A successful check also says nothing about write permissions. Use a separate migration job for schema changes, and keep its credentials out of the application.

[Choose a starter](https://dbhost.app/nextjs-postgres?utm_source=github&utm_medium=referral&utm_campaign=vercel) · [Plan staging capacity](staging.md)
