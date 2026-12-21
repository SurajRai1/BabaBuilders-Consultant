import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.shortName,
    description:
      'Architectural planning, municipal naksha pass, 3D house design, and turnkey construction consultancy in Itahari, Sunsari, Nepal.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1A2320',
    theme_color: '#2B3530',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
