import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Editorial Decision Framework — Elga Roberson',
  description: 'AI assisted OKR pipeline governing a 300 person writing organization from brief to performance lock.',
}

export default function AIEditorialFramework() {
  return (
    <WorkLayout tag="AI Systems" title="Building an AI Assisted Editorial Decision Framework for a Live Service Content Pipeline">
      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Problem</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          At peak, running 150+ original story projects simultaneously across a 300 person writer
          network, with new pilots entering the pipeline every week. Every story required an approval
          decision: advance to the next phase, revise, or kill. Those decisions had to be fast,
          consistent, defensible, and tied to real performance outcomes. Without a structured framework,
          approvals became subjective, writer development stalled, and the pipeline could not scale
          without breaking.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">What I Built</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          I developed a tier based editorial decision framework that governed every story from pilot
          through completion, designed to be queryable by AI tools and directly connected to production
          metrics and OKRs.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The framework classified stories by performance tier on submission, with clear decision logic
          at each level. Stories were evaluated for immediate advancement or elimination based on
          demonstrated craft. Stories below metrics entered a structured revision cycle with defined
          improvement thresholds, with one strategic exception: a first worldwide release received
          automatic completion approval as an investment in long term writer development, regardless
          of tier placement.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Editorial discretion was codified as a formal criterion: market fit, audience resonance,
          and unique value were defined inputs that could override tier logic when the case was clear
          and documented. This prevented both over rigidity and inconsistency.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          The framework was built to be machine readable. AI tools could ingest a story's tier score,
          revision history, author track record, and editorial flags and surface a recommended decision
          with the reasoning, which a human producer then reviewed, overrode if necessary, and approved.
          The AI accelerated the decision cycle. The producer owned the outcome.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">What Changed</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Decision velocity improved across the pipeline. Producers spent less time deliberating on
          clear cases and more time on the genuinely ambiguous ones where human judgment mattered most.
          Writer development became more deliberate. The framework surfaced patterns in which authors
          were improving across cycles and which were stalling, enabling targeted intervention before
          a project became a loss.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          OKR tracking became more precise. Because every decision was tied to defined criteria and
          logged, the team could measure what percentage of pilots were advancing at each tier, where
          the pipeline was losing quality, and what interventions were producing measurable improvement.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">What It Proved</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          A well structured decision framework is itself an AI asset. The clearer and more consistently
          applied the logic, the more effectively AI tools can support and accelerate the humans using
          it. The framework did not remove producer judgment. It freed producers to exercise it where
          it mattered most.
        </p>
      </section>
    </WorkLayout>
  )
}
