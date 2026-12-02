import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Narrative Voice and Story Architecture Guide — Elga Roberson',
  description: 'The voice system I built to shape how 300 writers understood audience and delivered at scale.',
}

export default function NarrativeVoiceGuide() {
  return (
    <WorkLayout tag="Editorial Leadership" title="Narrative Voice and Story Architecture Guide">
      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">What We Are Selling</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          We do not sell stories. We sell fantasy and aspiration. Readers come to lose themselves in
          characters whose lives, loves, and choices feel bigger and more thrilling than their own.
          Every creative decision, from the opening scene to the final premium choice, must serve that
          experience. Writers who understand this produce stories that earn loyalty. Writers who do not
          produce stories that get abandoned by episode three.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Core Romantic Tension</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          The engine of every successful story is a specific emotional equation: strong attraction plus
          an equally strong reason it cannot happen. Both sides of that equation must be present and
          must be felt. Attraction without obstacles is wish fulfillment with no stakes. An obstacle
          without attraction is frustration with no reward. The reader stays because they believe in
          the pull between the characters and they need to know whether it will win.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          When workshopping romantic tension, the question to ask is always: do I feel why they want
          each other and do I feel why they cannot have each other yet? If either answer is no, the
          story is not ready.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Love Interest</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          A strong love interest is not simply attractive. They are aspirational. They represent
          something the reader wants — status, freedom, passion, safety, intensity — and they withhold
          it just enough to create desire. They must have a visible flaw or wound that makes them feel
          real. They must have a reason to resist the protagonist that feels earned, not contrived.
          And they must surprise the reader at least once per act in a way that deepens rather than
          undermines what has been established.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Cliffhangers</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          A cliffhanger is a promise. It tells the reader that the next episode will deliver something
          worth waiting for. The most effective cliffhangers end in an emotional revelation, a decision
          that cannot be taken back, or an arrival or departure that changes the stakes. They do not
          end in confusion or information withholding for its own sake. The reader should feel pulled
          forward, not tricked.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Trope Architecture and Story Beats</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Every story is built on a recognizable trope: enemies to lovers, forbidden romance, second
          chance, billionaire, royalty, and more. Writers begin by identifying which trope their story
          inhabits and then build their character archetypes, story beats, and pacing from the
          established framework for that trope. This is not a creative limitation. It is a contract
          with the reader. The reader chose this story because they know what kind of experience it
          promises. The writer's job is to deliver that experience while finding something surprising
          within it.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Pacing guides for each trope specify where the first major romantic tension moment should
          land, when the central conflict must escalate, where the midpoint break should occur, and
          how the final act should resolve to satisfy the reader without closing off the premium
          content opportunity.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Premium Choices</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Premium choices must deliver on the fantasy, not just on novelty. The best premium choices
          put the reader directly in control of the most desirable moment — the confession, the kiss,
          the confrontation, the luxury experience — and deliver it at the moment of maximum emotional
          investment. Pricing is calibrated to the weight of the moment. A premium choice that feels
          optional will not convert. A premium choice that feels inevitable, that the reader cannot
          imagine not making, will.
        </p>
      </section>
    </WorkLayout>
  )
}
