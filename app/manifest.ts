import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Blocklender Scam Warning — Evidence Archive',
    short_name: 'Blocklender Warning',
    description:
      'Consumer warning and evidence archive documenting the Blocklender XRP lending scam.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    categories: ['news', 'education', 'finance'],
    lang: 'en',
    icons: [{ src: '/icon', sizes: '32x32', type: 'image/png' }],
  }
}
