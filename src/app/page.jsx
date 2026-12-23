import Intro from '@/components/site/Intro'
import ScrollColors from '@/components/site/ScrollColors'
import Navbar from '@/components/site/Navbar'
import Hero from '@/components/site/Hero'
import Proof from '@/components/site/Proof'
import Ecosystem from '@/components/site/Ecosystem'
import Services from '@/components/site/Services'
import DayTimeline from '@/components/site/DayTimeline'
import Numbers from '@/components/site/Numbers'
import Work from '@/components/site/Work'
import Owner from '@/components/site/Owner'
import Steps from '@/components/site/Steps'
import Reviews from '@/components/site/Reviews'
import Faq from '@/components/site/Faq'
import Contact from '@/components/site/Contact'
import Footer from '@/components/site/Footer'
import Doodles from '@/components/site/Doodles'
import Planner from '@/components/site/Planner'
import WhatsAppButton from '@/components/site/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Doodles />
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Proof />
        <Ecosystem />
        {/* Hidden for now: <OwnChannel /> from '@/components/site/OwnChannel' */}
        <Services />
        <DayTimeline />
        <Numbers />
        <Work />
        <Owner />
        <Steps />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Planner />
      <ScrollColors />
    </>
  )
}
