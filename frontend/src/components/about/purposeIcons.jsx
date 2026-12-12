// Icons for the About "Our Purpose" items (shared by admin and website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const PURP_ICONS = {
  bulb: { label: 'Light bulb', Icon: svg(<><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0012 3z" /></>) },
  compass: { label: 'Compass', Icon: svg(<><circle cx="12" cy="12" r="9" /><path d="M15.500 8.500l-2 5-5 2 2-5z" /></>) },
  hand: { label: 'Caring hand', Icon: svg(<><path d="M3 15h3l4 2.500h5a2 2 0 000-4h-3M6 14.500l6.500-1.500M11 8.200c-.8-1.400.2-3.200 1.800-3.200 1 0 1.700.6 2.200 1.300.5-.7 1.200-1.300 2.200-1.300 1.600 0 2.600 1.800 1.800 3.200-.7 1.300-2.800 3-4 3.800-1.200-.8-3.300-2.500-4-3.800z" /></>) },
  book: { label: 'Open book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" /></>) },
  star: { label: 'Star', Icon: svg(<><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></>) },
  heart: { label: 'Heart', Icon: svg(<><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" /></>) },
}
