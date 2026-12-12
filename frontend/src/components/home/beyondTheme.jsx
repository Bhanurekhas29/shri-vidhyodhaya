// Colours and icons for the "Life Beyond Classrooms" cards (shared by admin and website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const BEYOND_ICONS = {
  mic: { label: 'Microphone', Icon: svg(<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>) },
  talk: { label: 'Talking', Icon: svg(<><circle cx="9" cy="8" r="3.500" /><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 6.500a3.500 3.500 0 0 1 0 5M19 4a7 7 0 0 1 0 10" /></>) },
  book: { label: 'Book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" /></>) },
  craft: { label: 'Craft', Icon: svg(<><path d="M12 3l2.200 5.200 5.600.5-4.300 3.700 1.300 5.500L12 15l-4.800 2.900 1.300-5.500-4.300-3.700 5.600-.5z" /></>) },
  run: { label: 'Sports', Icon: svg(<><circle cx="14" cy="4.500" r="2" /><path d="M5 21l4-6 3 1 2-4-3-2-3 2M12 12l4 1 3-3M14 16l1 5" /></>) },
  music: { label: 'Music', Icon: svg(<><path d="M9 18V6l11-2v12" /><circle cx="6.500" cy="18" r="2.500" /><circle cx="17.500" cy="16" r="2.500" /></>) },
  star: { label: 'Star', Icon: svg(<><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></>) },
  heart: { label: 'Heart', Icon: svg(<><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" /></>) },
}

// Card colours: swatch is shown in the admin
export const BEYOND_THEMES = {
  purple: { label: 'Purple', swatch: '#7950c7' },
  orange: { label: 'Orange', swatch: '#f08a0c' },
  blue: { label: 'Blue', swatch: '#2f7bd8' },
  pink: { label: 'Pink', swatch: '#e8307a' },
  green: { label: 'Green', swatch: '#3a9a5b' },
  yellow: { label: 'Yellow', swatch: '#e0a800' },
}
