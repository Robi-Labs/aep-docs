import type { ReactElement } from 'react'

const logoUrlByAgent: Record<string, string> = {
  'claude-code': 'https://cdn.simpleicons.org/claude',
  cursor: 'https://cdn.simpleicons.org/cursor',
  amp: 'https://cdn.simpleicons.org/amp',
  'github-copilot': 'https://cdn.simpleicons.org/githubcopilot',
  'gemini-cli': 'https://cdn.simpleicons.org/googlegemini',
  replit: 'https://cdn.simpleicons.org/replit',
  windsurf: 'https://cdn.simpleicons.org/windsurf',
  cline: 'https://cdn.simpleicons.org/cline',
}

function initialsFromAgent(agent: string): string {
  const cleaned = agent.replace(/[^a-z0-9-]/gi, '').trim()
  if (!cleaned) return 'A'
  const parts = cleaned.split('-').filter(Boolean)
  const letters = parts.map((p) => p[0]?.toUpperCase()).filter(Boolean)
  return (letters.join('').slice(0, 3) || cleaned[0]?.toUpperCase() || 'A') as string
}

function installDirFromAgent(agent: string): string {
  const cleaned = agent.replace(/[^a-z0-9-]/gi, '').trim()
  return `.${cleaned || 'agent'}/skills`
}

export function AgentLogo({
  agent,
  label,
}: {
  agent: string
  label?: string
}): ReactElement {
  const text = label ?? initialsFromAgent(agent)
  const logoUrl = logoUrlByAgent[agent]

  if (logoUrl) {
    return (
      <span className='inline-flex size-6 items-center justify-center overflow-hidden rounded-md border bg-fd-card/60'>
        <img alt={`${agent} logo`} className='size-4' src={logoUrl} />
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className='inline-flex size-6 items-center justify-center rounded-md border bg-fd-card/60 text-[10px] font-semibold text-fd-foreground'
    >
      {text}
    </span>
  )
}

export function AgentInstallNotice({ agent }: { agent: string }): ReactElement {
  const dir = installDirFromAgent(agent)
  return (
    <p className='mt-2 text-xs text-fd-muted-foreground'>
      Installs to <code>{dir}</code>
    </p>
  )
}

