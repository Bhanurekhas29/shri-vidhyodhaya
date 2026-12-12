// Colours and icons for the "Our Nurturing Campus" boxes (shared by admin and website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const CAMPUS_ICONS = {
  book: { label: 'Book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" /></>) },
  shield: { label: 'Safety', Icon: svg(<><path d="M12 3l8 3v6c0 4.500-3.300 7.800-8 9-4.700-1.200-8-4.500-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>) },
  mind: { label: 'Mind', Icon: svg(<><path d="M9 20v-3a6 6 0 1 1 6.500-6" /><path d="M15 21v-3h2a2 2 0 0 0 2-2v-1.500l1.500-1-1.500-2" /><circle cx="11.500" cy="10.500" r="1.800" /></>) },
  heart: { label: 'Care', Icon: svg(<><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" /></>) },
  users: { label: 'Community', Icon: svg(<><circle cx="9" cy="8" r="3.500" /><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14c2 .8 3 2.800 3 6" /></>) },
  star: { label: 'Star', Icon: svg(<><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></>) },
  home: { label: 'Home', Icon: svg(<><path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" /></>) },
  sun: { label: 'Sun', Icon: svg(<><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100" /></>) },
}

// Box colours: swatch is shown in the admin
export const CAMPUS_THEMES = {
  yellow: { label: 'Orange', swatch: '#f08a0c' },
  green: { label: 'Green', swatch: '#3a9a5b' },
  blue: { label: 'Blue', swatch: '#2f7bd8' },
  pink: { label: 'Pink', swatch: '#e8307a' },
  purple: { label: 'Purple', swatch: '#7950c7' },
}
