#!/usr/bin/env node
import { MCP_ENDPOINT, SITE_URL, RULES_2026, getMcpClientConfig } from "../index.mjs";

const arg = process.argv[2] || "config";

if (arg === "--rules" || arg === "rules") {
  console.log(JSON.stringify(RULES_2026, null, 2));
} else if (arg === "--help" || arg === "-h") {
  console.log([
    "530aFinder MCP Helper (https://530afinder.com)",
    "",
    "Usage:",
    "  npx 530afinder-mcp          Print MCP client JSON config for Claude/Cursor/Windsurf",
    "  npx 530afinder-mcp rules    Print 2026 IRC §530A statutory caps & 11 donor gifts JSON",
    "",
    `Remote MCP Endpoint: ${MCP_ENDPOINT}`,
    `Interactive Calculator (30,083 ZIPs): ${SITE_URL}/`
  ].join("\n"));
} else {
  console.log(JSON.stringify(getMcpClientConfig(), null, 2));
}
