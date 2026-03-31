import Link from 'next/link'
import type { ReactElement } from 'react'

export default function DocsPage(): ReactElement {
  return (
    <main className='relative flex flex-1 overflow-hidden'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(48rem_24rem_at_25%_0%,color-mix(in_oklab,var(--color-fd-primary)_8%,transparent),transparent)]'
      />
      <section className='relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-28 md:py-36'>
        <p className='mb-6 text-xs tracking-[0.16em] text-fd-muted-foreground uppercase'>
          AEP by Robi Labs
        </p>
        <h1 className='text-balance font-semibold text-4xl tracking-tight md:text-6xl'>
          Save what worked.
          <br />
          Start better next time.
        </h1>
        <p className='mt-6 max-w-xl text-fd-muted-foreground md:text-lg'>
          Agent Experience Pack turns proven AI workflows into reusable context
          your team can apply across sessions.
        </p>

        <div className='mt-10 flex items-center gap-5'>
          <Link
            href='/docs'
            className='rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground'
          >
            Open Docs
          </Link>
          <Link
            href='/docs/getting-started'
            className='text-sm text-fd-muted-foreground underline-offset-4 hover:text-fd-foreground hover:underline'
          >
            Getting Started
          </Link>
        </div>
      </section>
    </main>
  )
}
