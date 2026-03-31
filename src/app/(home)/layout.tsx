import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { baseOptions, linkItems } from '@/lib/layout.shared'

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions()

  return (
    <HomeLayout
      {...base}
      links={linkItems}
      style={
        {
          '--spacing-fd-container': '1300px',
        } as object
      }
    >
      {children}
      <Footer />
    </HomeLayout>
  )
}

function Footer() {
  return (
    <footer className='mt-auto border-t bg-fd-background/60 p-4 text-fd-muted-foreground backdrop-blur'>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='min-w-0'>
          <p className='text-sm font-semibold text-fd-foreground'>AEP Docs</p>
          <p className='mt-1 text-xs'>
            Agent Experience Pack by <span className='font-medium text-fd-foreground'>Robi Labs</span>.
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-xs'>
          <a
            className='hover:text-fd-foreground'
            href='/docs'
          >
            Documentation
          </a>
          <a
            className='hover:text-fd-foreground'
            href='https://github.com/Robi-Labs/AEP'
            target='_blank'
            rel='noreferrer'
          >
            GitHub
          </a>
          <a
            className='hover:text-fd-foreground'
            href='/rss.xml'
          >
            RSS
          </a>
        </div>
      </div>
    </footer>
  )
}
