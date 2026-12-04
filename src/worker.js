// Runs in front of the static assets in /public (see wrangler.jsonc).
//  - www.markyy.dev/*            → 301 to https://markyy.dev/* (one canonical address)
//  - <anything>.markyy.dev/*     → the 404 page, with a real 404 status (fonts/icons still load so it renders properly)
//  - markyy.dev/<unknown path>   → the 404 page too (assets.not_found_handling = "404-page")
//  - everything else             → the normal static file

const APEX = "markyy.dev";
const SHARED = ["/fonts/", "/assets/"]; // files the 404 page itself needs, on any host

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (host === "www." + APEX) {
      url.hostname = APEX;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (host.endsWith("." + APEX) && !SHARED.some((p) => url.pathname.startsWith(p))) {
      return notFound(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};

async function notFound(request, env) {
  const page = await env.ASSETS.fetch(new Request(new URL("/404", `https://${APEX}`), { method: "GET" }));
  const headers = new Headers(page.headers);
  headers.set("Cache-Control", "no-store");
  return new Response(request.method === "HEAD" ? null : page.body, { status: 404, headers });
}
