import { useRef, useState } from 'react'
import { upload } from '../../services/api.js'
import { InfoIcon, AlertIcon, TrashIcon, PlayIcon } from './Icons.jsx'
import '../styles/video-source.css'

export const VIDEO_MAX_MB = 100

// Admin field for one video: upload a file OR paste a social media link.
// item = { video: {file,url} | null, url: '' }. onChange(patch) updates item.
export default function VideoSource({ id, item, onChange }) {
  const [mode, setMode] = useState(item.video ? 'upload' : 'link')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const input = useRef(null)

  const choose = (m) => {
    setMode(m)
    setErr('')
    // Only one source is kept: switching clears the other
    onChange(m === 'upload' ? { url: '' } : { video: null })
  }

  async function pick(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setErr('')
    if (!/\.(mp4|webm)$/i.test(file.name)) return setErr('Use an MP4 or WebM video')
    if (file.size > VIDEO_MAX_MB * 1048576) return setErr(`This video is ${Math.round(file.size / 1048576)} MB. The limit is ${VIDEO_MAX_MB} MB. Use a smaller file or a social media link.`)
    const fd = new FormData()
    fd.append('file', file)
    setBusy(true)
    const res = await upload('/admin/video-upload.php', fd)
    setBusy(false)
    if (!res.success) return setErr(res.message || 'Could not upload the video')
    onChange({ video: { file: res.file, url: res.url }, url: '' })
  }

  return (
    <div className="vsrc">
      <span className="av-lbl">Video</span>
      <div className="vsrc-tabs" role="group" aria-label="Video source">
        <button type="button" className={mode === 'upload' ? 'on' : ''} aria-pressed={mode === 'upload'} onClick={() => choose('upload')}>Upload video</button>
        <button type="button" className={mode === 'link' ? 'on' : ''} aria-pressed={mode === 'link'} onClick={() => choose('link')}>Social media link</button>
      </div>

      {mode === 'upload' ? (
        <div className="vsrc-box">
          {item.video && (
            <div className="vsrc-file">
              <video src={item.video.url} controls preload="metadata" />
              <button type="button" className="btn-sm remove" onClick={() => onChange({ video: null })}><TrashIcon /> Remove video</button>
            </div>
          )}
          <input ref={input} type="file" accept="video/mp4,video/webm,.mp4,.webm" hidden onChange={pick} />
          <button type="button" className="btn-sm vsrc-up" onClick={() => input.current?.click()} disabled={busy}>
            <PlayIcon /> {busy ? 'Uploading… please wait' : item.video ? 'Choose a different video' : 'Choose video'}
          </button>
          <span className="hint vsrc-rule"><InfoIcon /> MP4 or WebM only. Maximum {VIDEO_MAX_MB} MB per video. Under 50 MB loads fastest for visitors. For longer videos, use a social media link.</span>
        </div>
      ) : (
        <div className="vsrc-box">
          <div className="fld"><input id={id} value={item.url} onChange={(e) => onChange({ url: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." /></div>
          <span className="hint vsrc-rule"><InfoIcon /> YouTube, Instagram, Facebook, Twitter / X or Vimeo link starting with https://. It plays in a pop-up on the page. Empty hides the play button.</span>
        </div>
      )}
      {err && <p className="form-err" role="alert"><AlertIcon /> {err}</p>}
    </div>
  )
}
