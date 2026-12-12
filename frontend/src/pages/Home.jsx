import { useHome } from '../services/home.js'
import Hero from '../components/home/Hero.jsx'
import Joyful from '../components/home/Joyful.jsx'
import EnquiryForm from '../components/home/EnquiryForm.jsx'
import Admission from '../components/home/Admission.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import Champions from '../components/home/Champions.jsx'
import Campus from '../components/home/Campus.jsx'
import Life from '../components/home/Life.jsx'
import Beyond from '../components/home/Beyond.jsx'
import News from '../components/home/News.jsx'
import About from '../components/home/About.jsx'
import Stem from '../components/home/Stem.jsx'
import Academics from '../components/home/Academics.jsx'
import Advantages from '../components/home/Advantages.jsx'
import Faq from '../components/home/Faq.jsx'
import Announcement from '../components/home/Announcement.jsx'
import '../components/home/homeMotion.css'

// Home page: sections are added here one by one
export default function Home() {
  const home = useHome()
  return (
    <main>
      {home ? <Hero hero={home.hero} /> : <div className="hero-skeleton" />}
      {home?.announcement.enabled && <Announcement data={home.announcement} />}
      {home?.advantages.enabled && <Advantages data={home.advantages} />}
      {home?.academics.enabled && <Academics data={home.academics} />}
      {home?.stem.enabled && <Stem data={home.stem} />}
      {(home?.about.enabled || home?.news.enabled) && (
        <section className="home-band" aria-label="About and news">
          <div className={`home-band-in ${home.about.enabled && home.news.enabled ? 'two' : ''}`}>
            {home.about.enabled && <About data={home.about} />}
            {home.news.enabled && <News data={home.news} />}
          </div>
          <svg className="home-band-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c200-30 420-34 640-14s520 30 800-6v50H0z" fill="#f6faf5" /></svg>
        </section>
      )}
      {home?.beyond.enabled && <Beyond data={home.beyond} />}
      {home?.life.enabled && <Life data={home.life} />}
      {home?.campus.enabled && <Campus data={home.campus} />}
      {home?.champions.enabled && <Champions data={home.champions} />}
      {home?.testimonials.enabled && <Testimonials data={home.testimonials} />}
      {home?.admission.enabled && <Admission data={home.admission} />}
      {home?.enquiry.enabled && <EnquiryForm data={home.enquiry} askChildName />}
      {home?.faq?.enabled && <Faq data={home.faq} tone="navy" />}
      {home?.joyful.enabled && <Joyful data={home.joyful} />}
    </main>
  )
}
