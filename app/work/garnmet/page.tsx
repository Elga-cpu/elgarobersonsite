import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Garnmet Campaign Spec | Elga Roberson',
  description: 'An independent direct-response campaign for a fictional $68 garment bag.',
}

const script = [
  ['0–4 sec.', 'In the car, the traveler sends “Flight got delayed. I’ll change at the venue.”', 'Text-send sound.'],
  ['4–8 sec.', 'Dressed guests gather outside. The traveler grabs Garnmet and hurries toward the bathroom.', 'Venue ambience.'],
  ['8–14 sec.', 'Flashback. Lay the outfit flat. Zip the shoes into their compartment. Fold Garnmet shut.', 'Fabric and zipper.'],
  ['14–21 sec.', 'Inside the stall, the traveler slowly unzips the bag. Stay on their shoulders as they drop.', 'One audible exhale.'],
  ['21–25 sec.', 'Garnmet. Your emergency closet. Shop the $68 garment bag.', 'Cut after the exhale.'],
]

export default function GarnmetCaseStudy() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-20">
      <Link href="/#work" className="text-sm text-primary underline underline-offset-4">Back to portfolio</Link>
      <header className="mt-12 border-b pb-9">
        <p className="text-sm text-primary">Independent campaign spec</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl">Garnmet</h1>
        <p className="mt-3 font-display text-2xl">Your emergency closet.</p>
        <p className="mt-5 text-subtle">Elga Roberson · Creative strategy, copywriting, and production planning</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">A wedding guest loses their window to change at the hotel. Garnmet gives the outfit they came for a place of its own.</p>
        <nav aria-label="Case study links" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-primary">
          <a href="#scripts" className="underline underline-offset-4">Read the scripts</a>
          <Link href="/work/garnmet/product" className="underline underline-offset-4">View the landing page</Link>
          <a href="#test" className="underline underline-offset-4">See the test plan</a>
        </nav>
      </header>
      <div className="space-y-10 pt-8 leading-relaxed text-subtle [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_strong]:text-foreground">
        <section>
          <h2>Campaign brief</h2>
          <p><strong>Objective.</strong> Drive purchases of a fictional $68 garment bag.</p>
          <p className="mt-2"><strong>Buyer.</strong> A wedding guest flying with one important outfit. Their existing suitcase is the default. The question is whether a dedicated bag is worth $68 for one trip.</p>
          <p className="mt-2"><strong>Insight.</strong> When the hotel stop disappears, the guest needs to get dressed with whatever they can grab from the car. The packing choice matters when the plan changes.</p>
          <p className="mt-2"><strong>Product demonstration.</strong> Lay the outfit flat, separate the shoes, and fold the bag into carry-on size.</p>
        </section>
        <section>
          <h2>Two openings</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="border p-5"><strong>Urgency</strong><p className="mt-2">“Flight got delayed. I’ll change at the venue.” Guests are already gathering. The deadline makes the packing choice matter.</p></div>
            <div className="border p-5"><strong>Recognition</strong><p className="mt-2">A dress shoe hovers over a delicate shirt. Match cut to Garnmet’s shoe compartment. A familiar packing dilemma makes the feature relevant.</p></div>
          </div>
        </section>
        <section id="scripts" className="scroll-mt-6">
          <h2>Native ad script</h2>
          <p className="mb-4 text-sm">Paid Instagram Reels · 25 seconds · Vertical · Dialogue-free</p>
          <dl className="divide-y border-y">
            {script.map(([time, picture, sound]) => (
              <div key={time} className="grid gap-1 py-3 sm:grid-cols-[6rem_1fr] sm:gap-5">
                <dt className="font-medium text-foreground">{time}</dt>
                <dd>{picture}<span className="block text-sm">Sound: {sound}</span></dd>
              </div>
            ))}
          </dl>
          <p className="mt-4"><strong>Alternate opening.</strong> Hold on the separated outfit and shoes after the match cut, then join the shared demo at eight seconds.</p>
          <p className="mt-3"><strong>Feed caption.</strong> Flight got delayed. I’ll change at the venue. Pack the outfit you came for in Garnmet. Shop the $68 garment bag.</p>
        </section>
        <section>
          <h2>Video sales letter</h2>
          <p className="mb-4 text-sm">First-person product demo · 40–45 seconds</p>
          <blockquote className="space-y-3 border-l-2 border-primary pl-5">
            <p>Flight got delayed. I’ll change at the venue.</p>
            <p>I can leave the suitcase in the car. Everything I need to get dressed is in Garnmet.</p>
            <p>Here’s how I packed it. I laid my outfit flat and gave my shoes their own compartment. Then I zipped it up and folded it into one carry-on-size bag.</p>
            <p>When I got into that stall, I opened Garnmet and had my outfit and shoes right there. <em>[Pause.]</em> I thanked past me for thinking of future me.</p>
            <p>Garnmet. Your emergency closet. <em>[End card: Shop the $68 garment bag.]</em></p>
          </blockquote>
        </section>
        <section>
          <h2>Production handoff</h2>
          <p>Capture the phone, venue arrival, packing table, and stall. Use one outfit and shoe pair throughout. Keep the phone text and end card legible on mobile. Build both cuts from the same packing demo, payoff, and end card.</p>
        </section>
        <section id="test" className="scroll-mt-6">
          <h2>Proposed creative test</h2>
          <p>Test whether a packing dilemma attracts more buyers than a flight-delay story. Vary the first eight seconds and hold audience, placement, runtime, offer, and landing page fixed.</p>
          <p className="mt-3">Judge the test on <strong>cost per purchase</strong>. Use delivery cost, cost per click, and post-click purchase rate to diagnose the result. If Recognition has a durable cost advantage, increase its budget gradually. If Urgency draws clicks that rarely convert, test revealing Garnmet earlier.</p>
        </section>
      </div>
      <footer className="mt-10 border-t pt-5 text-sm text-subtle">Fictional product and simulated buyer inputs. Campaign and testing are proposed.</footer>
    </main>
  )
}
