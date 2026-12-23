import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'DineVibe Studio: technology and marketing for restaurants'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The preview shown when someone shares the site's link. */
export default async function Image() {
  const mark = await readFile(join(process.cwd(), 'public/mark.png'), 'base64')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#ff8a7a', color: '#3d0f09' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${mark}`} width={92} height={92} alt="" style={{ borderRadius: 18, marginRight: 24, border: '2px solid #5b1a12' }} />
          DineVibe Studio
        </div>
        <div style={{ display: 'flex', fontSize: 78, lineHeight: 1.1, maxWidth: 980 }}>What does your restaurant need today?</div>
        <div style={{ display: 'flex', width: 160, height: 10, background: '#5b1a12', borderRadius: 5 }} />
      </div>
    ),
    size
  )
}
