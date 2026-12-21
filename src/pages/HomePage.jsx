import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import Categories from '../sections/Categories.jsx'
import Courses from '../sections/Courses.jsx'
import VideoStats from '../sections/VideoStats.jsx'
import Packages from '../sections/Packages.jsx'
import Partners from '../sections/Partners.jsx'
import HowItWorks from '../sections/HowItWorks.jsx'
import Instructors from '../sections/Instructors.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import AppPromo from '../sections/AppPromo.jsx'
import Blog from '../sections/Blog.jsx'

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Courses />
        <VideoStats />
        <Packages />
        <Partners />
        <HowItWorks />
        <Instructors />
        <Testimonials />
        <AppPromo />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
