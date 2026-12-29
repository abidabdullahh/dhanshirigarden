/**
 * Build-time static HTML prerender & sitemap generator (REDESIGN.md §4 & §10).
 * Runs after `vite build`: emits route-specific static HTML with real SSR markup,
 * <html lang>, <title>, meta description, canonical, hreflang, Open Graph, and JSON-LD.
 */
import { createServer } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const DIST = join(process.cwd(), 'dist')
const TEMPLATE = readFileSync(join(DIST, 'index.html'), 'utf8')

const escapeAttr = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

function injectMeta(template, { lang, meta, bodyHtml }) {
  let html = template
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  )
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${meta.canonical}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="bn" href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="bn" href="${meta.bnUrl}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="en" href="${meta.enUrl}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="x-default" href="${meta.bnUrl}" />`,
  )
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${meta.canonical}" />`,
  )
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
  )
  html = html.replace(
    /<meta property="og:locale" content="[^"]*"\s*\/?>/,
    `<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'bn_BD'}" />`,
  )
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
  )
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  )

  // Replace existing JSON-LD blocks with route-specific structured data
  html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
  const jsonLd = meta.schemas
    .map((s) => `    <script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n')
  html = html.replace('</head>', `${jsonLd}\n  </head>`)

  // Inject SSR HTML into #root
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`)
  return html
}

function outputPathFor(pathname) {
  if (pathname === '/') return join(DIST, 'index.html')
  const clean = pathname.replace(/^\/+|\/+$/g, '')
  return join(DIST, clean, 'index.html')
}

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { getPrerenderRoutes, getRouteMeta, SITE_URL } = await server.ssrLoadModule('/src/lib/seo.js')
  const Home = (await server.ssrLoadModule('/src/pages/RedesignHomePage.jsx')).default
  const Services = (await server.ssrLoadModule('/src/pages/RedesignServicesPage.jsx')).default
  const ServiceDetail = (await server.ssrLoadModule('/src/pages/RedesignServiceDetailPage.jsx')).default
  const About = (await server.ssrLoadModule('/src/pages/RedesignAboutPage.jsx')).default
  const Contact = (await server.ssrLoadModule('/src/pages/RedesignContactPage.jsx')).default
  const Projects = (await server.ssrLoadModule('/src/pages/RedesignProjectsPage.jsx')).default
  const Gallery = (await server.ssrLoadModule('/src/pages/RedesignGalleryPage.jsx')).default
  const Blog = (await server.ssrLoadModule('/src/pages/RedesignBlogPage.jsx')).default
  const Privacy = (await server.ssrLoadModule('/src/pages/RedesignPrivacyPage.jsx')).default
  const NotFound = (await server.ssrLoadModule('/src/pages/RedesignNotFoundPage.jsx')).default

  const routes = getPrerenderRoutes()
  const sitemapUrls = []

  for (const { pathname, lang } of routes) {
    const clean = pathname === '/en' || pathname === '/en/' ? '/' : pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '') || '/'
    let element
    if (clean === '/') element = React.createElement(Home, { lang })
    else if (clean === '/services') element = React.createElement(Services, { lang })
    else if (clean.startsWith('/services/')) element = React.createElement(ServiceDetail, { slug: clean.slice(10), lang })
    else if (clean === '/about') element = React.createElement(About, { lang })
    else if (clean === '/contact') element = React.createElement(Contact, { lang })
    else if (clean === '/projects') element = React.createElement(Projects, { lang })
    else if (clean.startsWith('/projects/')) element = React.createElement(Projects, { slug: clean.slice(10), lang })
    else if (clean === '/gallery') element = React.createElement(Gallery, { lang })
    else if (clean === '/blog') element = React.createElement(Blog, { lang })
    else if (clean.startsWith('/blog/')) element = React.createElement(Blog, { slug: clean.slice(6), lang })
    else if (clean === '/privacy') element = React.createElement(Privacy, { lang })
    else element = React.createElement(NotFound, { lang })

    const meta = getRouteMeta(pathname, lang)
    const bodyHtml = renderToStaticMarkup(element)
    const outFile = outputPathFor(pathname)
    mkdirSync(dirname(outFile), { recursive: true })
    writeFileSync(outFile, injectMeta(TEMPLATE, { lang, meta, bodyHtml }), 'utf8')
    sitemapUrls.push({ loc: meta.canonical, bnUrl: meta.bnUrl, enUrl: meta.enUrl })
  }

  // Generate sitemap.xml with hreflang alternates
  const today = new Date().toISOString().slice(0, 10)
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="bn" href="${u.bnUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${u.enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${u.bnUrl}" />
  </url>`,
  )
  .join('\n')}
</urlset>
`
  writeFileSync(join(DIST, 'sitemap.xml'), sitemapXml, 'utf8')
  writeFileSync(join(process.cwd(), 'public/sitemap.xml'), sitemapXml, 'utf8')
  console.log(`Prerendered ${routes.length} static HTML pages and updated sitemap.xml (${SITE_URL}).`)
} finally {
  await server.close()
}
