import { describe, expect, it } from "vitest";
import { applySecurityHeaders } from "@/lib/security-headers";

describe("applySecurityHeaders", () => {
  it("applies the expected security policies", () => {
    const response = applySecurityHeaders(new Response("OK"));

    expect(response.headers.get("x-content-type-options")).toBe("nosniff");

    expect(response.headers.get("x-frame-options")).toBe("DENY");

    expect(response.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");

    expect(response.headers.get("permissions-policy")).toContain("camera=()");

    expect(response.headers.get("cross-origin-opener-policy")).toBe("same-origin");
  });

  it("preserves existing response headers", () => {
    const response = applySecurityHeaders(
      new Response("<urlset />", {
        headers: {
          "content-type": "application/xml",
          "cache-control": "public, max-age=300",
        },
      }),
    );

    expect(response.headers.get("content-type")).toBe("application/xml");

    expect(response.headers.get("cache-control")).toBe("public, max-age=300");
  });

  it.each([200, 404, 500, 503])("preserves HTTP status %i and response body", async (status) => {
    const response = applySecurityHeaders(new Response("Test response", { status }));

    expect(response.status).toBe(status);
    expect(await response.text()).toBe("Test response");
  });

  it("preserves redirect destinations", () => {
    const response = applySecurityHeaders(Response.redirect("https://example.com/", 307));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://example.com/");
  });

  it("preserves responses without a body", async () => {
    const response = applySecurityHeaders(new Response(null, { status: 204 }));

    expect(response.status).toBe(204);
    expect(await response.text()).toBe("");
  });

  it("prevents caching of HTML responses containing CSP", () => {
    const response = applySecurityHeaders(
      new Response("Test HTML", {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "content-security-policy": "default-src 'self'",
          "cache-control": "public, max-age=300",
        },
      }),
    );

    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });
});
