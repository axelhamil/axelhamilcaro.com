import { MCP, SITE_URL } from "@/app/_config/site.constants";
import {
  MCP_AI_CATALOG_TYPE,
  MCP_CATALOG_IDENTIFIER,
  MCP_SERVER_CARD_DESCRIPTION,
  MCP_SERVER_CARD_SCHEMA,
  MCP_SERVER_CARD_TYPE,
  MCP_SERVER_DESCRIPTION,
  MCP_SERVER_NAME,
  MCP_SERVER_VERSION,
} from "./mcp.constants";

export const MCP_PROTOCOL_VERSIONS = [
  "2024-11-05",
  "2025-03-26",
  "2025-06-18",
  "2025-11-25",
  "2026-07-28",
] as const;

export function getMcpCorsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name, Last-Event-ID, If-None-Match",
    "Access-Control-Expose-Headers":
      "ETag, Allow, Link, MCP-Protocol-Version, Mcp-Session-Id",
    "Access-Control-Max-Age": "86400",
  };
}

export function getDiscoveryHeaders(contentType = "application/json") {
  return {
    "Content-Type": `${contentType}; charset=utf-8`,
    "Cache-Control": "public, max-age=3600",
    ...getMcpCorsHeaders(),
  };
}

export function getServerManifest() {
  return {
    $schema:
      "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: MCP_SERVER_NAME,
    title: "Axel Hamilcaro",
    description: MCP_SERVER_DESCRIPTION,
    version: MCP_SERVER_VERSION,
    websiteUrl: SITE_URL,
    remotes: [
      {
        type: "streamable-http",
        url: MCP.url,
      },
    ],
  };
}

export function getMcpCatalog() {
  return {
    specVersion: "draft",
    entries: [
      {
        identifier: MCP_CATALOG_IDENTIFIER,
        displayName: "Axel Hamilcaro",
        mediaType: MCP_SERVER_CARD_TYPE,
        url: MCP.serverCardUrl,
      },
    ],
    servers: [{ url: MCP.serverCardUrl }],
  };
}

export function getAiCatalog() {
  return {
    specVersion: "1.0",
    entries: [
      {
        identifier: MCP_CATALOG_IDENTIFIER,
        displayName: "Axel Hamilcaro",
        description: MCP_SERVER_DESCRIPTION,
        type: MCP_SERVER_CARD_TYPE,
        url: MCP.serverCardUrl,
        representativeQueries: [
          "who is Axel Hamilcaro",
          "what is Axel Hamilcaro building",
          "what stack does Axel Hamilcaro work with",
          "estimate a software project with Axel Hamilcaro",
          "does Axel Hamilcaro take freelance projects",
        ],
      },
    ],
  };
}

export function getServerCard() {
  return {
    $schema: MCP_SERVER_CARD_SCHEMA,
    name: MCP_SERVER_NAME,
    title: "Axel Hamilcaro",
    version: MCP_SERVER_VERSION,
    description: MCP_SERVER_CARD_DESCRIPTION,
    websiteUrl: SITE_URL,
    remotes: [
      {
        type: "streamable-http",
        url: MCP.url,
        supportedProtocolVersions: [...MCP_PROTOCOL_VERSIONS],
      },
    ],
  };
}

export function getMcpGetDiscoveryBody() {
  return {
    ...getServerManifest(),
    protocolVersions: [...MCP_PROTOCOL_VERSIONS],
    message:
      "POST Streamable HTTP, ce n'est pas une page. Client 2026-07-28: server/discover plus le header MCP-Protocol-Version. Client plus ancien: JSON-RPC initialize, de 2024-11-05 à 2025-11-25.",
  };
}

export function getMcpGetDiscoveryHeaders() {
  return {
    ...getDiscoveryHeaders(),
    Allow: "POST",
    "X-Robots-Tag": "noindex, nofollow",
    Link: [
      `<${MCP.aiCatalogUrl}>; rel="alternate"; type="${MCP_AI_CATALOG_TYPE}"`,
      `<${MCP.serverCardUrl}>; rel="alternate"; type="${MCP_SERVER_CARD_TYPE}"`,
      `<${MCP.manifestUrl}>; rel="alternate"; type="application/json"`,
      `<${MCP.llmsUrl}>; rel="alternate"; type="text/plain"`,
    ].join(", "),
  };
}
