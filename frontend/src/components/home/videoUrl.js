// Find the YouTube video id in a link (watch, youtu.be, shorts or embed); empty if not YouTube
export function youtubeId(url) {
  const m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/.exec(url || '')
  return m ? m[1] : ''
}

// Where a pasted link comes from and the address to put in the pop-up player.
// Returns { kind, embed } or null when the link is not one of the supported sites.
export function videoEmbed(url) {
  const u = url || ''
  const yt = youtubeId(u)
  if (yt) return { kind: 'YouTube', embed: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0` }
  let m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(u)
  if (m) return { kind: 'Vimeo', embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1` }
  m = /instagram\.com\/(p|reel|tv)\/([\w-]+)/.exec(u)
  if (m) return { kind: 'Instagram', embed: `https://www.instagram.com/${m[1]}/${m[2]}/embed`, tall: true }
  m = /(?:twitter\.com|x\.com)\/[^/]+\/status\/(\d+)/.exec(u)
  if (m) return { kind: 'Twitter / X', embed: `https://platform.twitter.com/embed/Tweet.html?id=${m[1]}`, tall: true }
  if (/facebook\.com|fb\.watch|fb\.com/.test(u)) return { kind: 'Facebook', embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&autoplay=true` }
  return null
}

// Small picture for a video: the chosen photo, or the YouTube cover
export const videoThumb = (v) => v.photo?.url || (youtubeId(v.url) ? `https://img.youtube.com/vi/${youtubeId(v.url)}/hqdefault.jpg` : '')

// A video can be played when it has an uploaded file or a link
export const hasVideo = (v) => Boolean(v?.video?.url || v?.url)
