import { Plus, Zap, UserPlus, ShoppingCart, CalendarHeart, MoreVertical } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { ChartCard, AutomationBarChart } from '@/components/dashboard/analytics-charts'
import { cn } from '@/lib/utils'

const stats = [
  { label: 'Active automations', value: '12' },
  { label: 'Emails sent', value: '84,210' },
  { label: 'Avg open rate', value: '48.2%' },
  { label: 'Conversions', value: '1,932' },
]

type Flow = {
  name: string
  trigger: string
  icon: typeof Zap
  enrolled: number
  status: 'Active' | 'Paused'
}

const flows: Flow[] = [
  { name: 'Welcome series', trigger: 'New subscriber', icon: UserPlus, enrolled: 425, status: 'Active' },
  { name: 'Abandoned cart', trigger: 'Cart not completed', icon: ShoppingCart, enrolled: 188, status: 'Active' },
  { name: 'Win-back campaign', trigger: 'Inactive 60 days', icon: Zap, enrolled: 642, status: 'Paused' },
  { name: 'Birthday reward', trigger: 'Customer birthday', icon: CalendarHeart, enrolled: 91, status: 'Active' },
]

export default function AutomationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Automation"
        description="Build flows that send the right message at the right time."
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            New automation
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <ChartCard
        title="Automation Performance"
        subtitle="Emails sent vs. conversions per flow"
      >
        <AutomationBarChart />
      </ChartCard>

      <section className="rounded-2xl border border-border bg-card p-2 md:p-4">
        <h2 className="px-3 py-3 text-lg font-semibold text-foreground">
          Your automations
        </h2>
        <div className="divide-y divide-border">
          {flows.map((flow) => {
            const Icon = flow.icon
            return (
              <div
                key={flow.name}
                className="flex items-center gap-4 px-3 py-4"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{flow.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Trigger: {flow.trigger}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium text-foreground">{flow.enrolled}</p>
                  <p className="text-xs text-muted-foreground">enrolled</p>
                </div>
                <span
                  className={cn(
                    'rounded-md px-2 py-1 text-xs font-medium',
                    flow.status === 'Active'
                      ? 'bg-accent/40 text-accent-foreground'
                      : 'bg-secondary text-muted-foreground',
                  )}
                >
                  {flow.status}
                </span>
                <button
                  aria-label="Automation options"
                  className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
                >
                  <MoreVertical className="size-4" />
                </button>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
