import "@tanstack/react-start/server-only";

const SANITY_PROJECT_ID = "8cicukl5";
const SANITY_DATASET = "production";
const SANITY_API_VERSION = "2026-11-13";

const SANITY_ENDPOINT =
  `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/` +
  `v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`;

type QueryParameter = string | number | boolean | null;

type QueryParameters = Record<string, QueryParameter>;

export const contentProjection = `"content": coalesce(content[]{
  _key, "type": _type, text, level, items, code, language, headers,
  "rows": rows[].cells, "src": asset->url, alt
}, [])`;

export async function fetchPublished<T>(query: string, params: QueryParameters = {}): Promise<T[]> {
  const endpoint = new URL(SANITY_ENDPOINT);

  endpoint.searchParams.set("query", query);
  endpoint.searchParams.set("perspective", "published");

  for (const [name, value] of Object.entries(params)) {
    endpoint.searchParams.set(`$${name}`, JSON.stringify(value));
  }

  const response = await fetch(endpoint, {
    signal: AbortSignal.timeout(5000),
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Sanity returned HTTP ${response.status}`);
  }

  const payload: unknown = await response.json();

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("result" in payload) ||
    !Array.isArray(payload.result)
  ) {
    throw new Error("Invalid Sanity response structure");
  }

  // Content types correspond to the caller's GROQ projection.
  return payload.result as T[];
}
