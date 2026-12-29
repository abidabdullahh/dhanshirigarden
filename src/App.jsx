import { Suspense, lazy } from 'react'
import { useLocale } from './lib/locale'
import { RouterProvider, useRouter } from './lib/router'
import { AtmosphereProvider } from './lib/AtmosphereProvider'
import { AuthProvider } from './lib/AuthContext'
import { CartProvider } from './lib/CartContext'
import RedesignHomePage from './pages/RedesignHomePage'
import RedesignContactPage from './pages/RedesignContactPage'

// Code-split Redesign Pages (§4)
const RedesignServicesPage = lazy(() => import('./pages/RedesignServicesPage'))
const RedesignServiceDetailPage = lazy(() => import('./pages/RedesignServiceDetailPage'))
const RedesignAboutPage = lazy(() => import('./pages/RedesignAboutPage'))
const RedesignProjectsPage = lazy(() => import('./pages/RedesignProjectsPage'))
const RedesignGalleryPage = lazy(() => import('./pages/RedesignGalleryPage'))
const RedesignBlogPage = lazy(() => import('./pages/RedesignBlogPage'))
const RedesignPrivacyPage = lazy(() => import('./pages/RedesignPrivacyPage'))
const RedesignNotFoundPage = lazy(() => import('./pages/RedesignNotFoundPage'))

// Code-split Legacy Feature Pages (preserved per REDESIGN.md §0.1 rule 5)
const StorePage = lazy(() => import('./pages/StorePage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const ToolkitPage = lazy(() => import('./pages/ToolkitPage'))
const PlantDoctorPage = lazy(() => import('./pages/PlantDoctorPage'))
const StudioPage = lazy(() => import('./pages/StudioPage'))
const PlantWikiPage = lazy(() => import('./pages/PlantWikiPage'))

function PageFallback() {
  return (
    <div className="min-h-screen bg-[#FCFCFA] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 p-8">
        <div className="size-8 rounded-full border-2 border-forest/20 border-t-forest animate-spin" />
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-forest/70">
          DHANSHIRI GARDEN
        </span>
      </div>
    </div>
  )
}

const SERVICE_SLUGS = new Set([
  'rooftop-garden',
  'landscape-design',
  'carpet-grass',
  'vertical-garden',
  'garden-care',
])

function MainContent() {
  const { route, pathname = '/', navigate } = useRouter()
  const { setLang } = useLocale()
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'bn'
  const cleanPath =
    pathname === '/en' ? '/' : pathname.replace(/^\/en(?=\/|$)/, '') || '/'

  const handleNavigate = (href) => {
    const nextLang = href === '/en' || href.startsWith('/en/') ? 'en' : 'bn'
    setLang(nextLang)
    navigate(href)
  }

  // Redesign Home (BN default + EN under /en/)
  if (route === '/' || route === '/en') {
    return <RedesignHomePage lang={lang} onNavigate={handleNavigate} />
  }

  // Redesign Contact
  if (route === '/contact' || route === '/en/contact') {
    return <RedesignContactPage lang={lang} onNavigate={handleNavigate} />
  }

  // Redesign Services overview + 5 service detail pages
  if (route === '/services' || route === '/en/services') {
    const serviceMatch = cleanPath.match(/^\/services\/([^/]+)$/)
    if (serviceMatch) {
      const slug = serviceMatch[1]
      if (SERVICE_SLUGS.has(slug)) {
        return (
          <Suspense fallback={<PageFallback />}>
            <RedesignServiceDetailPage slug={slug} lang={lang} onNavigate={handleNavigate} />
          </Suspense>
        )
      }
      return (
        <Suspense fallback={<PageFallback />}>
          <RedesignNotFoundPage lang={lang} onNavigate={handleNavigate} />
        </Suspense>
      )
    }
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignServicesPage lang={lang} onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // Redesign About
  if (route === '/about' || route === '/en/about') {
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignAboutPage lang={lang} onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // Redesign Projects + Case Study detail
  if (route === '/projects' || route === '/en/projects') {
    const projectMatch = cleanPath.match(/^\/projects\/([^/]+)$/)
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignProjectsPage
          slug={projectMatch ? projectMatch[1] : ''}
          lang={lang}
          onNavigate={handleNavigate}
        />
      </Suspense>
    )
  }

  // Redesign Gallery
  if (route === '/gallery' || route === '/en/gallery') {
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignGalleryPage lang={lang} onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // Redesign Blog + Article detail
  if (route === '/blog' || route === '/en/blog') {
    const blogMatch = cleanPath.match(/^\/blog\/([^/]+)$/)
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignBlogPage
          slug={blogMatch ? blogMatch[1] : ''}
          lang={lang}
          onNavigate={handleNavigate}
        />
      </Suspense>
    )
  }

  // Redesign Privacy
  if (route === '/privacy' || route === '/en/privacy') {
    return (
      <Suspense fallback={<PageFallback />}>
        <RedesignPrivacyPage lang={lang} onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // Standalone Legacy Feature Routes (preserved per REDESIGN.md §0.1 rule 5)
  if (route === '/store') {
    return (
      <Suspense fallback={<PageFallback />}>
        <StorePage />
      </Suspense>
    )
  }
  if (route === '/admin') {
    return (
      <Suspense fallback={<PageFallback />}>
        <AdminPage />
      </Suspense>
    )
  }
  if (route === '/toolkit') {
    return (
      <Suspense fallback={<PageFallback />}>
        <ToolkitPage />
      </Suspense>
    )
  }
  if (route === '/plant-doctor' || route === '/doctor' || route === '/en/plant-doctor') {
    return (
      <Suspense fallback={<PageFallback />}>
        <PlantDoctorPage />
      </Suspense>
    )
  }
  if (route === '/studio') {
    return (
      <Suspense fallback={<PageFallback />}>
        <StudioPage />
      </Suspense>
    )
  }
  if (route === '/plant-wiki' || route === '/wiki') {
    return (
      <Suspense fallback={<PageFallback />}>
        <PlantWikiPage />
      </Suspense>
    )
  }

  // 404 Not Found
  return (
    <Suspense fallback={<PageFallback />}>
      <RedesignNotFoundPage lang={lang} onNavigate={handleNavigate} />
    </Suspense>
  )
}

export default function App() {
  return (
    <AtmosphereProvider>
      <AuthProvider>
        <CartProvider>
          <RouterProvider>
            <MainContent />
          </RouterProvider>
        </CartProvider>
      </AuthProvider>
    </AtmosphereProvider>
  )
}
