import Navbar from './components/Navbar';
import Hero from './routes/_index/components/Hero';
import ProblemsSolved from './routes/_index/components/ProblemsSolved';
import HowIHelp from './routes/_index/components/HowIHelp';
import SystemsShowcase from './routes/_index/components/SystemsShowcase';
import Approach from './routes/_index/components/Approach';
import Testimonial from './routes/_index/components/Testimonial';
import OtherBuilds from './routes/_index/components/OtherBuilds';
import Faq from './routes/_index/components/Faq';
import Cta from './components/Cta';
import ContactModal from './components/ContactModal';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemsSolved />
        <HowIHelp />
        <SystemsShowcase />
        <Approach />
        <Testimonial />
        <OtherBuilds />
        <Faq />

        <Cta
          heading="Need someone to build or fix an internal system?"
          description="Send a short note about your team, open role, or manual workflow. I reply within one business day."
        >
          <ContactModal
            btnText="Send a Message"
            className="bg-[#ECE8DF] hover:bg-[#F7F5F0] text-[#141513] rounded-lg px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
          />
          <Link
            href="/about-me"
            className="inline-flex items-center justify-center rounded-lg border border-[#F7F5F0]/35 bg-transparent hover:bg-[#F7F5F0]/10 px-5 py-3 text-sm font-medium text-[#F7F5F0] transition-colors"
          >
            Read My Background
          </Link>
        </Cta>
      </main>
    </>
  );
}
