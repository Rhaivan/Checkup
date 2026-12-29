import { lazy, Suspense } from 'react'
import HomePage from './pages/HomePage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))
const CheckupApp = lazy(() => import('./checkup/CheckupApp.jsx'))

export default function App() {
  const path = window.location.pathname
  if (path.startsWith('/admin')) return <Suspense fallback={<div className="grid min-h-screen place-items-center bg-cream text-sm font-semibold text-forest">Memuat dashboard admin…</div>}><AdminApp /></Suspense>
  if (path === '/checkup' || path.startsWith('/checkup/')) return <Suspense fallback={<div className="grid min-h-screen place-items-center bg-cream text-sm font-semibold text-forest">Memuat Check Up...</div>}><CheckupApp /></Suspense>
  if (path === '/blog') return <BlogPage />
  if (path === '/kategori') return <ExplorePage initialTab="kategori" />
  if (path === '/jurusan') return <ExplorePage initialTab="jurusan" />
  if (path === '/masuk') return <AuthPage initialMode="login" />
  if (path === '/daftar') return <AuthPage initialMode="register" />
  if (path === '/tentang') return <AboutPage />
  if (path === '/kontak') return <ContactPage />
  return <HomePage />
}
