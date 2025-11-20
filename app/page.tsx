import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Problem from "@/components/problem"
import About from "@/components/about"
import Features from "@/components/features"
import UniqueValue from "@/components/unique-value"
import HowItWorks from "@/components/how-it-works"
import { FounderNote } from "@/components/founder-note"
import Roadmap from "@/components/roadmap"
import Mission from "@/components/mission"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Problem />
      <About />
      <Features />
      <UniqueValue />
      <HowItWorks />
      <Roadmap />
      <FounderNote />
      <Mission />
      <Contact />
      <Footer />
    </main>
  )
}
