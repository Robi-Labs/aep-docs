import { DocsLayout } from 'fumadocs-ui/layouts/notebook'
import { baseOptions, linkItems, logo } from '@/lib/layout.shared'
import { source } from '@/lib/source'
import 'katex/dist/katex.min.css'
import type { CSSProperties } from 'react'

const LEADING_DASHES = /^-+/
const TRAILING_DASHES = /-+$/

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const base = baseOptions()

  return (
    <DocsLayout
      {...base}
      links={linkItems.filter((item) => item.type === 'icon')}
      nav={{
        ...base.nav,
        mode: 'top',
        title: (
          <>
            {logo}
            <span className='font-medium max-md:hidden'>AEP by Robi Labs</span>
          </>
        ),
      }}
      sidebar={{
        collapsible: false,
        tabs: {
          transform(option, node) {
            const meta = source.getNodeMeta(node)
            if (!(meta && node.icon)) {
              return option
            }

            const segments = meta.path.split('/')
            const segment = serializeSegment(segments[0])

            const color = `var(--${segment}-color, var(--color-fd-foreground))`
            return {
              ...option,
              icon: (
                <div
                  className='size-full rounded-lg text-(--tab-color) max-md:border max-md:bg-(--tab-color)/10 max-md:p-1.5 [&_svg]:size-full'
                  style={
                    {
                      '--tab-color': color,
                    } as CSSProperties
                  }
                >
                  {node.icon}
                </div>
              ),
            }
          },
        },
        footer: (
          <div className='px-1 py-2 text-xs text-fd-muted-foreground'>
            <div className='font-medium text-fd-foreground'>AEP by Robi Labs</div>
            <div className='mt-1 flex flex-col gap-1'>
              <a className='hover:text-fd-foreground' href='/docs'>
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
              <a className='hover:text-fd-foreground' href='/rss.xml'>
                RSS
              </a>
            </div>
          </div>
        ),
      }}
      tabMode='navbar'
      tree={source.pageTree}
    >
      {children}
    </DocsLayout>
  )
}

function serializeSegment(segment: string | undefined): string {
  const raw = (segment ?? '').trim()

  const kebab = raw
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(LEADING_DASHES, '')
    .replace(TRAILING_DASHES, '')
  return kebab || 'fd'
}
