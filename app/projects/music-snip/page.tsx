import type { Metadata } from 'next';
import StandaloneBuildView from '../components/StandaloneBuildView';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Music Snip | Earlier Build | Eloho Kennedy',
  description:
    'Earlier standalone music discovery web application for searching tracks, browsing trending albums, playing 30-second previews, and saving favorites.',
  alternates: {
    canonical: '/projects/music-snip',
  },
  openGraph: {
    title: 'Music Snip | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone music discovery web application for searching tracks, browsing trending albums, playing 30-second previews, and saving favorites.',
    url: 'https://eloho.dev/projects/music-snip',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Music Snip | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone music discovery web application built by Eloho Kennedy.',
    images: ['/Eloho-OG.png'],
  },
};

export default function MusicSnipPage() {
  return (
    <StandaloneBuildView
      name="Music Snip"
      category="Audio Discovery Application"
      headline="A music discovery application for searching artists and albums, playing 30-second track previews, and saving favorites."
      summary="Earlier demonstration build focused on fast search, trending charts, instant 30-second audio playback, and a saved favorites list."
      heroImage="/music-snip/homepage.png"
      heroAlt="Music Snip audio discovery application preview"
      liveUrl="https://music.eloho.dev/"
      githubUrl="https://github.com/duske953/preview-music"
      demoUrl="https://youtu.be/t6MPgJzveXg"
      overview={[
        'Discovering new tracks often takes minutes of skipping through long intros before knowing whether a song fits a playlist.',
        'Music Snip speeds up track discovery by playing a 30-second preview clip directly from search results or trending charts. Listeners can browse popular songs and albums, search by artist or title, and bookmark tracks they want to revisit.',
        'The layout stays focused on search, playback, and saved tracks so listeners move quickly between previews.',
      ]}
      capabilities={[
        {
          title: '30-second audio previews',
          description:
            'Plays a short clip of any listed track directly in the browser so listeners can sample songs quickly.',
        },
        {
          title: 'Artist, album & track search',
          description:
            'Lets visitors look up specific artists, albums, or songs cleanly from one search bar.',
        },
        {
          title: 'Trending songs & albums',
          description:
            'Surfaces popular releases and active charts for quick browsing.',
        },
        {
          title: 'Saved favorites',
          description:
            'Allows listeners to bookmark tracks they enjoy and return to them in one list.',
        },
      ]}
      screens={[
        { title: 'Homepage', src: '/music-snip/homepage.jpeg' },
        { title: 'Trending songs', src: '/music-snip/songs.jpeg' },
        { title: 'Trending albums', src: '/music-snip/albums.jpeg' },
        { title: 'Album details', src: '/music-snip/album.jpeg' },
      ]}
      highlights={[
        'Instant 30-second browser audio previews',
        'Unified search across artists, albums, and tracks',
        'Dedicated trending songs and albums views',
        'Lightweight bookmarking for saved favorites',
      ]}
      nextBuild={{
        name: 'RockIns',
        category: 'Hotel Booking Application',
        href: '/projects/rockins',
      }}
    />
  );
}
