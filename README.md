# SEZ Explorer — Open Benchmark Datasets & Provenance-Locked AI Connectors

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-14b8a6.svg)](https://creativecommons.org/licenses/by/4.0/)
[![MCP Protocol](https://img.shields.io/badge/MCP-2025--06--18_Streamable_HTTP-0a1628?labelColor=14b8a6)](https://sezexplorer.org/.well-known/mcp.json)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-0a1628)](https://sezexplorer.org/openapi.json)
[![Live Platform](https://img.shields.io/badge/Platform-sezexplorer.org-0a1628)](https://sezexplorer.org)

Official open-data benchmark companion and AI agent connector repository for **[SEZ Explorer](https://sezexplorer.org)** — the independent global intelligence platform for Special Economic Zones (SEZs), Free Trade Zones, multinational corporate zone footprints, footprint-verified data-centre corridors, and OECD Pillar Two 15% minimum-tax exposure.

- **Interactive Connect, Cite & Embed Hub:** [https://sezexplorer.org/connect](https://sezexplorer.org/connect)
- **Annual Empirical Report:** [State of the World's Special Economic Zones 2026](https://sezexplorer.org/intelligence/state-of-sezs/2026)
- **Methodology & 5-Tier Provenance Rubric:** [https://sezexplorer.org/methodology](https://sezexplorer.org/methodology)
- **Zone Authority Free Statutory Attestation:** [https://sezexplorer.org/for-zone-authorities](https://sezexplorer.org/for-zone-authorities)

---

## 1. Connect SEZ Explorer to Your AI Assistant (Zero-Auth Public Research Tier)

SEZ Explorer exposes **8 read-only, provenance-locked tools** over Model Context Protocol (`POST https://sezexplorer.org/api/mcp`) and OpenAPI 3.1 (`https://sezexplorer.org/openapi.json`). Every scalar zone figure carries its recorded 5-tier provenance rank (`official`, `published`, `country_fallback`, `ai_estimated`, `no_data`) and primary citation URL.

### Anthropic Claude (Claude.ai, Claude Desktop & Claude Code)
- **Claude Web / Desktop:** Open **Settings → Connectors → Add Custom Connector** and paste `https://sezexplorer.org/api/mcp`
- **Claude Code CLI:**
  ```bash
  claude mcp add --transport http sezexplorer https://sezexplorer.org/api/mcp
  ```

### Google Gemini CLI, Antigravity & Google Cloud Gemini Enterprise
- **Gemini CLI & Antigravity:**
  ```bash
  gemini extensions install https://github.com/Yaschin/sezexplorer-open-data
  ```
- **Google Cloud Gemini Enterprise:** Add `https://sezexplorer.org/api/mcp` under **Gemini Enterprise → Connectors → Custom MCP Server Data Store**.

### OpenAI ChatGPT, Custom GPTs & Codex
- **Custom GPT Actions:** Import from URL → `https://sezexplorer.org/openapi.json`
- **ChatGPT Business / Pro & Codex Custom MCP:** Connect Streamable HTTP URL `https://sezexplorer.org/api/mcp`

### Microsoft 365 Copilot & Copilot Studio
- Attach `https://sezexplorer.org/api/mcp` as a federated Remote MCP Server in Copilot Studio, or use [`copilot/declarativeAgent.json`](./copilot/declarativeAgent.json).

### Universal Agent Skill (Cursor, Gemini, Antigravity, Claude Code, Codex)
```bash
npx skills add Yaschin/sezexplorer-open-data
```

### The 8 Live Read-Only MCP Tools (`POST https://sezexplorer.org/api/mcp`)
| Tool | Purpose |
| --- | --- |
| `search_zones_with_provenance` | Search & filter seven-metric zone statutory summaries by country (`ISO-2`), regime type, keyword, or benchmark cohort (`gold_50`, `golden_1000`). |
| `get_zone_dossier_with_provenance` | Retrieve one zone's seven-metric statutory summary with per-field provenance tiers and citations. |
| `get_state_of_sezs_summary` | Retrieve the dated annual *State of the World's SEZs* regional, taxonomy, and Pillar Two summary. |
| `list_sector_and_policy_deepdives` | Inspect enacted-rule findings across 11 flagship Deepdives (Gulf/Saudi SEZs, Pillar Two, US FTZs, China+1, Nearshore, EV/Battery, EU CBAM, Ports, IFCs, Data Centres). |
| `search_corporate_footprints` | Search verified multinational operating sites and primary-filing CapEx commitments inside SEZs. |
| `get_company_dossier` | Retrieve a 360° Corporate SEZ Dossier (host zones, local SPVs, facility roles, disclosed CapEx vs. grounded E1/E2 estimates, co-located peers). |
| `query_data_centre_zones` | Search footprint-verified Special Economic Zones hosting data-centre campuses (`>=10 MW` IT load peer benchmark). |
| `search_zonewiki_encyclopedia` | Search ZoneWiki and statutory glossary definitions and regime comparisons. |

---

## 2. Open `CC-BY-4.0` Benchmark Datasets (`./data/`)

> **Data Scope Notice:** To support reproducible academic citation, Google Dataset Search indexing, and open policy benchmarking while protecting full operational platform rights, this repository publishes a **curated summary benchmark subset** under `CC-BY-4.0`. Live full-catalogue search, interactive comparison workbenches, and enterprise licensing live on [https://sezexplorer.org](https://sezexplorer.org) and [https://sezexplorer.org/data-licensing](https://sezexplorer.org/data-licensing).

| File | Coverage |
| --- | --- |
| [`data/gold-standard-50-benchmark-index.csv`](./data/gold-standard-50-benchmark-index.csv) | 50 flagship benchmark Special Economic Zones & Free Zones across global trade corridors with canonical `sezexplorer.org` dossier URLs. |
| [`data/oecd-pillar-two-qdmtt-enactment-2026-q2.csv`](./data/oecd-pillar-two-qdmtt-enactment-2026-q2.csv) | 197-jurisdiction specialist-reviewed statutory enactment table for OECD Pillar Two 15% Qualified Domestic Minimum Top-up Tax (QDMTT). |
| [`data/state-of-sezs-2026-regional-distribution.csv`](./data/state-of-sezs-2026-regional-distribution.csv) | Global Special Economic Zone census distribution by world region. |
| [`data/state-of-sezs-2026-zone-type-taxonomy.csv`](./data/state-of-sezs-2026-zone-type-taxonomy.csv) | Global distribution across UNCTAD-aligned zone regime types. |
| [`data/state-of-sezs-2026-top-national-programmes.csv`](./data/state-of-sezs-2026-top-national-programmes.csv) | Top 20 host jurisdictions by catalogued economic zone programme scale. |

See [`SPECIFICATION.md`](./SPECIFICATION.md) for **The Open Zone Provenance Specification (OZPS) v1.0** and [`notebooks/explore_global_sez_benchmarks_2026.ipynb`](./notebooks/explore_global_sez_benchmarks_2026.ipynb) for a quick-start Python exploration notebook.

---

## 3. How to Cite

```bibtex
@misc{mohabir_2026_sezexplorer,
  author       = {Mohabir, Yaschin},
  title        = {{State of the World's Special Economic Zones 2026: Global Taxonomy, Gold-50 Benchmark Index & OECD Pillar Two QDMTT Dataset}},
  year         = {2026},
  publisher    = {SEZ Explorer},
  howpublished = {\url{https://sezexplorer.org/intelligence/state-of-sezs/2026}},
  note         = {Open CC-BY-4.0 benchmark repository: \url{https://github.com/Yaschin/sezexplorer-open-data}}
}
```
