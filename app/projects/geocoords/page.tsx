import type { Metadata } from 'next';
import StandaloneBuildView from '../components/StandaloneBuildView';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Geocoords | Earlier Build | Eloho Kennedy',
  description:
    'Earlier standalone web mapping tool for finding nearby services, checking distances, and getting step-by-step route directions.',
  alternates: {
    canonical: '/projects/geocoords',
  },
  openGraph: {
    title: 'Geocoords | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone web mapping tool for finding nearby services, checking distances, and getting step-by-step route directions.',
    url: 'https://eloho.dev/projects/geocoords',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Geocoords | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone web mapping tool built by Eloho Kennedy.',
    images: ['/Eloho-OG.png'],
  },
};

export default function GeocoordsPage() {
  return (
    <StandaloneBuildView
      name="Geocoords"
      category="Mapping & Location Finder"
      headline="An interactive browser mapping tool for locating nearby essentials, sorting by distance, and following step-by-step route directions."
      summary="Earlier demonstration build focused on location detection, interactive map views, distance sorting, and turn-by-turn routing directly in the browser."
      heroImage="/geocoords/homepage.png"
      heroAlt="Geocoords interactive mapping application preview"
      liveUrl="https://geocoords.eloho.dev/"
      githubUrl="https://github.com/duske953/geocoordinates"
      demoUrl="https://youtu.be/IxJxwV2Wjfg"
      overview={[
        'Arriving in an unfamiliar city often means searching for nearby fuel stations, pharmacies, ATMs, or hotels quickly without downloading a dedicated mobile app.',
        'Geocoords runs directly in the browser. It detects the visitor\u2019s location, plots nearby places on an interactive map, calculates distances, and provides clear step-by-step directions to the chosen destination.',
        'Results can be sorted by closest or furthest distance so visitors pick the most convenient stop in seconds.',
      ]}
      capabilities={[
        {
          title: 'Automatic location detection',
          description:
            'Centers the map around the user\u2019s current position so nearby services appear right away without manual address entry.',
        },
        {
          title: 'Interactive map & place search',
          description:
            'Displays essential nearby categories visually on the map alongside distance estimates.',
        },
        {
          title: 'Distance sorting',
          description:
            'Reorders results from nearest to furthest so users compare proximity at a glance.',
        },
        {
          title: 'Step-by-step route directions',
          description:
            'Generates clear turn-by-turn route instructions from the starting point to any selected place.',
        },
      ]}
      screens={[
        { title: 'Map view', src: '/geocoords/homepage.jpeg' },
        { title: 'Nearby places', src: '/geocoords/places.jpeg' },
        { title: 'Directions', src: '/geocoords/directions.jpeg' },
      ]}
      highlights={[
        'Browser-based geolocation with zero app install required',
        'Interactive map plotting with live distance calculations',
        'Step-by-step routing and nearest-first sorting',
        'Accessible layout across desktop and mobile browsers',
      ]}
      nextBuild={{
        name: 'Anonymo',
        category: 'Live Messaging Application',
        href: '/projects/anonymo',
      }}
    />
  );
}
