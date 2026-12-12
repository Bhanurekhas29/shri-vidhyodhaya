// Icons for the small cards on the Courses pages (shared by admin and website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const COURSE_ICONS = {
  leaf: { label: 'Leaf', Icon: svg(<><path d="M20 4C10 4 4 9 4 15c0 2.800 1.700 5 4.500 5C15 20 20 14 20 4zM4 21c2-4 5-7.500 9-10" /></>) },
  alphabet: { label: 'Alphabet', Icon: svg(<><path d="M3 18l4.500-12L12 18M4.600 14h5.800" /><path d="M14 9l3.500 5 3.500-5M17.500 14v4" /></>) },
  numbers: { label: 'Numbers', Icon: svg(<><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 8h2v4M8 16h8M13 8h3l-3 4h3" /></>) },
  palette: { label: 'Colours', Icon: svg(<><path d="M12 3a9 9 0 100 18c1.400 0 2-1 1.500-2.200-.5-1.200.2-2.300 1.500-2.300H17a4 4 0 004-4c0-5-4-9.500-9-9.500z" /><circle cx="8" cy="11" r="1" /><circle cx="12" cy="7.500" r="1" /><circle cx="16" cy="11" r="1" /></>) },
  book: { label: 'Open book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" /></>) },
  shapes: { label: 'Shapes', Icon: svg(<><path d="M7 3l4 7H3z" /><circle cx="17" cy="7" r="4" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h7v7h-7z" /></>) },
  star: { label: 'Star', Icon: svg(<><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></>) },
  heart: { label: 'Heart', Icon: svg(<><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" /></>) },
  bulb: { label: 'Light bulb', Icon: svg(<><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0012 3z" /></>) },
  music: { label: 'Music', Icon: svg(<><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>) },
  sun: { label: 'Sun', Icon: svg(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></>) },
  flask: { label: 'Science flask', Icon: svg(<><path d="M9 3h6M10 3v6L4.500 18.500A2 2 0 006.300 21h11.400a2 2 0 001.800-2.500L14 9V3M7.500 15h9" /></>) },
  globe: { label: 'Globe', Icon: svg(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>) },
}
