import { DashboardIcon, InboxIcon, UsersIcon, MailIcon, TrendIcon, HeartIcon, HomeIcon, InfoIcon, BookIcon, ImageIcon, CheckIcon, PhoneIcon, LayoutTopIcon, LayoutBottomIcon } from '../components/Icons.jsx'

// Sidebar menu. To add a menu, add one line here and one route in App.jsx.
// badge: 'new' shows the count of new enquiries
// group: a heading shown above the first item of that group
// children: sections of a page ({ label, path }), shown as a dropdown under it
// tabs: true shows the sections as a tab list on the left of the page instead of a dropdown
// perm: permission key a normal admin needs ('super' = super admin only, none = everyone)
export const MENU = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: DashboardIcon },
  { label: 'Enquiries', path: '/admin/enquiries', icon: InboxIcon, badge: 'new', perm: 'enquiries' },
  { label: 'Users', path: '/admin/users', icon: UsersIcon, group: 'Access Control', perm: 'super' },
  { label: 'Email Settings', path: '/admin/email-settings', icon: MailIcon, group: 'Access Control', perm: 'email-settings' },
  { label: 'SEO Settings', path: '/admin/seo-settings', icon: TrendIcon, group: 'Access Control', perm: 'seo-settings' },
  { label: 'Brand & Credit', path: '/admin/brand-credit', icon: HeartIcon, group: 'Access Control', perm: 'brand-credit' },
  { label: 'Header', path: '/admin/header', icon: LayoutTopIcon, group: 'Pages', perm: 'header' },
  { label: 'Footer', path: '/admin/footer', icon: LayoutBottomIcon, group: 'Pages', perm: 'footer' },
  { label: 'Home', path: '/admin/home', icon: HomeIcon, group: 'Pages', perm: 'home', tabs: true, children: [{ label: 'Hero', path: '/admin/home/hero' }, { label: 'Announcement', path: '/admin/home/announcement' }, { label: 'Our Advantages', path: '/admin/home/advantages' }, { label: 'Our Academics', path: '/admin/home/academics' }, { label: 'STEM Powered School', path: '/admin/home/stem' }, { label: 'About Our School', path: '/admin/home/about' }, { label: 'School Updates', path: '/admin/home/news' }, { label: 'Life Beyond Classrooms', path: '/admin/home/beyond' }, { label: 'Life at Shri Vidhyodhaya', path: '/admin/home/life' }, { label: 'Our Nurturing Campus', path: '/admin/home/campus' }, { label: 'Our Little Champions', path: '/admin/home/champions' }, { label: 'Parent Testimonials', path: '/admin/home/testimonials' }, { label: 'Admissions Open', path: '/admin/home/admission' }, { label: 'Admission Enquiry', path: '/admin/home/enquiry' }, { label: 'Frequently Asked Questions', path: '/admin/home/faq' }, { label: 'Joyful Beginnings', path: '/admin/home/joyful' }] },
  { label: 'About Us', path: '/admin/about', icon: InfoIcon, group: 'Pages', perm: 'about', tabs: true, children: [{ label: 'Hero', path: '/admin/about/hero' }, { label: 'Our Story', path: '/admin/about/story' }, { label: 'Our Leadership', path: '/admin/about/leaders' }, { label: 'Vision & Mission', path: '/admin/about/vm' }, { label: 'How We Help Children Grow', path: '/admin/about/grow' }, { label: 'STEM Powered School', path: '/admin/about/stem' }, { label: 'See the Magic of Learning', path: '/admin/about/video' }, { label: 'Our Purpose', path: '/admin/about/purpose' }, { label: 'Life & Celebrations', path: '/admin/about/cele' }, { label: 'Admission Form', path: '/admin/about/form' }, { label: 'Campus Location', path: '/admin/about/campus' }, { label: 'Campus Stories & Social', path: '/admin/about/social' }, { label: 'Admissions Banner', path: '/admin/about/cta' }] },
  { label: 'Academics', path: '/admin/courses', icon: BookIcon, group: 'Pages', perm: 'courses', tabs: true, children: [{ label: 'Programme Switcher', path: '/admin/courses/switcher' }, { label: 'Pre-KG', path: '/admin/courses/class/prekg' }, { label: 'LKG', path: '/admin/courses/class/lkg' }, { label: 'UKG', path: '/admin/courses/class/ukg' }, { label: 'Grade 1–5', path: '/admin/courses/class/grade' }] },
  { label: 'Gallery', path: '/admin/gallery', icon: ImageIcon, group: 'Pages', perm: 'gallery' },
  { label: 'Thank-you Popup', path: '/admin/thank-you', icon: CheckIcon, group: 'Pages', perm: 'home' },
  { label: 'Legal Pages', path: '/admin/legal-pages', icon: InfoIcon, group: 'Pages', perm: 'footer' },
  { label: 'Floating Buttons', path: '/admin/floating-buttons', icon: PhoneIcon, group: 'Pages', perm: 'header' },
]

// Can this admin open this menu item?
export function canAccess(admin, item) {
  if (!item.perm) return true
  if (item.perm === 'super') return admin.role === 'super'
  return admin.permissions.includes(item.perm)
}

// Can this admin save changes on this menu item? (view-only admins can open it but not change it)
export function canEdit(admin, item) {
  if (!item.perm || item.perm === 'super') return true
  return admin.permissions.includes(`${item.perm}:edit`)
}
