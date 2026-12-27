# DBHost setup MCP

A local stdio server that prepares a database creation link for review. It has no database credentials, makes no network requests and cannot create resources on its own. It is separate from the [read-only monitoring server](https://docs.dbhost.app/guides/sdk-mcp).

Use Node.js 22 or newer. From this repository's root, review [the server](server.mjs), then run:

```sh
cd mcp
npm ci --ignore-scripts
npm test
```

Choose the command for your client from this directory. Both examples use an absolute path on macOS or Linux.

```sh
codex mcp add dbhost-setup -- node "$PWD/server.mjs"
```

```sh
claude mcp add dbhost-setup -- node "$PWD/server.mjs"
```

Start a new editor session. Try “Use prepare_database to propose the name demo_app. Give me the link to review myself.”

1. Use a non-sensitive project label of up to 50 letters, numbers, hyphens or underscores. Begin with a letter or digit. It will appear in chat and browser history.
2. [Sign in](https://dbhost.app/sign-in) and open the returned dbhost.app link yourself. Choose **Use suggested name**, or enter a different name if your client removed the fragment.
3. Check your account, remaining database slots, environment, logins and backup settings. The name does not set an environment. Choose **Create database** only if the settings are correct. To cancel, close the page.
4. Check the outcome in the dashboard before retrying. The tool gets no callback and cannot verify creation. Keep credentials out of prompts.

Free covers one database. A second one needs a free slot on a paid plan. This tool does not start checkout or change your plan.
