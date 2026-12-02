import { WorkLayout } from '@/components/work-layout'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Copy Samples — Smeg — Elga Roberson',
  description: 'Brand voice demonstration across tagline, social, and long form essay formats.',
}

export default function SmegCopySamples() {
  return (
    <WorkLayout tag="Copywriting" title="Brand Voice Demonstration — Smeg">
      <p className="mb-12 text-sm text-muted-foreground">
        Speculative work created for portfolio purposes.
      </p>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-xl font-bold text-foreground">Tagline</h2>
        <p className="text-[1.125rem] leading-relaxed text-foreground font-display font-medium">
          Appliances as works of art.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-2 font-display text-xl font-bold text-foreground">Social Post</h2>
        <p className="mb-4 text-sm text-muted-foreground">Instagram Product Launch</p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          Your morning is more than a countdown to coffee. The TSF01 does not just make toast. It
          makes the counter worth looking at, the kitchen worth being in, and the morning worth
          starting. Now available in Cream, Sage, and Matte Black.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-2 font-display text-xl font-bold text-foreground">Brand Essay</h2>
        <p className="mb-4 text-sm text-muted-foreground">Long Form Campaign Introduction</p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          There is a specific kind of pleasure in owning something that does one thing and does it
          perfectly. Not a device with seventeen functions you will never use. Not a gadget that needs
          a software update. Just a beautifully made object that shows up every morning, does exactly
          what it was built to do, and looks like it belongs in the life you are building.
        </p>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-subtle">
          That is what Smeg has always understood. Design is not decoration. It is a decision about
          what your daily life is worth. A chrome toaster on a marble counter is not a luxury. It is
          a refusal to treat the ordinary as if it does not matter. It is the small, persistent
          argument that the way you start your morning deserves to be considered, chosen, and beautiful.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-subtle">
          We spend enormous energy designing the moments that we feel are important. To Smeg, all
          your mornings are.
        </p>
      </section>
    </WorkLayout>
  )
}
