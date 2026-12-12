// Colours and icons for the STEM programme cards (shared by the admin and the website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const STEM_ICONS = {
  robot: { label: 'Robot', Icon: svg(<><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1.500M15 13v1.500M9 17h6M2 13v3M22 13v3" /><circle cx="12" cy="3.500" r="1" /></>) },
  cube: { label: 'Cube', Icon: svg(<><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z" /><path d="M4 7.500l8 4.500 8-4.500M12 12v9" /></>) },
  flask: { label: 'Flask', Icon: svg(<><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3" /><path d="M7.500 15h9" /></>) },
  bulb: { label: 'Idea', Icon: svg(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.500 10.900c.7.600 1 1.300 1 2.100h5c0-.8.300-1.500 1-2.100A6 6 0 0 0 12 3z" /></>) },
  gear: { label: 'Gear', Icon: svg(<><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100" /></>) },
  code: { label: 'Code', Icon: svg(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 10l-2.500 2L8 14M12 15l2.500-6M16 10l2.500 2-2.500 2" /></>) },
  rocket: { label: 'Rocket', Icon: svg(<><path d="M5 19c0-2 1-3 2.500-3.500M14 4c4 0 6 2 6 6-3 3-5 5-8 7l-5-5c2-3 4-5 7-8z" /><circle cx="14.500" cy="9.500" r="1.500" /><path d="M5 19l-1 2 2-1" /></>) },
}

// Card themes: the colour shown on the admin swatch
export const STEM_THEMES = {
  yellow: { label: 'Orange', swatch: '#f08a0c' },
  blue: { label: 'Blue', swatch: '#2f7bd8' },
  pink: { label: 'Pink', swatch: '#e8307a' },
  green: { label: 'Green', swatch: '#3a9a5b' },
  purple: { label: 'Purple', swatch: '#7950c7' },
}
