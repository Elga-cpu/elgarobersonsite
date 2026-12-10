import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Garnmet Product Page Concept | Elga Roberson',
  description: 'A buyer-facing landing page concept for the Garnmet garment bag campaign.',
}

const features = ['Outfit lays flat', 'Separate shoe compartment', 'Folds to carry-on size']

export default function GarnmetProductPage() {
  return (
    <main className="min-h-screen bg-[#f5f0e7] text-[#262b24] [color-scheme:light]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-b border-[#ccc8bb] px-6 py-5 sm:px-10">
        <span className="font-display text-xl font-bold tracking-tight">Garnmet</span>
        <Link href="/work/garnmet" className="text-sm underline underline-offset-4">Back to case study</Link>
      </header>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <section className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20">
          <div>
            <h1 className="font-serif text-[clamp(2.25rem,5vw,4.4rem)] leading-[1.03] tracking-tight">A suitcase holds your luggage. Garnmet holds the outfit you came for.</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">Lay your outfit flat, zip your shoes into their own compartment, and fold it all into one carry-on-size bag.</p>
            <a href="#shop" className="mt-6 inline-flex bg-[#2e422f] px-5 py-3 font-semibold text-white underline-offset-4 hover:underline">Shop the $68 garment bag</a>
          </div>
          <figure className="bg-[#e4dfd1] p-5 sm:p-8">
            <div role="img" aria-label="Packing diagram showing a flat main compartment for a shirt, and a separate compartment for dress shoes." className="grid h-56 grid-cols-[2fr_1fr] gap-2 rounded-2xl border-[7px] border-[#27352a] bg-[#27352a] sm:h-72">
              <div aria-hidden="true" className="grid place-items-center rounded-l-lg bg-[#c0bcaa]">
                <div className="h-[70%] w-[66%] bg-[#fcf8ee] shadow-md [clip-path:polygon(28%_0,40%_0,50%_14%,60%_0,72%_0,100%_18%,84%_39%,74%_30%,74%_100%,26%_100%,26%_30%,16%_39%,0_18%)]" />
              </div>
              <div aria-hidden="true" className="flex items-center justify-center gap-1 rounded-r-lg bg-[#aeaa98]">
                <div className="h-[46%] w-[27%] -rotate-6 rounded-t-full rounded-b-lg bg-[#553c31] shadow-md" />
                <div className="h-[46%] w-[27%] rotate-6 rounded-t-full rounded-b-lg bg-[#553c31] shadow-md" />
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-[#4f5549]">Packing layout illustration</figcaption>
          </figure>
        </section>
        <section className="border-t border-[#ccc8bb] py-10">
          <h2 className="font-serif text-3xl">Pack the outfit you’ll need first</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {features.map((feature, i) => (
              <li key={feature} className="border border-[#ccc8bb] p-5"><span className="mr-2 font-semibold">{i + 1}.</span>{feature}</li>
            ))}
          </ol>
        </section>
        <section id="shop" className="scroll-mt-6 border-t border-[#ccc8bb] py-10">
          <h2 className="font-serif text-3xl">“I already own a suitcase. Why spend $68?”</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">Your suitcase can carry everything you packed. When you have to change at the venue, Garnmet keeps the outfit you came for right where you need it.</p>
          <details className="mt-6">
            <summary className="inline-block cursor-pointer bg-[#2e422f] px-5 py-3 font-semibold text-white underline-offset-4 hover:underline">Shop the $68 garment bag</summary>
            <p className="mt-3 text-sm">Garnmet is a fictional product. This is a portfolio demonstration.</p>
          </details>
        </section>
        <footer className="border-t border-[#ccc8bb] py-6 text-sm">Independent landing-page concept by Elga Roberson.</footer>
      </div>
    </main>
  )
}
