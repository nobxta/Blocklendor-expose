import { ImageResponse } from 'next/og'

export const alt =
  'Blocklender is a scam — do not send them your XRP. Evidence, victim reports and security verdicts.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050505',
          padding: 64,
          border: '3px solid #FF3535',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top rule */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: '#FF3535',
              display: 'flex',
            }}
          />
          <div
            style={{
              color: '#FF3535',
              fontSize: 21,
              letterSpacing: 5,
              fontWeight: 600,
              display: 'flex',
            }}
          >
            ACTIVE CONSUMER WARNING
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              color: '#F5F5F5',
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1,
              display: 'flex',
            }}
          >
            BLOCKLENDER
          </div>
          <div
            style={{
              color: '#FF3535',
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1,
              display: 'flex',
              marginTop: 4,
            }}
          >
            IS A SCAM.
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              marginTop: 30,
            }}
          >
            <div
              style={{
                color: '#FF3535',
                fontSize: 34,
                fontWeight: 700,
                display: 'flex',
              }}
            >
              DON&rsquo;T SEND THEM YOUR XRP.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 20 }}>
            <div
              style={{
                color: '#FF3535',
                fontSize: 24,
                display: 'flex',
                border: '1px solid rgba(255,53,53,0.4)',
                borderRadius: 8,
                padding: '6px 16px',
                background: 'rgba(255,53,53,0.08)',
              }}
            >
              blocklender.app
            </div>
            <div style={{ color: '#6B6B73', fontSize: 22, display: 'flex' }}>
              12% APR &middot; XRP LENDING &middot; CURRENTLY ONLINE
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 26,
          }}
        >
          <div style={{ color: '#A1A1AA', fontSize: 22, letterSpacing: 1, display: 'flex' }}>
            Evidence · Victim Reports · Security Analysis
          </div>
          <div style={{ color: '#F5F5F5', fontSize: 22, fontWeight: 700, display: 'flex' }}>
            EXPOSED.
          </div>
        </div>
      </div>
    ),
    size,
  )
}
