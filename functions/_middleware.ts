interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const VERIFY_PATH = "/google6652afded6cf45ce.html";
const VERIFY_BODY = "google-site-verification: google6652afded6cf45ce.html";
const APEX = "https://hmarttraders.uk";
const PAGES_HOST = "hmarttraders-uk.pages.dev";

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, next } = context;
  const url = new URL(request.url);
  const host = url.hostname;

  // 1. Redirect any Pages hostname (production alias + deployment-specific) to the apex, 301, preserving path + query.
  if (host === PAGES_HOST || host.endsWith("." + PAGES_HOST)) {
    return Response.redirect(APEX + url.pathname + url.search, 301);
  }

  // 2. Serve the Google verification file directly (bypass clean-URL .html -> extensionless 308) for this exact path only.
  if (url.pathname === VERIFY_PATH) {
    return new Response(VERIFY_BODY, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  // 3. Everything else: normal static asset / SPA handling.
  return next();
}