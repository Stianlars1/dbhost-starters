import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "dbhost-setup", version: "1.0.0" });

server.registerTool("prepare_database", {
  title: "Prepare a DBHost database for human review",
  description: "Return a review link for one new PostgreSQL database. Only use a non-secret display name. The user must open the link, check their account, quota and settings and press Create database personally. Never follow or submit it for them. Nothing is provisioned by this tool.",
  inputSchema: z.strictObject({
    name: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,49}$/).describe("Public project label, 1–50 letters, digits, hyphens or underscores. Never use credentials or private data."),
  }),
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
}, async ({ name }) => {
  const url = "https://dbhost.app/dashboard/new#dbhost-draft=" + encodeURIComponent(name);
  return { content: [{ type: "text", text: [
    "Draft only. No database has been created.",
    "Open this link yourself after signing in: " + url,
    "Check the account and available slots. Apply the proposed name, review the environment, logins and backup schedule, then press Create database only if you agree.",
    "If the proposal is missing, enter the name manually. Close the page to cancel. Never paste a connection string in chat.",
  ].join("\n") }] };
});

await server.connect(new StdioServerTransport());
