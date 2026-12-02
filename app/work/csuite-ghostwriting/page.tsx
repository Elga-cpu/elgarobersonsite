import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'C Suite Thought Leadership Sample — Elga Roberson',
  description: "LinkedIn thought leadership in a founder's voice on AI content strategy for enterprise audiences.",
}

export default function CSuiteGhostwriting() {
  return (
    <WorkLayout tag="Executive Ghostwriting" title="C Suite Thought Leadership Sample">
      <p className="mb-4 text-sm text-muted-foreground">
        Speculative work created for portfolio purposes.
      </p>
      <p className="mb-12 text-sm text-muted-foreground">
        The Voice: Founder and CEO, AI content company. Direct, candid, optimistic about AI without
        being naive about its limits. Talks to peers, not at them.
      </p>

      <div className="border-l-2 border-primary pl-6 sm:pl-8">
        <p className="mb-4 text-[1.0625rem] leading-relaxed text-foreground font-medium">
          Most people using AI for content are solving the wrong problem.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          They are asking: how do I produce more content faster? That is a legitimate operational
          question. But it is not the most valuable question AI can answer for a content organization.
          The more valuable question is: how do I learn faster what my audience actually wants?
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The teams I have seen get the most out of AI are not the ones running the most prompts. They
          are the ones who figured out how to close the feedback loop between what they publish and
          what they build next. AI did not help them write more. It helped them think faster.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          That distinction matters. Volume is not a content strategy. Velocity of learning is.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The best content operations I know right now look less like publishing machines and more
          like research departments that happen to publish. They are using AI to synthesize audience
          behavior, test angles before committing to full production, and surface the questions their
          community is already asking before they think to ask them out loud.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          If your AI strategy is primarily about throughput, you are leaving the more durable
          competitive advantage on the table. The organizations that will win in the next five years
          are the ones that got smarter about their audiences, not just faster at serving them. That
          is the bet worth making.
        </p>
      </div>
    </WorkLayout>
  )
}
