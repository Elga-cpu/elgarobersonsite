import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Live Service Content Pipeline — Elga Roberson',
  description: 'The 6 phase production system behind 52 stories per year, from intake through 21 day performance lock.',
}

export default function LiveServicePipeline() {
  return (
    <WorkLayout tag="Production Operations" title="Live Service Content Pipeline">
      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Overview</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          At peak operations, the content pipeline ran 100+ original stories simultaneously across a
          300 person writer network, shipping new content on a weekly live service cadence with zero
          missed milestones over six years. This document outlines the production lifecycle that made
          that possible, from initial intake through live release.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 1: Intake and Brief</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Every story begins with a structured intake process. Writers submit a concept that includes
          the story's trope classification, target audience community, protagonist and love interest
          profiles, core romantic tension, and a proposed three act narrative arc.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The intake is reviewed against the editorial tier framework. Stories that meet the threshold
          advance to briefing. Stories that do not are returned with specific developmental notes and
          a revision window.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Approved concepts receive a customized creative brief that includes audience specific voice
          guidelines, trope architecture benchmarks, pacing expectations by act, premium choice
          recommendations and placement guidance, and cliffhanger criteria for each episode break.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 2: Pilot 1 and A/B Testing</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The writer develops the first five episodes of the story, the pilot package. This is the
          primary quality gate. The pilot is A/B tested with live audience segments to generate
          initial engagement data and performance metrics alongside the editorial review. Both the
          data and the editorial assessment inform the advancement decision.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          The pilot is reviewed against four criteria: narrative tension, spend, and retention. Pilots
          that meet all criteria and hit metrics advance directly to Pilot 2. Pilots that do not meet
          the requirements enter a structured revision cycle with targeted notes and a defined
          improvement threshold.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 3: Pilot 2 and Metric Threshold</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Stories that do not move into completion phase for worldwide release from Pilot 1 receive
          one additional opportunity. The story remains at five chapters with targeted edits applied
          to the specific areas flagged in review. Performance is re evaluated against the same metric
          threshold. Stories that meet it advance. Stories that do not are concluded at this phase.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Stories that pass Pilot 2 review are greenlit for full series completion. The greenlight
          triggers a production plan: episode count, delivery schedule, milestone dates, premium
          choice placement, and release window assignment. All of this is tracked in Jira and becomes
          the live record for the project.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 4: Full Series Production</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Writers deliver episodes on a rolling schedule against milestone dates. Each delivery is
          reviewed for quality, consistency, and platform compliance. Writers receive one last chance
          for revisions after the story has been accepted. Revisions are returned within 48 hours
          with specific notes. The production team tracks delivery velocity, milestone adherence, and
          quality scores across all active projects simultaneously using Jira dashboards and weekly
          standup reviews.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          If a writer is tracking behind pace or quality is drifting, intervention happens at the
          milestone level before it becomes a delivery problem.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 5: Final Review, Quality Control, and Release Prep</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Completed series undergo an extensive quality control process before release preparation
          begins. This includes final editorial review against platform voice and tone standards,
          compliance check against app store and platform content policies, continuity review across
          all episodes for character, plot, and tone consistency, and technical preparation for
          release formatting.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Stories that do not pass quality control re enter revision before release prep proceeds.
          No story ships until it meets the full standard. Release windows are assigned based on
          audience data, seasonal programming strategy, and pipeline volume. Marketing assets and
          promotional copy are developed in parallel.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Phase 6: Live Release and Performance Lock</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Stories release on the weekly live service schedule. Performance data — completion rates,
          engagement by episode, premium choice conversion, and audience retention — is reviewed
          within the first 72 hours of release and monitored through the 21 day mark. On day 21,
          performance is locked in as the final record for the title.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          High performing titles inform future development priorities. Underperforming titles are
          analyzed for root cause and the findings feed back into the briefing and editorial framework.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Results</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          52 original stories shipped per year. 10 million monthly views sustained. 200+ episode
          library maintained at consistent quality across 300 writers. Zero missed milestones across
          six years of weekly live service delivery.
        </p>
      </section>
    </WorkLayout>
  )
}
