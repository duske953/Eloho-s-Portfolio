import type { Metadata } from 'next';
import Navbar from './components/Navbar';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};
import Hero from './routes/_index/components/Hero';
import ProblemsSolved from './routes/_index/components/ProblemsSolved';
import WorkflowStage from './routes/_index/components/WorkflowStage';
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
      <main id="top">
        <Hero />
        <ProblemsSolved />
        <WorkflowStage />
        <HowIHelp />
        <SystemsShowcase />
        <Approach />
        <Testimonial />
        <OtherBuilds />
        <Faq />

        <Cta
          heading="Ready to replace one manual bottleneck?"
          description="Send a short note about how your team runs the process today. I reply within one business day to schedule a 20 to 30 minute workflow walkthrough and scope one clear first step."
        >
          <ContactModal
            btnText="Talk Through Your Workflow"
            className="bg-[#FCFBFA] hover:bg-white text-[#141513] rounded-full px-6 py-3 h-auto text-sm font-semibold border-none shadow-none"
          />
          <Link
            href="/about-me"
            className="inline-flex items-center justify-center rounded-full border border-[#FCFBFA]/35 bg-transparent hover:bg-[#FCFBFA]/10 px-5 py-3 text-sm font-medium text-[#FCFBFA] transition-colors"
          >
            Read My Background
          </Link>
        </Cta>
      </main>
    </>
  );
}
