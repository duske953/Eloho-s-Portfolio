import type { Metadata } from 'next';
import StandaloneBuildView from '../components/StandaloneBuildView';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'RockIns | Earlier Build | Eloho Kennedy',
  description:
    'Earlier standalone hotel booking web application with guest accounts, room browsing, reviews, bookmarks, and online checkout.',
  alternates: {
    canonical: '/projects/rockins',
  },
  openGraph: {
    title: 'RockIns | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone hotel booking web application with guest accounts, room browsing, reviews, bookmarks, and online checkout.',
    url: 'https://eloho.dev/projects/rockins',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RockIns | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone hotel booking web application built by Eloho Kennedy.',
    images: ['/Eloho-OG.png'],
  },
};

export default function RockInsPage() {
  return (
    <StandaloneBuildView
      name="RockIns"
      category="Hotel Booking Application"
      headline="A standalone booking application allowing guests to browse rooms, compare reviews, save favorites, and confirm reservations online."
      summary="Earlier demonstration build exploring end-to-end hospitality booking flows: guest accounts, room discovery, automated booking confirmations, and online payment checkout."
      heroImage="/rockins/homepage.png"
      heroAlt="RockIns hotel booking application preview"
      liveUrl="https://rockins.eloho.dev/"
      githubUrl="https://github.com/duske953/HOTEL"
      demoUrl="https://youtu.be/tSCUbwa_mdQ"
      overview={[
        'Many smaller hotels still handle reservations through phone calls and walk-ins. Guests have no clear way to inspect rooms, check pricing, or confirm a stay ahead of time.',
        'RockIns was built as a standalone application covering the full booking flow in one place. Visitors browse available rooms with photos and amenities, read past guest reviews, save rooms for later, and complete checkout online.',
        'Once a guest reserves a room, confirmation emails go out automatically and bookings stay visible inside the guest account dashboard.',
      ]}
      capabilities={[
        {
          title: 'Guest accounts & dashboard',
          description:
            'Visitors register personal accounts to review past reservations, manage active stays, and update account details without calling the front desk.',
        },
        {
          title: 'Room browsing & reviews',
          description:
            'Each listing displays room details, pricing, and guest feedback so travelers can compare options before reserving.',
        },
        {
          title: 'Saved bookmarks',
          description:
            'Guests bookmark rooms they are considering and return directly to them when ready to book.',
        },
        {
          title: 'Online payment checkout',
          description:
            'Connected online checkout lets guests pay and confirm their stay directly from a phone or laptop.',
        },
        {
          title: 'Automated confirmation emails',
          description:
            'Account and reservation emails trigger automatically when guests sign up or complete a booking.',
        },
      ]}
      screens={[
        { title: 'Homepage', src: '/rockins/homepage.jpeg' },
        { title: 'Rooms list', src: '/rockins/rooms.jpeg' },
        { title: 'Room details', src: '/rockins/room.jpeg' },
        { title: 'Reviews', src: '/rockins/review.jpeg' },
        { title: 'Bookmarks', src: '/rockins/bookmarks.jpeg' },
        { title: 'Checkout', src: '/rockins/stripe.jpeg' },
        { title: 'Account profile', src: '/rockins/profile.jpeg' },
        { title: 'Sign in', src: '/rockins/login.jpeg' },
        { title: 'Sign up', src: '/rockins/signup.jpeg' },
      ]}
      highlights={[
        'End-to-end reservation flow from room search to payment confirmation',
        'Personal account management, saved bookmarks, and guest reviews',
        'Automated transactional email confirmations',
        'Responsive layout across phone and desktop screens',
      ]}
      nextBuild={{
        name: 'Byte-Cart',
        category: 'Online Storefront',
        href: '/projects/byte-cart',
      }}
    />
  );
}
