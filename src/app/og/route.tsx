import { NextRequest } from 'next/server';
import { ImageResponse } from 'next/og';
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const logoUrl = new URL('/images/logo.svg', request.url);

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
            background: 'linear-gradient(135deg, #181B25 0%, #181B25 50%, #8C71F6 100%)',
          }}
        >
          <img
            src={logoUrl.href}
            alt="HNV Technolabs"
            style={{
              width: 120,
              height: 100,
              marginBottom: 32,
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 84,
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-2px',
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              HNV Technolabs
            </span>
          </div>

          <div
            style={{
              width: 300,
              height: 4,
              background: '#C6BDFA',
              borderRadius: 2,
              marginTop: 36,
              marginBottom: 28,
              opacity: 0.8,
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontWeight: 400,
                color: '#f0f0f0',
                textAlign: 'center',
                maxWidth: 900,
                lineHeight: 1.4,
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              High-performance Android and iOS mobile applications from concept to launch.
            </span>
            <span
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: '#ffffff',
                marginTop: 10,
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              Android Development • iOS Development • Cross-Platform • UI/UX Design
            </span>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 12,
              background: '#C6BDFA',
            }}
          />
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      }
    );
  } catch (error) {
    console.error('OG Image generation failed:', error);
    return new Response('Failed to generate OG image', { status: 500 });
  }
}
