import { Plug, MessageSquare, Webhook, Globe, Cloud, Database, ShoppingBag, Calendar } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { cn } from '@/lib/utils'

type Integration = {
  name: string
  desc: string
  icon: typeof MessageSquare
  connected: boolean
}

const integrations: Integration[] = [
  { name: 'Slack', desc: 'Get campaign alerts in your channels', icon: MessageSquare, connected: true },
  { name: 'Shopify', desc: 'Sync products and customer data', icon: ShoppingBag, connected: true },
  { name: 'Webhooks', desc: 'Send events to any endpoint', icon: Webhook, connected: false },
  { name: 'Google Analytics', desc: 'Measure traffic from campaigns', icon: Globe, connected: true },
  { name: 'Salesforce', desc: 'Push leads to your CRM', icon: Cloud, connected: false },
  { name: 'PostgreSQL', desc: 'Import subscriber segments', icon: Database, connected: false },
  { name: 'Google Calendar', desc: 'Schedule sends from events', icon: Calendar, connected: true },
]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Integrations"
        description="Connect Emitly to the tools your team already uses."
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plug className="size-4" />
            Browse marketplace
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {integrations.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <Icon className="size-6" />
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-1 text-xs font-medium',
                    item.connected
                      ? 'bg-accent/40 text-accent-foreground'
                      : 'bg-secondary text-muted-foreground',
                  )}
                >
                  {item.connected ? 'Connected' : 'Not connected'}
                </span>
              </div>
              <p className="mt-4 text-base font-semibold text-foreground">{item.name}</p>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.desc}</p>
              <button
                className={cn(
                  'mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                  item.connected
                    ? 'border border-border bg-card text-foreground hover:bg-secondary'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90',
                )}
              >
                {item.connected ? 'Manage' : 'Connect'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
