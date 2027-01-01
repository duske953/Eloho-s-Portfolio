import { RailTicks, Reveal } from '~/components/Motion';
import WorkflowCanvas from './WorkflowCanvas';

export default function WorkflowStage() {
  return (
    <section className="relative section-rails bg-[#F5F4F0] py-20 sm:py-28 border-b border-[#141513]/[0.12]">
      <div className="dossier-container space-y-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="display-h2">
              From chasing updates{' '}
              <span className="text-[#646159]">to clear daily control.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#4A4943] leading-relaxed">
            See how replacing manual handoffs gives staff simpler daily entry,
            managers fewer follow-ups, and directors live operational
            visibility.
          </p>
        </Reveal>

        <Reveal>
          <div className="workflow-stage-dots rounded-[26px] border border-[#141513]/[0.1] p-4 sm:p-7 lg:p-9">
            <WorkflowCanvas />
          </div>
        </Reveal>
      </div>
      <RailTicks />
    </section>
  );
}
