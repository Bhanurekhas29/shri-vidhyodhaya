// Colours and icons for the About "How We Help Children Grow" cards (shared by admin and website)
const svg = (paths) => () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths}</svg>
)

export const GROW_ICONS = {
  flask: { label: 'Science flask', Icon: svg(<><path d="M9 3h6M10 3v6L4.500 18.500A2 2 0 006.200 21.500h11.600a2 2 0 001.700-3L14 9V3M7.500 15h9" /></>) },
  cube: { label: '3D cube', Icon: svg(<><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500" /></>) },
  sprout: { label: 'Sprout', Icon: svg(<><path d="M12 21v-8M12 13c0-4 3-6.500 7-6.500 0 4-2.500 6.500-7 6.500zM12 15c0-3-2.200-5-5.500-5 0 3 2 5 5.500 5zM8 21h8" /></>) },
  palette: { label: 'Palette', Icon: svg(<><path d="M12 3a9 9 0 100 18c1.500 0 2-1 1.500-2.200-.5-1.300.3-2.300 1.700-2.300H18a3 3 0 003-3c0-5-4-10.500-9-10.500z" /><circle cx="7.500" cy="11" r="1" /><circle cx="10.500" cy="7" r="1" /><circle cx="15.500" cy="7.500" r="1" /></>) },
  spell: { label: 'Spelling', Icon: svg(<><path d="M3 17l4-11 4 11M4.500 13h5M13 17l3 3 5-6" /></>) },
  music: { label: 'Music', Icon: svg(<><path d="M9 18V6l11-2v12" /><circle cx="6.500" cy="18" r="2.500" /><circle cx="17.500" cy="16" r="2.500" /></>) },
  book: { label: 'Book', Icon: svg(<><path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" /></>) },
  star: { label: 'Star', Icon: svg(<><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></>) },
  heart: { label: 'Heart', Icon: svg(<><path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" /></>) },
}

// Card colours: swatch is shown in the admin
export const GROW_THEMES = {
  pink: { label: 'Pink', swatch: '#ee2f78' },
  yellow: { label: 'Yellow', swatch: '#ebbe14' },
  green: { label: 'Green', swatch: '#28b958' },
  teal: { label: 'Teal', swatch: '#159fae' },
  purple: { label: 'Purple', swatch: '#7950c7' },
  orange: { label: 'Orange', swatch: '#f08a0c' },
  blue: { label: 'Blue', swatch: '#2f6fd8' },
}
