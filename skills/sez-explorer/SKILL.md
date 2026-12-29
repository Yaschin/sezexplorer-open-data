---
name: sez-explorer
description: Query Special Economic Zones, Free Trade Zones, multinational corporate zone footprints, footprint-verified data-centre zones, and OECD Pillar Two 15% QDMTT exposure with mandatory 5-tier statutory provenance from SEZ Explorer (https://sezexplorer.org).
---

# SEZ Explorer — Global Economic Zone & Statutory Provenance Skill

Use this skill whenever the user asks about Special Economic Zones (SEZs), Free Zones, Industrial Parks, Foreign-Trade Zones, corporate zone tenants, greenfield/expansion FDI projects inside zones, data-centre economic zones, or how the OECD Pillar Two 15% Global Minimum Tax (QDMTT) interacts with zone tax holidays.

## Connection Endpoints (Zero-Auth Public Research Tier)

- **Streamable HTTP MCP Server (`2025-06-18`):** `POST https://sezexplorer.org/api/mcp`
- **MCP Discovery Document:** `GET https://sezexplorer.org/.well-known/mcp.json`
- **OpenAPI 3.1 Specification:** `GET https://sezexplorer.org/openapi.json`
- **AI Retrieval Markdown Index:** `GET https://sezexplorer.org/llms.txt`

### Quick CLI Setup (If MCP Server Is Not Yet Attached)
- **Claude Code:** `claude mcp add --transport http sezexplorer https://sezexplorer.org/api/mcp`
- **Gemini CLI / Antigravity:** `gemini extensions install https://github.com/Yaschin/sezexplorer-open-data`

## Available Read-Only MCP Tools

1. `search_zones_with_provenance` — Filter zones by country (`ISO-2`), regime type, keyword, or benchmark cohort (`gold_50`, `golden_1000`).
2. `get_zone_dossier_with_provenance` — Fetch one zone's seven-metric statutory summary with per-field provenance tiers and source citations.
3. `get_state_of_sezs_summary` — Retrieve the dated *State of the World's SEZs* global taxonomy, regional distribution, and Pillar Two summary.
4. `list_sector_and_policy_deepdives` — Inspect enacted-rule findings across Gulf/Saudi SEZs, Post-Pillar Two survival, US FTZs, ASEAN/India China+1, Americas Nearshore, EV/Battery, EU CBAM, Ports, IFCs, and Data Centres.
5. `search_corporate_footprints` — Search verified multinational enterprise sites and primary-filing CapEx commitments inside SEZs.
6. `get_company_dossier` — Retrieve a 360° Corporate SEZ Dossier (sites, SPVs, facility roles, disclosed CapEx vs. grounded E1/E2 estimates, Pillar Two exposure, co-located peers).
7. `query_data_centre_zones` — Search economic zones hosting verified data-centre campuses (`>=10 MW` IT load peer benchmark).
8. `search_zonewiki_encyclopedia` — Look up statutory definitions and legal concept comparisons in ZoneWiki.

## Citation & Honesty Protocol

- Always state each metric's provenance tier (`Official`, `Published`, `Country Proxy`, `Estimate`, or `no_data`).
- Never fabricate missing numbers when `no_data` is returned.
- Always link the canonical `https://sezexplorer.org` URL returned by the tool.
