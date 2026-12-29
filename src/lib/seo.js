import { copy } from '../../content/copy.js'
import siteConfig from '../../content/site.json'
import projectsData from '../../content/projects.json'

export const SITE_URL = 'https://www.dhanshirigarden.com'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/redesign/hero-rooftop-daylight.jpg`

const truncateDesc = (text = '', max = 155) => {
  const clean = String(text).replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).trimEnd()}…`
}

const BUSINESS_IDS = {
  dhaka: `${SITE_URL}/#dhaka-office`,
  naogaon: `${SITE_URL}/#naogaon-nursery`,
}

export function buildBaseBusinessSchemas() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LandscapingBusiness',
      '@id': BUSINESS_IDS.dhaka,
      name: 'ধানসিঁড়ি গার্ডেন (Dhanshiri Garden) — Dhaka',
      url: SITE_URL,
      telephone: [siteConfig.phonePrimary, siteConfig.phoneSecondary],
      email: siteConfig.email,
      image: DEFAULT_OG_IMAGE,
      areaServed: ['Dhaka', 'Naogaon', 'Bangladesh'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ka-26/1, Mohakhali',
        addressLocality: 'Dhaka',
        postalCode: '1212',
        addressCountry: 'BD',
      },
      sameAs: Object.values(siteConfig.social || {}).filter(Boolean),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LandscapingBusiness',
      '@id': BUSINESS_IDS.naogaon,
      name: 'ধানসিঁড়ি গার্ডেন (Dhanshiri Garden) — Naogaon Nursery',
      url: SITE_URL,
      telephone: [siteConfig.phonePrimary, siteConfig.phoneSecondary],
      email: siteConfig.email,
      image: DEFAULT_OG_IMAGE,
      areaServed: ['Naogaon', 'Dhaka', 'Bangladesh'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sultanpur, Pandit Para, Naogaon Sadar',
        addressLocality: 'Naogaon',
        postalCode: '6500',
        addressCountry: 'BD',
      },
      sameAs: Object.values(siteConfig.social || {}).filter(Boolean),
    },
  ]
}

function buildBreadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function getRouteMeta(pathname = '/', lang = 'bn') {
  const c = lang === 'en' ? copy.en : copy.bn
  const clean = pathname === '/en' ? '/' : pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  const prefix = lang === 'en' ? '/en' : ''
  const bnUrl = `${SITE_URL}${clean}`
  const enUrl = `${SITE_URL}${clean === '/' ? '/en/' : `/en${clean}`}`
  const canonical = lang === 'en' ? enUrl : bnUrl

  const homeCrumb = { name: c.brand.name, path: lang === 'en' ? '/en/' : '/' }

  if (clean === '/') {
    return {
      title:
        lang === 'en'
          ? 'Dhanshiri Garden | Landscape and Rooftop Gardens'
          : 'ধানসিঁড়ি গার্ডেন | ল্যান্ডস্কেপ ও ছাদবাগান',
      description: truncateDesc(c.home.hero.text),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        ...buildBaseBusinessSchemas(),
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: c.home.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        buildBreadcrumbs([homeCrumb]),
      ],
    }
  }

  if (clean === '/services') {
    return {
      title: `${c.servicesPage.heading} | ${c.brand.name}`,
      description: truncateDesc(c.servicesPage.intro),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        ...buildBaseBusinessSchemas(),
        buildBreadcrumbs([homeCrumb, { name: c.servicesPage.heading, path: `${prefix}/services` }]),
      ],
    }
  }

  const svcMatch = clean.match(/^\/services\/([^/]+)$/)
  if (svcMatch && c.servicesPage.details[svcMatch[1]]) {
    const slug = svcMatch[1]
    const detail = c.servicesPage.details[slug]
    return {
      title: detail.title,
      description: truncateDesc(detail.intro),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: detail.heading,
          description: detail.intro,
          provider: { '@id': BUSINESS_IDS.dhaka },
          areaServed: ['Dhaka', 'Naogaon'],
          url: canonical,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: detail.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        buildBreadcrumbs([
          homeCrumb,
          { name: c.servicesPage.heading, path: `${prefix}/services` },
          { name: detail.heading, path: `${prefix}/services/${slug}` },
        ]),
      ],
    }
  }

  if (clean === '/about') {
    return {
      title: c.aboutPage.title,
      description: truncateDesc(c.aboutPage.body),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        ...buildBaseBusinessSchemas(),
        buildBreadcrumbs([homeCrumb, { name: c.aboutPage.heading, path: `${prefix}/about` }]),
      ],
    }
  }

  if (clean === '/contact') {
    return {
      title: `${c.contactPage.heading} | ${c.brand.name}`,
      description: truncateDesc(c.contactPage.intro),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        ...buildBaseBusinessSchemas(),
        buildBreadcrumbs([homeCrumb, { name: c.contactPage.heading, path: `${prefix}/contact` }]),
      ],
    }
  }

  if (clean === '/projects') {
    return {
      title: c.projectsPage.title,
      description: truncateDesc(c.home.projectsNote),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        ...buildBaseBusinessSchemas(),
        buildBreadcrumbs([homeCrumb, { name: c.projectsPage.heading, path: `${prefix}/projects` }]),
      ],
    }
  }

  const projectMatch = clean.match(/^\/projects\/([^/]+)$/)
  if (projectMatch) {
    const project = projectsData.find((p) => p.slug === projectMatch[1])
    if (project) {
      return {
        title: `${project.title?.[lang] || project.slug} | ${c.brand.name}`,
        description: truncateDesc(project.result?.[lang] || project.solution?.[lang] || ''),
        canonical,
        bnUrl,
        enUrl,
        schemas: [
          buildBreadcrumbs([
            homeCrumb,
            { name: c.projectsPage.heading, path: `${prefix}/projects` },
            { name: project.title?.[lang] || project.slug, path: `${prefix}/projects/${project.slug}` },
          ]),
        ],
      }
    }
  }

  if (clean === '/gallery') {
    return {
      title: c.galleryPage.title,
      description: truncateDesc(c.home.projectsNote),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        buildBreadcrumbs([homeCrumb, { name: c.galleryPage.heading, path: `${prefix}/gallery` }]),
      ],
    }
  }

  if (clean === '/blog') {
    return {
      title: c.blogPage.title,
      description: truncateDesc(c.blogPage.intro),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        buildBreadcrumbs([homeCrumb, { name: c.blogPage.heading, path: `${prefix}/blog` }]),
      ],
    }
  }

  const blogMatch = clean.match(/^\/blog\/([^/]+)$/)
  if (blogMatch) {
    const article = c.blogPage.articles.find((a) => a.slug === blogMatch[1])
    if (article) {
      return {
        title: `${article.title} | ${c.brand.name}`,
        description: truncateDesc(article.body),
        canonical,
        bnUrl,
        enUrl,
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: truncateDesc(article.body),
            inLanguage: lang === 'en' ? 'en' : 'bn',
            publisher: { '@id': BUSINESS_IDS.dhaka },
            mainEntityOfPage: canonical,
          },
          buildBreadcrumbs([
            homeCrumb,
            { name: c.nav.blog, path: `${prefix}/blog` },
            { name: article.title, path: `${prefix}/blog/${article.slug}` },
          ]),
        ],
      }
    }
  }

  if (clean === '/privacy') {
    return {
      title: c.privacyPage.title,
      description: truncateDesc(c.privacyPage.summary),
      canonical,
      bnUrl,
      enUrl,
      schemas: [
        buildBreadcrumbs([homeCrumb, { name: c.privacyPage.heading, path: `${prefix}/privacy` }]),
      ],
    }
  }

  return {
    title: c.notFoundPage.title,
    description: truncateDesc(c.notFoundPage.message),
    canonical,
    bnUrl,
    enUrl,
    schemas: [],
  }
}

export function getPrerenderRoutes() {
  const basePaths = [
    '/',
    '/services',
    ...Object.keys(copy.bn.servicesPage.details).map((s) => `/services/${s}`),
    '/about',
    '/contact',
    '/privacy',
  ]
  if (projectsData.length > 0) {
    basePaths.push('/projects', '/gallery', ...projectsData.map((p) => `/projects/${p.slug}`))
  }
  if (siteConfig.publishBlogDrafts) {
    basePaths.push('/blog', ...copy.bn.blogPage.articles.map((a) => `/blog/${a.slug}`))
  }

  const routes = []
  for (const p of basePaths) {
    routes.push({ pathname: p, lang: 'bn' })
    routes.push({ pathname: p === '/' ? '/en/' : `/en${p}`, lang: 'en' })
  }
  return routes
}
