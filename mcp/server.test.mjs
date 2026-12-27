import { test } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";

test("the only tool returns a fixed-origin draft, never a creation receipt", async () => {
  const client = new Client({ name: "setup-test", version: "1.0.0" });
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL("server.mjs", import.meta.url))],
    }));
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(t => t.name), ["prepare_database"]);
    const draft = name => client.callTool({ name: "prepare_database", arguments: { name } });
    const result = (await draft("demo_1")).content[0].text;
    assert.ok(result.includes("https://dbhost.app/dashboard/new#dbhost-draft=demo_1\n"));
    assert.ok(result.includes("No database has been created"));
    assert.equal((await draft("demo?redirect=other")).isError, true);
  } finally {
    await client.close();
  }
});
