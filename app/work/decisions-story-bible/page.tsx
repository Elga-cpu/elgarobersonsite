import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Decisions — Story Bible — Elga Roberson',
  description: 'An original dramatic series built from a single scene that earns everything it asks the audience to feel.',
}

export default function DecisionsStoryBible() {
  return (
    <WorkLayout tag="Original IP" title="Decisions — Story Bible">
      <p className="mb-12 text-sm text-muted-foreground">
        Original IP &middot; Drama &middot; Adult Contemporary
      </p>

      <section className="mb-12">
        <h2 className="mb-3 font-display text-xl font-bold text-foreground">Opening scene</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          Performance note. Keep the delivery conversational. Let the pause after “Not really” carry the turn.
        </p>
        <a href="/work/decisions-script.pdf" className="text-primary underline underline-offset-4">
          Read the screenplay (PDF)
        </a>
        <figure className="mt-5">
          <img src="/work/decisions-script.jpg" width={686} height={623} alt="Excerpt from Decisions, showing Samantha telling Chris she is pregnant." className="h-auto w-full max-w-md border" />
          <figcaption className="mt-2 text-sm text-muted-foreground">A page from the original screenplay.</figcaption>
        </figure>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Premise</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Two people who love each other discover that love is not always enough to make the same
          choice. Decisions is a grounded contemporary drama about the moment a relationship stops
          being theoretical and becomes real and what happens to two people when the answer they each
          wanted turns out not to be the same one.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The World</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Decisions lives in the intimate world of a long term relationship. No villains, no affairs,
          no dramatic betrayals. Just two people in a living room, on a couch, having a conversation
          that will change everything. The world is recognizable, domestic, and emotionally specific.
          The tension comes not from what is happening around them but from what is happening between
          them.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Characters</h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          <strong className="font-medium text-foreground">Samantha</strong> is a woman who has been
          honest with herself before she was honest with him. She came into this conversation having
          already made her decision, not because she does not love Chris, but because she knows her
          own limits and respects them enough to act on them. She is not asking for permission. She is
          offering transparency. Her final line, "I knew you would," is not triumphant. It is the
          saddest kind of certainty: the knowledge that loving someone does not always mean they can
          give you what you need.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          <strong className="font-medium text-foreground">Chris</strong> is a man who discovers in
          real time that wanting something is not the same as being prepared to lose it. His response
          is not rage. It is grief trying to disguise itself as negotiation. When he says "OK. I love
          you. I support you," he is not giving up. He is choosing her over himself. That is the most
          difficult kind of love and the script earns it.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Tone</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Restrained. Specific. No score telling you how to feel. The dialogue carries everything —
          subtext, history, stakes — without ever explaining itself. Both characters speak in short,
          direct lines because they have been in this relationship long enough to know that the big
          things do not require many words.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Themes</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Bodily autonomy. Partnership and its limits. The difference between loving someone and
          agreeing with them. What it means to support a decision you did not make and cannot undo.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">The Opportunity</h2>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Decisions is the opening scene of a longer story. The drama does not end when Chris says he
          supports her. It starts there. What happens to a relationship after a moment like this? Who
          do these people become? That is the series.
        </p>
      </section>
    </WorkLayout>
  )
}
