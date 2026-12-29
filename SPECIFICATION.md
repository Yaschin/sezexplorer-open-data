# The Open Zone Provenance Specification (OZPS) v1.0

**Published by:** SEZ Explorer (`https://sezexplorer.org`)  
**Version:** `1.0.0` (December 2026)  
**License:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`)

## 1. Problem Statement

Corporate site-selection teams, trade economists, journalists, and AI assistants routinely misinterpret Special Economic Zone (SEZ) fiscal and regulatory terms because public marketing brochures conflate:
1. Enacted zone-specific legislation vs. mainland/national statutory defaults;
2. Headline income-tax holidays vs. qualifying-activity, economic-substance, and **OECD Pillar Two 15% Qualified Domestic Minimum Top-up Tax (QDMTT)** overrides; and
3. Unpublished disclosures vs. numeric zero (`0`).

The **Open Zone Provenance Specification (OZPS)** defines the wire contract used by SEZ Explorer's Model Context Protocol (`POST https://sezexplorer.org/api/mcp`) and OpenAPI (`https://sezexplorer.org/openapi.json`) surfaces so human researchers and AI agents never present an unverified figure as enacted law.

---

## 2. Five-Tier Field Provenance Taxonomy

Every scalar metric returned for an economic zone MUST carry an immutable provenance envelope:

```json
{
  "value": 0,
  "unit": "%",
  "provenanceTier": "official",
  "provenanceLabel": "Official",
  "citationUrl": "https://mof.gov.ae/corporate-tax/#page=14"
}
```

| Tier Code | Human Label | Evidentiary Standard | AI Agent Reporting Rule |
| --- | --- | --- | --- |
| `official` | **Official** | Enacted national/subnational statute, official government gazette, regulatory decree, or verified zone-authority schedule (ideally pinned to PDF `#page=` and clause). | May cite as recorded statutory/authority value with qualifying-activity caveat. |
| `published` | **Published** | Peer-reviewed academic study, multilateral agency census (UNCTAD, World Bank, OECD), or audited public corporate filing. | Must cite as published secondary literature or multilateral benchmark. |
| `country_fallback` | **Country Proxy** | Jurisdiction-wide statutory baseline used as context where a zone-specific override is not separately published. | **MUST NOT** describe as a zone-specific statutory grant; must label as a national benchmark/proxy. |
| `ai_estimated` | **Estimate** | Grounded physical-anchor or model estimate derived from auditable inputs. | Must explicitly badge as a modelled/estimated figure. |
| `no_data` | **Not recorded** | Unpublished, withheld, or unverified value (`"value": null`). | **MUST NOT** interpolate, guess, or coerce `null` to `0`. State honestly that the metric is not recorded. |

---

## 3. Authority Attestation & Independence Firewall

1. **Evidence-Only Upgrades:** Upgrading a field to `official` requires documentary statutory or authority evidence reviewed by human editors (`https://sezexplorer.org/for-zone-authorities`) and cannot be purchased commercially.
2. **OECD Pillar Two Separation:** Whenever reporting corporate income tax rates below 15% or multi-year income-tax holidays, tools and AI agents SHOULD surface the host jurisdiction's enacted QDMTT posture (`data/oecd-pillar-two-qdmtt-enactment-2026-q2.csv` / `https://sezexplorer.org/pillar-two`) for in-scope multinational groups (`EUR 750m+` consolidated revenue).
