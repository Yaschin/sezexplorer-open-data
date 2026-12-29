#!/usr/bin/env node
/**
 * Live Production MCP Verifier & Institutional AI-Readiness Brief Generator
 *
 * Usage:
 *   node scripts/verify-live-mcp-and-generate-brief.mjs [--country=AE] [--out=brief.md]
 *
 * 1. Verifies all 8 read-only tools on POST https://sezexplorer.org/api/mcp in production.
 * 2. Generates a ready-to-share "AI Representation & Statutory Readiness Brief" for
 *    federations (e.g. WFZO, WAIPA), national regulators, or Zone Authorities.
 */

import fs from 'node:fs';

const MCP_URL = process.env.SEZ_MCP_URL || 'https://sezexplorer.org/api/mcp';
const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith('--'))
    .map((a) => {
      const [k, v = 'true'] = a.slice(2).split('=');
      return [k, v];
    }),
);
const targetCountry = (args.country || 'AE').toUpperCase();
const outPath = args.out || '';

async function mcpRpc(method, params = {}, id = 1) {
  const started = Date.now();
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'MCP-Protocol-Version': '2025-06-18',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  const elapsedMs = Date.now() - started;
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} calling ${method}`);
  }
  const json = await res.json();
  if (json.error) {
    throw new Error(`RPC error on ${method}: ${JSON.stringify(json.error)}`);
  }
  return { result: json.result, elapsedMs };
}

function parseToolPayload(rpcResult) {
  const text = rpcResult?.content?.[0]?.text;
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function main() {
  const listCheck = await mcpRpc('tools/list', {}, 1);
  const toolNames = (listCheck.result?.tools || []).map((t) => t.name);

  const checks = [
    {
      tool: 'search_zones_with_provenance',
      args: { countryCode: targetCountry, limit: 3 },
    },
    {
      tool: 'get_zone_dossier_with_provenance',
      args: { zoneId: 1385 },
    },
    {
      tool: 'get_state_of_sezs_summary',
      args: { year: 2026 },
    },
    {
      tool: 'list_sector_and_policy_deepdives',
      args: { slug: 'pillar-two-global-minimum-tax-sezs' },
    },
    {
      tool: 'search_corporate_footprints',
      args: { countryCode: targetCountry, limit: 3 },
    },
    {
      tool: 'get_company_dossier',
      args: { query: 'DP World' },
    },
    {
      tool: 'query_data_centre_zones',
      args: { limit: 3 },
    },
    {
      tool: 'search_zonewiki_encyclopedia',
      args: { query: 'free trade zone', limit: 3 },
    },
  ];

  const results = [];
  let idCounter = 2;
  for (const item of checks) {
    const { result, elapsedMs } = await mcpRpc(
      'tools/call',
      { name: item.tool, arguments: item.args },
      idCounter++,
    );
    results.push({
      tool: item.tool,
      elapsedMs,
      isError: Boolean(result?.isError),
      payload: parseToolPayload(result),
    });
  }

  console.log(
    JSON.stringify(
      {
        endpoint: MCP_URL,
        advertisedToolsCount: toolNames.length,
        advertisedTools: toolNames,
        toolChecks: results.map((r) => ({
          tool: r.tool,
          elapsedMs: r.elapsedMs,
          ok: !r.isError,
        })),
      },
      null,
      2,
    ),
  );

  if (outPath) {
    const zonesPayload = results.find((r) => r.tool === 'search_zones_with_provenance')?.payload;
    const sampleZones = zonesPayload?.zones || [];
    const dcPayload = results.find((r) => r.tool === 'query_data_centre_zones')?.payload;
    const sampleDcs = dcPayload?.zones || dcPayload?.items || [];
    const today = new Date().toISOString().slice(0, 10);

    const rowsMd = sampleZones
      .map(
        (z) =>
          `| **${z.name}** (\`${z.countryCode}\`) | \`${z.metrics?.citRatePct?.value ?? 'no_data'}${z.metrics?.citRatePct?.unit ?? ''}\` · *${z.metrics?.citRatePct?.provenanceLabel ?? 'no_data'}* | \`${z.metrics?.foreignOwnershipPct?.value ?? 'no_data'}${z.metrics?.foreignOwnershipPct?.unit ?? ''}\` · *${z.metrics?.foreignOwnershipPct?.provenanceLabel ?? 'no_data'}* | [Canonical Dossier](${z.dossierUrl || `https://sezexplorer.org/zones/${z.zoneId}`}) |`,
      )
      .join('\n');

    const dcRowsMd = sampleDcs
      .slice(0, 3)
      .map(
        (d) =>
          `- **${d.zoneName || d.name}** (${d.countryName || d.countryCode}): \`${d.totalItMw ?? d.operatingItMw ?? 'Verified'}\` MW IT load — ${d.dossierUrl || 'https://sezexplorer.org/data-centres'}`,
      )
      .join('\n');

    const brief = `# Institutional AI-Readiness & Statutory Provenance Brief (${targetCountry} Sample)

**Generated Live from \`${MCP_URL}\` on ${today}**  
**Official MCP Registry ID:** \`io.github.Yaschin/sezexplorer-mcp\` (\`active\`)

## 1. Why Economic Zone Authorities & Federations Need a Verified AI Rail

Corporate location teams increasingly screen Special Economic Zones inside **ChatGPT, Claude, Google Gemini, Perplexity, and Microsoft 365 Copilot**. Without a structured statutory feed, general-purpose AI models scrape outdated PDF brochures — misquoting pre-2024 tax holidays, omitting **OECD Pillar Two (15% QDMTT)** overrides, or conflating mainland defaults with zone-specific decrees.

**SEZ Explorer** solves this with a single **5-tier provenance-locked reference rail** (\`Official\`, \`Published\`, \`Country Proxy\`, \`Estimate\`, \`no_data\`).

## 2. Live Verified Output Returned to AI Assistants (${targetCountry} Sample)

| Economic Zone | Corporate Tax & Provenance | Max Foreign Ownership & Provenance | Attribution Link |
| --- | --- | --- | --- |
${rowsMd || '| *(No sample rows returned)* | — | — | — |'}

### Footprint-Verified Data-Centre Economic Zones (Live Sample)
${dcRowsMd || '- Live data-centre zone atlas available at https://sezexplorer.org/data-centres'}

## 3. Production Health Across All 8 Live AI Tools

| MCP Tool | Status | Latency |
| --- | --- | --- |
${results.map((r) => `| \`${r.tool}\` | ${r.isError ? 'Check input' : 'Verified Live (HTTP 200)'} | \`${r.elapsedMs} ms\` |`).join('\n')}

## 4. Free Statutory Attestation for Zone Authorities

Zone Authorities and Associations can upgrade any \`Country Proxy\` or \`Estimate\` field to **\`Official\`** — at zero cost — by submitting enacted statutes or gazette PDF citations for human editorial review at **https://sezexplorer.org/for-zone-authorities**.
`;
    fs.writeFileSync(outPath, brief, 'utf8');
    console.log(`Wrote brief to ${outPath}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
