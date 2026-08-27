import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#050505',
          color: '#FF3535',
          fontSize: 24,
          fontWeight: 800,
          borderRadius: 6,
          border: '2px solid #FF3535',
          fontFamily: 'sans-serif',
        }}
      >
        !
      </div>
    ),
    size,
  )
}
