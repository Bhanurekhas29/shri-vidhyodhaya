// Icons and colours the Advantages cards can use (shared by the admin and the website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const ADV_ICONS = {
  leaf: { label: 'Leaf', Icon: svg(<><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" /><path d="M5 19c2-5 5-8 9-10" /></>) },
  book: { label: 'Book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2z" /><path d="M12 6v14" /></>) },
  brush: { label: 'Brush', Icon: svg(<><path d="M20 4L10 14" /><path d="M8.500 12.500c-2 0-3.500 1.500-3.500 3.500 0 1-.5 2-2 3 3 .5 7 .5 8.500-2 .5-1 .5-2-.5-3z" /></>) },
  heart: { label: 'Care', Icon: svg(<><circle cx="12" cy="5.500" r="2.500" /><path d="M12 21c-5-3.500-8-6-8-9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 3-3 5.500-8 9z" /></>) },
  star: { label: 'Star', Icon: svg(<path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" />) },
  shield: { label: 'Safety', Icon: svg(<><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>) },
  bulb: { label: 'Idea', Icon: svg(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.500 10.900c.7.600 1 1.300 1 2.100h5c0-.8.300-1.500 1-2.100A6 6 0 0 0 12 3z" /></>) },
  users: { label: 'Community', Icon: svg(<><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6" /><path d="M16 4.500a3.500 3.500 0 0 1 0 7M18 14c2.100.7 3.500 2.600 3.500 6" /></>) },
  bus: { label: 'Bus', Icon: svg(<><rect x="4" y="4" width="16" height="13" rx="3" /><path d="M4 11h16M7 17v3M17 17v3" /><circle cx="8" cy="14" r=".6" /><circle cx="16" cy="14" r=".6" /></>) },
}

// Card colours: background and the text colour that reads well on it
export const ADV_COLORS = {
  pink: { label: 'Pink', bg: '#ec2f77' },
  yellow: { label: 'Yellow', bg: '#f6c90e' },
  teal: { label: 'Teal', bg: '#139aa8' },
  green: { label: 'Green', bg: '#60a848' },
  purple: { label: 'Purple', bg: '#7950c7' },
  orange: { label: 'Orange', bg: '#e8861a' },
  blue: { label: 'Navy', bg: '#1c2c4b' },
}
