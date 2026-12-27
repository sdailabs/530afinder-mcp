# 530aFinder MCP Server & 2026 IRC §530A Reference Data

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-sdailabs-530afinder-mcp-bf41dc8f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-sdailabs-530afinder-mcp-bf41dc8f)

Official remote **Model Context Protocol (MCP)** integration guide and structured 2026 reference rules for **[530aFinder](https://530afinder.com/)** — an independent, free IRC §530A Trump Account calculator, donor gift finder, and 530A vs. 529 vs. Custodial Roth IRA comparison tool.

- **Interactive Calculator & Live ZIP Lookup (30,083 U.S. ZCTAs):** https://530afinder.com/
- **Remote MCP Endpoint (Streamable HTTP, no API key required):** `https://530afinder.com/api/mcp`
- **A2A v1.0 Agent Endpoint:** `https://530afinder.com/api/a2a` (`/.well-known/agent-card.json`)
- **Official MCP Registry ID:** `com.530afinder/tax530a`
- **LLM Documentation Index:** https://530afinder.com/llms.txt

---

## Quick Start: Connect to the Remote MCP Server

No local installation or API key is required. Add the Streamable HTTP endpoint to your MCP client:

### Claude Desktop / Cursor / Windsurf

```json
{
  "mcpServers": {
    "530afinder": {
      "url": "https://530afinder.com/api/mcp"
    }
  }
}
```

### Gemini CLI

Install or register using [`gemini-extension.json`](./gemini-extension.json), which connects directly to `https://530afinder.com/api/mcp`.

### Available MCP Tools

| Tool | Purpose |
| :--- | :--- |
| `check_530a_eligibility` | Evaluates Form 4547 `$1,000` federal pilot eligibility (2025–2028 U.S. citizen children with valid SSN) and matches the 11 philanthropic donor gifts by birth year, state, and ZIP. |
| `compare_530a_vs_529` | Compares **IRC §530A + Overflow 529** vs. **529 Only** vs. **Custodial Roth IRA + Overflow 529** with apples-to-apples household cash outflow. |
| `lookup_employer_match` | Looks up announced IRC §128 tax-free employer matches (up to `$2,500/yr` inside the `$5,000/yr` §530A cap). |

Each tool response returns a structured summary plus a prefilled `interactiveCalculatorUrl` on [530afinder.com](https://530afinder.com/) for interactive age-18 growth charts, live 30,083-ZIP U.S. Census ACS median-income checks, and user-editable NASDAQ `SPCX` / `ANT` reference share prices.

---

## 2026 IRC §530A Statutory Rules Summary

Machine-readable JSON: [`data/rules-2026.json`](./data/rules-2026.json)

| Rule | 2026 Value |
| :--- | :--- |
| **IRC §530A Annual Contribution Cap** | `$5,000/yr` total (family + employer combined) |
| **IRC §128 Tax-Free Employer Match** | Up to `$2,500/yr` (counts inside the `$5,000` annual cap) |
| **Form 4547 Federal Pilot Deposit** | `$1,000` strictly for U.S. citizen children born **2025–2028** with a valid **SSN** (excluded from `$5,000` cap) |
| **Philanthropic Donor Gifts** | 11 tracked gifts as of Dec 21, 2026 (excluded from `$5,000` cap) |
| **Apples-to-Apples Overflow 529 Math** | Household savings above a vehicle's statutory cap route into an Overflow 529 so total cash outflow matches across strategies |

---

## 11 Tracked Donor Gifts (as of Dec 21, 2026)

Full interactive table and claim checklists: [530afinder.com/gifts](https://530afinder.com/gifts)

| Donor | Gift | Status | Eligibility Summary |
| :--- | :--- | :--- | :--- |
| Michael and Susan Dell | `$250 / child` | `Deposited` | Born 2016–2024 in ZIPs ≤ `$117,300` median family income, or military bases |
| Brenda and Frank Slootman | `$1,000 / child` | `Deposited` | Montana children born 2023–2024 |
| Jash and Neil Mehta | `$100 / child` | `Deposited` | San Francisco children born 2016–2024 |
| Frank Bisignano | `$250 / child` | `Deposited` | Born 2018–2024 in Brooklyn ZIP `11234` |
| Margaret & Daniel Loeb Found. | `$184.94 / child` | `Deposited` | Born 2019–2026 in Brooklyn ZIP `11213` |
| Brad Gerstner | `$250 / child` | `Deposited` | Indiana children born 2023–2024 in ZIPs ≤ `$150,000` |
| Gwynne and Robert Shotwell | `1 share NASDAQ: SPCX` | `Arriving` | Born 2009–2015 in ZIPs ≤ `$57,000` median family income |
| SpaceX and Elon Musk | `2 shares NASDAQ: SPCX` | `Arriving` | Born on or before Dec 31, 2026, claimed by Dec 2028 |
| Ray and Barbara Dalio | `$250 / child` | `Expected` | Connecticut children born 2016–2025 in ZIPs `< $150,000` |
| Anonymous SF Donor | `~$500 / child` | `Expected` | Babies born in San Francisco in 2026 |
| Tom and Michelle Brown | `1 share NASDAQ: ANT` | `Expected` | Eligible children born 2022–2026 |

---

## Web Guides & Reference Pages

- [530A Calculator & Gift Finder](https://530afinder.com/)
- [All 11 Donor Gifts & Status Tracker](https://530afinder.com/gifts)
- [IRS Form 4547 ($1,000 Federal Pilot Guide)](https://530afinder.com/form-4547)
- [IRC §128 Employer Match Directory (32 Announced Employers)](https://530afinder.com/employers)
- [Trump Account (530A) vs. 529 Plan After-Tax Math](https://530afinder.com/guides/trump-account-vs-529)
- [SpaceX (SPCX) Trump Account Shares Guide](https://530afinder.com/guides/spacex-trump-account-shares)
- [Anthropic (ANT) Trump Account Share Guide](https://530afinder.com/guides/anthropic-trump-account-share)
- [Contact & Corrections](https://530afinder.com/contact)

---

## Disclosures & Data Notices

- **Non-Government Disclosure:** 530aFinder is an independent informational tool and is not affiliated with, endorsed by, or operated by TrumpAccounts.gov, the IRS, the U.S. Department of the Treasury, the U.S. Census Bureau, NASDAQ, or any listed donor or employer. Official enrollment is handled exclusively via IRS Form 4547 or [TrumpAccounts.gov](https://trumpaccounts.gov/).
- **Market Data Disclaimer:** NASDAQ `SPCX` and `ANT` default reference prices (`$155` as of December 2026) are user-editable educational illustrations, not live brokerage quotes or investment advice.
- **U.S. Census ACS ZCTA Estimate Notice:** ZIP code median family income checks on 530aFinder use U.S. Census Bureau ACS 5-Year ZCTA statistical estimates, not official IRS or donor eligibility determinations.

## License

[MIT](./LICENSE)
