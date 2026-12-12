import { useAbout } from '../services/about.js'
import { useHome } from '../services/home.js'
import { useSite } from '../services/site.js'
import AboutEnquiry from '../components/about/AboutEnquiry.jsx'
import Joyful from '../components/home/Joyful.jsx'
import AboutHero from '../components/about/AboutHero.jsx'
import Story from '../components/about/Story.jsx'
import Leaders from '../components/about/Leaders.jsx'
import Grow from '../components/about/Grow.jsx'
import StemSchool from '../components/about/StemSchool.jsx'
import Videos from '../components/about/Videos.jsx'
import Purpose from '../components/about/Purpose.jsx'
import Celebrations from '../components/about/Celebrations.jsx'
import CampusLocation from '../components/about/CampusLocation.jsx'
import Social from '../components/about/Social.jsx'
import VisionMission from '../components/about/VisionMission.jsx'
import AboutCta from '../components/about/AboutCta.jsx'
import '../components/about/photoZoom.css'

// About Us page: sections are added here one by one
export default function About() {
  const about = useAbout()
  // Enquiry form and Joyful Beginnings are the Home sections, edited from the Home admin
  const home = useHome()
  const site = useSite()
  return (
    <main>
      {about ? <AboutHero data={about.hero} /> : <div className="abh-skeleton" />}
      {about?.story.enabled && <Story data={about.story} />}
      {about?.leaders.enabled && <Leaders data={about.leaders} />}
      {about?.vm?.enabled && <VisionMission data={about.vm} />}
      {about?.grow.enabled && <Grow data={about.grow} />}
      {about?.stem.enabled && <StemSchool data={about.stem} />}
      {about?.video.enabled && <Videos data={about.video} />}
      {about?.purpose.enabled && <Purpose data={about.purpose} />}
      {about?.cele.enabled && <Celebrations data={about.cele} />}
      {about?.form?.enabled && <AboutEnquiry data={about.form} programmes={home?.enquiry.programmes} />}
      {about?.campus.enabled && <CampusLocation data={about.campus} />}
      {about?.social.enabled && <Social data={about.social} />}
      {about?.cta?.enabled && <AboutCta data={about.cta} contact={site?.header} />}
      {home?.joyful.enabled && <Joyful data={home.joyful} />}
    </main>
  )
}
