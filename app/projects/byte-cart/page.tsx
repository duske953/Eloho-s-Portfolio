import type { Metadata } from 'next';
import StandaloneBuildView from '../components/StandaloneBuildView';
import { DEFAULT_OG_IMAGES } from '~/lib/seo';

export const metadata: Metadata = {
  title: 'Byte-Cart | Earlier Build | Eloho Kennedy',
  description:
    'Earlier standalone e-commerce application with customer accounts, product categories, shopping cart, order dashboard, and online checkout.',
  alternates: {
    canonical: '/projects/byte-cart',
  },
  openGraph: {
    title: 'Byte-Cart | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone e-commerce application with customer accounts, product categories, shopping cart, order dashboard, and online checkout.',
    url: 'https://eloho.dev/projects/byte-cart',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Byte-Cart | Earlier Build | Eloho Kennedy',
    description:
      'Earlier standalone e-commerce web application built by Eloho Kennedy.',
    images: ['/Eloho-OG.png'],
  },
};

export default function ByteCartPage() {
  return (
    <StandaloneBuildView
      name="Byte-Cart"
      category="Online Storefront"
      headline="A standalone electronics storefront with customer accounts, category browsing, cart management, and online checkout."
      summary="Earlier demonstration build covering full online retail flows: product discovery, saved shopping carts, customer account dashboards, order emails, and checkout."
      heroImage="/byte-cart/homepage.png"
      heroAlt="Byte-Cart online storefront preview"
      liveUrl="https://bytecart.eloho.dev/"
      githubUrl="https://github.com/duske953/Tech-Freak"
      demoUrl="https://www.youtube.com/watch?v=YZ0K683hgqY"
      overview={[
        'Retailers that rely only on walk-in foot traffic miss buyers who compare electronics and prices online before deciding where to purchase.',
        'Byte-Cart was built as a standalone storefront covering the full shopping workflow. Shoppers filter products by category, inspect product details, manage quantities in their cart, and complete payment online.',
        'Each customer gets an account area to view order history and profile settings, paired with automated confirmation emails on signup and purchase.',
      ]}
      capabilities={[
        {
          title: 'Catalog & category browsing',
          description:
            'Shoppers browse products by category, inspect specifications, and compare items cleanly across mobile and desktop screens.',
        },
        {
          title: 'Shopping cart management',
          description:
            'Buyers add items, adjust quantities, review totals, and move straight into checkout when ready.',
        },
        {
          title: 'Customer accounts & dashboard',
          description:
            'Signed-in buyers manage profile settings and review completed orders from one account view.',
        },
        {
          title: 'Online payment checkout',
          description:
            'Integrated online payment flow confirms purchases automatically and records completed orders.',
        },
        {
          title: 'Order email notifications',
          description:
            'Automated emails keep customers informed when they register an account or complete an order.',
        },
      ]}
      screens={[
        { title: 'Homepage', src: '/byte-cart/homepage.jpeg' },
        { title: 'Categories', src: '/byte-cart/products.jpeg' },
        { title: 'Product view', src: '/byte-cart/product.jpeg' },
        { title: 'Shopping cart', src: '/byte-cart/cart.jpeg' },
        { title: 'Checkout', src: '/byte-cart/stripe.jpeg' },
        { title: 'Account access', src: '/byte-cart/auth.jpeg' },
        { title: 'Profile', src: '/byte-cart/profile.jpeg' },
      ]}
      highlights={[
        'Complete storefront flow from category browsing to paid order',
        'Account registration, profile management, and order history',
        'Automated email confirmations for key customer actions',
        'Reliable cart updates and online checkout flow',
      ]}
      nextBuild={{
        name: 'Geocoords',
        category: 'Mapping & Location Finder',
        href: '/projects/geocoords',
      }}
    />
  );
}
