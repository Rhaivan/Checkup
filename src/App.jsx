import HomePage from './pages/HomePage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

export default function App() {
  const path = window.location.pathname
  if (path === '/blog') return <BlogPage />
  if (path === '/kategori') return <ExplorePage initialTab="kategori" />
  if (path === '/jurusan') return <ExplorePage initialTab="jurusan" />
  if (path === '/masuk') return <AuthPage initialMode="login" />
  if (path === '/daftar') return <AuthPage initialMode="register" />
  if (path === '/tentang') return <AboutPage />
  if (path === '/kontak') return <ContactPage />
  return <HomePage />
}
