import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Stats from '@/components/Stats'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Marquee from '@/components/Marquee'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Stats />
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}