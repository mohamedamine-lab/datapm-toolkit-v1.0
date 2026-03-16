import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'DataPM — AI-powered PMO document generation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #060B18 0%, #0D1424 50%, #0A1230 100%)',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 600,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(91, 127, 255, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        {/* Logo text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: '2px solid #5B7FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              color: '#5B7FFF',
              fontWeight: 800,
            }}
          >
            D
          </div>
          <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: -1 }}>
            <span style={{ color: '#5B7FFF' }}>Data</span>
            <span style={{ color: '#F0F4FF' }}>PM</span>
          </span>
        </div>
        {/* Headline */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: '#F0F4FF',
            textAlign: 'center',
            lineHeight: 1.1,
            maxWidth: 800,
            marginBottom: 20,
          }}
        >
          Stop writing project docs from scratch
        </div>
        {/* Sub */}
        <div
          style={{
            fontSize: 22,
            color: '#8899BB',
            textAlign: 'center',
            maxWidth: 600,
          }}
        >
          Generate professional PMO artifacts in seconds
        </div>
      </div>
    ),
    { ...size }
  );
}
