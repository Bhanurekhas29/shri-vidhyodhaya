import { Routes, Route, Navigate } from 'react-router-dom'
import SiteLayout from './components/site/SiteLayout.jsx'
import Login from './admin/pages/Login.jsx'
import ForgotPassword from './admin/pages/ForgotPassword.jsx'
import ResetPassword from './admin/pages/ResetPassword.jsx'
import AdminLayout from './admin/layout/AdminLayout.jsx'
import Dashboard from './admin/pages/Dashboard.jsx'
import Enquiries from './admin/pages/Enquiries.jsx'
import Users from './admin/pages/Users.jsx'
import FooterSettings from './admin/pages/FooterSettings.jsx'
import HomeHero from './admin/pages/HomeHero.jsx'
import HomeAnnouncement from './admin/pages/HomeAnnouncement.jsx'
import HomeAdvantages from './admin/pages/HomeAdvantages.jsx'
import HomeAcademics from './admin/pages/HomeAcademics.jsx'
import HomeJoyful from './admin/pages/HomeJoyful.jsx'
import HomeEnquiry from './admin/pages/HomeEnquiry.jsx'
import HomeAdmission from './admin/pages/HomeAdmission.jsx'
import HomeTestimonials from './admin/pages/HomeTestimonials.jsx'
import HomeChampions from './admin/pages/HomeChampions.jsx'
import HomeCampus from './admin/pages/HomeCampus.jsx'
import HomeFaq from './admin/pages/HomeFaq.jsx'
import HomeLife from './admin/pages/HomeLife.jsx'
import HomeBeyond from './admin/pages/HomeBeyond.jsx'
import HomeNews from './admin/pages/HomeNews.jsx'
import HomeAbout from './admin/pages/HomeAbout.jsx'
import HomeStem from './admin/pages/HomeStem.jsx'
import AboutHero from './admin/pages/AboutHero.jsx'
import AboutStory from './admin/pages/AboutStory.jsx'
import AboutLeaders from './admin/pages/AboutLeaders.jsx'
import AboutGrow from './admin/pages/AboutGrow.jsx'
import AboutStem from './admin/pages/AboutStem.jsx'
import AboutVideo from './admin/pages/AboutVideo.jsx'
import AboutPurpose from './admin/pages/AboutPurpose.jsx'
import AboutCele from './admin/pages/AboutCele.jsx'
import AboutCampus from './admin/pages/AboutCampus.jsx'
import AboutCta from './admin/pages/AboutCta.jsx'
import AboutVm from './admin/pages/AboutVm.jsx'
import AboutForm from './admin/pages/AboutForm.jsx'
import AboutSocial from './admin/pages/AboutSocial.jsx'
import CoursesSwitcher from './admin/pages/CoursesSwitcher.jsx'
import CoursesClass from './admin/pages/CoursesClass.jsx'
import AdminGallery from './admin/pages/Gallery.jsx'
import Courses from './pages/Courses.jsx'
import Gallery from './pages/Gallery.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import HeaderSettings from './admin/pages/HeaderSettings.jsx'
import EmailSettings from './admin/pages/EmailSettings.jsx'
import FloatingButtons from './admin/pages/FloatingButtons.jsx'
import LegalPages from './admin/pages/LegalPages.jsx'
import ThankYouSettings from './admin/pages/ThankYouPopup.jsx'
import SeoSettings from './admin/pages/SeoSettings.jsx'
import BrandCredit from './admin/pages/BrandCredit.jsx'

// All site routes. Admin pages live under /admin
export default function App() {
  return (
    <Routes>
      {/* Public website: header on every page */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/gallery" element={<Gallery />} />
      </Route>

      {/* Admin: login screens (no menu) */}
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin/forgot-password" element={<ForgotPassword />} />
      <Route path="/admin/reset-password" element={<ResetPassword />} />

      {/* Admin: pages inside the menu layout (login needed) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="enquiries" element={<Enquiries />} />
        {/* Pages (fields to be added) */}
        <Route path="header" element={<HeaderSettings />} />
        <Route path="footer" element={<FooterSettings />} />
        <Route path="home" element={<Navigate to="hero" replace />} />
        <Route path="home/hero" element={<HomeHero />} />
        <Route path="home/announcement" element={<HomeAnnouncement />} />
        <Route path="home/advantages" element={<HomeAdvantages />} />
        <Route path="home/academics" element={<HomeAcademics />} />
        <Route path="home/stem" element={<HomeStem />} />
        <Route path="home/about" element={<HomeAbout />} />
        <Route path="home/news" element={<HomeNews />} />
        <Route path="home/beyond" element={<HomeBeyond />} />
        <Route path="home/life" element={<HomeLife />} />
        <Route path="home/campus" element={<HomeCampus />} />
        <Route path="home/faq" element={<HomeFaq />} />
        <Route path="home/champions" element={<HomeChampions />} />
        <Route path="home/testimonials" element={<HomeTestimonials />} />
        <Route path="home/admission" element={<HomeAdmission />} />
        <Route path="home/enquiry" element={<HomeEnquiry />} />
        <Route path="home/joyful" element={<HomeJoyful />} />
        <Route path="about" element={<Navigate to="hero" replace />} />
        <Route path="about/hero" element={<AboutHero />} />
        <Route path="about/story" element={<AboutStory />} />
        <Route path="about/leaders" element={<AboutLeaders />} />
        <Route path="about/grow" element={<AboutGrow />} />
        <Route path="about/stem" element={<AboutStem />} />
        <Route path="about/video" element={<AboutVideo />} />
        <Route path="about/purpose" element={<AboutPurpose />} />
        <Route path="about/cele" element={<AboutCele />} />
        <Route path="about/campus" element={<AboutCampus />} />
        <Route path="about/social" element={<AboutSocial />} />
        <Route path="about/cta" element={<AboutCta />} />
        <Route path="about/vm" element={<AboutVm />} />
        <Route path="about/form" element={<AboutForm />} />
        <Route path="courses" element={<Navigate to="class/prekg" replace />} />
        <Route path="courses/switcher" element={<CoursesSwitcher />} />
        <Route path="courses/class/:cls" element={<CoursesClass />} />
        <Route path="gallery" element={<AdminGallery />} />
        {/* Access Control */}
        <Route path="users" element={<Users />} />
        <Route path="email-settings" element={<EmailSettings />} />
        <Route path="thank-you" element={<ThankYouSettings />} />
        <Route path="legal-pages" element={<LegalPages />} />
        <Route path="floating-buttons" element={<FloatingButtons />} />
        <Route path="seo-settings" element={<SeoSettings />} />
        <Route path="brand-credit" element={<BrandCredit />} />
      </Route>
    </Routes>
  )
}
