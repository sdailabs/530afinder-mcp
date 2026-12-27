import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
export const RULES_2026 = require("./data/rules-2026.json");

export const MCP_ENDPOINT = "https://530afinder.com/api/mcp";
export const A2A_ENDPOINT = "https://530afinder.com/api/a2a";
export const SITE_URL = "https://530afinder.com";

export function getMcpClientConfig() {
  return {
    mcpServers: {
      "530afinder": {
        url: MCP_ENDPOINT
      }
    }
  };
}
