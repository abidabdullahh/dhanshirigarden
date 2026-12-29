import { Suspense, lazy } from 'react'
import { useLocale } from './lib/locale'
import { RouterProvider, useRouter } from './lib/router'
import { AtmosphereProvider } from './lib/AtmosphereProvider'
import { AuthProvider } from './lib/AuthContext'
import { CartProvider } from './lib/CartContext'
import RedesignHomePage from './pages/RedesignHomePage'
import RedesignContactPage from './pages/RedesignContactPage'

// Code-split Dedicated Standalone Pages
const StorePage = lazy(() => import('./pages/StorePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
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

function MainContent() {
  const { route, navigate } = useRouter()
  const { setLang } = useLocale()

  const handleNavigate = (href) => {
    const nextLang = href === '/en' || href.startsWith('/en/') ? 'en' : 'bn'
    setLang(nextLang)
    navigate(href)
  }

  // Redesign Home (BN default + EN under /en/)
  if (route === '/' || route === '/en') {
    return <RedesignHomePage lang={route === '/en' ? 'en' : 'bn'} onNavigate={handleNavigate} />
  }

  // Redesign Contact (BN default + EN under /en/contact)
  if (route === '/contact' || route === '/en/contact') {
    return <RedesignContactPage lang={route === '/en/contact' ? 'en' : 'bn'} onNavigate={handleNavigate} />
  }

  // Standalone Legacy Routes (kept intact per REDESIGN.md §0.1 rule 5 until Phase 3)
  if (route === '/store') {
    return (
      <Suspense fallback={<PageFallback />}>
        <StorePage />
      </Suspense>
    )
  }
  if (route === '/services' || route === '/en/services') {
    return (
      <Suspense fallback={<PageFallback />}>
        <ServicesPage />
      </Suspense>
    )
  }
  if (route === '/projects' || route === '/en/projects') {
    return (
      <Suspense fallback={<PageFallback />}>
        <ProjectsPage />
      </Suspense>
    )
  }
  if (route === '/about' || route === '/en/about') {
    return (
      <Suspense fallback={<PageFallback />}>
        <AboutPage />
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
  if (route === '/blog' || route === '/en/blog') {
    return (
      <Suspense fallback={<PageFallback />}>
        <BlogPage />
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

  // Fallback to Redesign Home
  return <RedesignHomePage lang="bn" onNavigate={handleNavigate} />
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
