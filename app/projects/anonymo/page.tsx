import type { Metadata } from 'next';
import StandaloneBuildView from '../components/StandaloneBuildView';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Anonymo | Earlier Build | Eloho Kennedy',
  description:
    'Earlier standalone live chat web application with temporary session-only messaging, random usernames, typing indicators, and timestamps.',
  alternates: {
    canonical: '/projects/anonymo',
  },
  openGraph: {
    title: 'Anonymo | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone live chat web application with temporary session-only messaging, random usernames, typing indicators, and timestamps.',
    url: 'https://eloho.dev/projects/anonymo',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anonymo | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone live chat web application built by Eloho Kennedy.',
    images: ['/Eloho-OG.png'],
  },
};

export default function AnonymoPage() {
  return (
    <StandaloneBuildView
      name="Anonymo"
      category="Live Messaging Application"
      headline="A real-time browser chat application built around temporary, session-only conversations without user accounts or saved chat history."
      summary="Earlier demonstration build exploring real-time two-way browser messaging, temporary session identities, live typing indicators, and automatic message clearing."
      heroImage="/anonymo/homepage.png"
      heroAlt="Anonymo live messaging application preview"
      liveUrl="https://anonymo.eloho.dev/"
      githubUrl="https://github.com/duske953/chatapplication-frontend"
      demoUrl="https://youtu.be/oljFL41ISN8"
      overview={[
        'Most messaging platforms require creating an account and store conversation logs indefinitely. For quick, private conversations, people often want a lightweight space that leaves nothing behind.',
        'Anonymo opens directly into a live conversation using a randomly generated session handle. Messages deliver instantly with live typing status and timestamps, then clear automatically once the browser session closes.',
        'Because nothing is written to a persistent account profile, conversations stay strictly within the active session.',
      ]}
      capabilities={[
        {
          title: 'Instant entry with random handles',
          description:
            'Each visitor receives a temporary random username upon opening the page so conversations start immediately.',
        },
        {
          title: 'Session-only messages',
          description:
            'Messages live only inside the active browser session and disappear automatically when the visitor leaves.',
        },
        {
          title: 'Live typing indicator',
          description:
            'Displays when the other participant is composing a reply so exchanges feel responsive.',
        },
        {
          title: 'Message timestamps',
          description:
            'Marks each message with its send time for easy reading during active conversations.',
        },
      ]}
      screens={[{ title: 'Chat interface', src: '/anonymo/homepage.jpeg' }]}
      highlights={[
        'Instant two-way message delivery in the browser',
        'Temporary session handles with zero signup friction',
        'Live typing status and per-message timestamps',
        'Automatic session clearing with no stored message history',
      ]}
      nextBuild={{
        name: 'Music Snip',
        category: 'Audio Discovery Application',
        href: '/projects/music-snip',
      }}
    />
  );
}
