import { Plus, Search, ArrowUp, MoreVertical } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import {
  ChartCard,
  GrowthLineChart,
  PlanDonutChart,
} from '@/components/dashboard/analytics-charts'
import { cn } from '@/lib/utils'

const stats = [
  { label: 'Total subscribers', value: '12,480', change: '+4.2%' },
  { label: 'New this month', value: '425', change: '+0.02%' },
  { label: 'Unsubscribed', value: '38', change: '-1.1%' },
  { label: 'Engagement rate', value: '62.4%', change: '+2.8%' },
]

type Subscriber = {
  name: string
  email: string
  plan: 'Pro' | 'Free' | 'Team'
  status: 'Active' | 'Pending'
  joined: string
}

const subscribers: Subscriber[] = [
  { name: 'Amelia Chen', email: 'amelia@studio.co', plan: 'Pro', status: 'Active', joined: 'Sep 28, 2024' },
  { name: 'Marcus Reid', email: 'marcus@reid.io', plan: 'Team', status: 'Active', joined: 'Sep 24, 2024' },
  { name: 'Sofia Park', email: 'sofia.park@mail.com', plan: 'Free', status: 'Pending', joined: 'Sep 21, 2024' },
  { name: 'Liam Ortiz', email: 'liam@ortiz.dev', plan: 'Pro', status: 'Active', joined: 'Sep 18, 2024' },
  { name: 'Noah Bennett', email: 'noah.b@inbox.com', plan: 'Free', status: 'Active', joined: 'Sep 14, 2024' },
]

const planStyles = {
  Pro: 'bg-accent/40 text-accent-foreground',
  Team: 'bg-secondary text-foreground',
  Free: 'bg-secondary text-muted-foreground',
}

export default function SubscriptionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        description="Track and manage everyone on your mailing list."
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            Add subscriber
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-2xl font-semibold text-foreground">{s.value}</span>
              <span className="inline-flex items-center gap-0.5 rounded-md bg-accent/40 px-1.5 py-0.5 text-xs font-medium text-accent-foreground">
                {s.change}
                <ArrowUp className="size-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ChartCard
          title="Subscriber Growth"
          subtitle="Total list size over time"
          className="lg:col-span-2"
        >
          <GrowthLineChart />
        </ChartCard>
        <ChartCard title="Plan Distribution" subtitle="Subscribers by plan">
          <PlanDonutChart />
        </ChartCard>
      </div>

      <section className="rounded-2xl border border-border bg-card p-4 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-foreground">Subscribers</h2>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search subscribers"
              className="h-10 w-full rounded-xl border border-border bg-secondary/50 pl-9 pr-3 text-sm text-foreground outline-none focus:border-ring"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-3 font-medium">Name</th>
                <th className="px-3 py-3 font-medium">Plan</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Joined</th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subscribers.map((sub) => (
                <tr key={sub.email} className="text-sm">
                  <td className="px-3 py-4">
                    <p className="font-medium text-foreground">{sub.name}</p>
                    <p className="text-xs text-muted-foreground">{sub.email}</p>
                  </td>
                  <td className="px-3 py-4">
                    <span className={cn('rounded-md px-2 py-1 text-xs font-medium', planStyles[sub.plan])}>
                      {sub.plan}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs font-medium',
                        sub.status === 'Active' ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          sub.status === 'Active' ? 'bg-chart-2' : 'bg-muted-foreground',
                        )}
                      />
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-muted-foreground">{sub.joined}</td>
                  <td className="px-3 py-4 text-right">
                    <button
                      aria-label="Subscriber options"
                      className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
                    >
                      <MoreVertical className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
