import { STEM_ICONS } from './stemTheme.jsx'
import { BEYOND_ICONS } from './beyondTheme.jsx'

// Icons for the caption pills in "Our Little Champions"
export const CHAMP_ICONS = {
  robot: STEM_ICONS.robot,
  craft: { ...BEYOND_ICONS.craft, label: 'Art' },
  heart: BEYOND_ICONS.heart,
  mic: BEYOND_ICONS.mic,
  star: BEYOND_ICONS.star,
  music: BEYOND_ICONS.music,
  run: BEYOND_ICONS.run,
  rocket: STEM_ICONS.rocket,
  bulb: STEM_ICONS.bulb,
}
