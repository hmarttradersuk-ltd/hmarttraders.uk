import {
  getSeoMetadataForRoute,
  resolveRouteFromLocation,
  type RouteSeoMetadata,
} from '../src/data/seoRoutes';

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const VERIFY_PATH = '/google6652afded6cf45ce.html';
const VERIFY_BODY = 'google-site-verification: google6652afded6cf45ce.html';
const APEX = 'https://hmarttraders.uk';
const PAGES_HOST = 'hmarttraders-uk.pages.dev';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function upsertMeta(html: string, attr: 'name' | 'property', value: string, content: string): string {
  const tag = `<meta ${attr}="${value}" content="${escapeHtml(content)}">`;
  const re = new RegExp(`<meta\\s+${attr}=["']${value}["'][^>]*>`, 'i');
  if (re.test(html)) {
    return html.replace(re, tag);
  }
  return html.replace(/<\/head>/i, `  ${tag}\n  </head>`);
}

/**
 * Rewrite the managed <head> tags of the SPA shell so the initial HTML
 * response (before any JavaScript runs) carries route-specific metadata.
 */
function renderRouteHead(html: string, seo: RouteSeoMetadata, isNotFound: boolean): string {
  const robots = isNotFound ? 'noindex, follow' : seo.robots;
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  out = upsertMeta(out, 'name', 'description', seo.description);
  out = upsertMeta(out, 'name', 'robots', robots);
  out = upsertMeta(out, 'property', 'og:type', seo.ogType);
  out = upsertMeta(out, 'property', 'og:url', seo.canonicalUrl);
  out = upsertMeta(out, 'property', 'og:title', seo.title);
  out = upsertMeta(out, 'property', 'og:description', seo.description);
  out = upsertMeta(out, 'name', 'twitter:url', seo.canonicalUrl);
  out = upsertMeta(out, 'name', 'twitter:title', seo.title);
  out = upsertMeta(out, 'name', 'twitter:description', seo.description);

  out = out.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}">`,
  );

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd });
  out = out.replace(
    /(<script\b[^>]*id=["']hmart-structured-data["'][^>]*>)[\s\S]*?(<\/script>)/i,
    `$1\n${jsonLd}\n$2`,
  );

  return out;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, next } = context;
  const url = new URL(request.url);
  const host = url.hostname;

  // 1. Redirect any Pages hostname (production alias + deployment-specific) to the apex, 301, preserving path + query.
  if (host === PAGES_HOST || host.endsWith('.' + PAGES_HOST)) {
    return Response.redirect(APEX + url.pathname + url.search, 301);
  }

  // 2. Serve the Google verification file directly (bypass clean-URL .html -> extensionless 308) for this exact path only.
  if (url.pathname === VERIFY_PATH) {
    return new Response(VERIFY_BODY, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  }

  const method = request.method.toUpperCase();

  // 3. Server-deliver per-route metadata + genuine 404 for HTML document requests.
  //    Only extensionless, non-API GET/HEAD paths are treated as SPA routes; assets
  //    (hashed filenames, /assets/*, llms.txt, robots.txt, sitemap.xml, icons) are untouched.
  if (method === 'GET' || method === 'HEAD') {
    const lastSegment = url.pathname.split('/').filter(Boolean).pop() ?? '';
    const hasExtension = lastSegment.includes('.');
    const isApi = url.pathname === '/api' || url.pathname.startsWith('/api/');

    if (!hasExtension && !isApi) {
      const route = resolveRouteFromLocation(url.pathname, '');
      const seo = getSeoMetadataForRoute(route);
      const isNotFound = route.kind === 'not-found';

      const assetResponse = await next();
      const shell = await assetResponse.text();
      const body = renderRouteHead(shell, seo, isNotFound);

      const headers = new Headers(assetResponse.headers);
      headers.set('content-type', 'text/html; charset=utf-8');
      headers.delete('content-length');
      if (isNotFound) {
        headers.set('cache-control', 'no-store');
      }

      return new Response(method === 'HEAD' ? null : body, {
        status: isNotFound ? 404 : 200,
        headers,
      });
    }
  }

  // 4. Everything else: normal static asset / SPA handling.
  return next();
}