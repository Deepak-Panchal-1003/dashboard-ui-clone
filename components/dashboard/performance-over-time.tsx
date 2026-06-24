import {
  ChevronsUpDown,
  ListFilter,
  MoreVertical,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type Metric = {
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
}

const metrics: Metric[] = [
  { label: 'Delivered', value: '42,642.1', change: '+0.02%', trend: 'up' },
  { label: 'Opened', value: '26,843', change: '+0.02%', trend: 'down' },
  { label: 'Clicked', value: '525,753', change: '+0.02%', trend: 'up' },
  { label: 'Subscribe', value: '425', change: '+0.02%', trend: 'up' },
]

function TrendBadge({ change, trend }: { change: string; trend: 'up' | 'down' }) {
  const up = trend === 'up'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium',
        up
          ? 'bg-accent/40 text-accent-foreground'
          : 'bg-destructive/10 text-destructive',
      )}
    >
      {change}
      {up ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
    </span>
  )
}

export function PerformanceOverTime() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Performance Over Time
          </h2>
          <p className="text-sm text-muted-foreground">29 Sept, 2024</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary">
            <ChevronsUpDown className="size-3.5" />
            Short
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary">
            <ListFilter className="size-3.5" />
            Filter
          </button>
          <button
            aria-label="More options"
            className="flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-secondary"
          >
            <MoreVertical className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={cn(
              'space-y-2',
              i !== 0 && 'lg:border-l lg:border-border lg:pl-6',
            )}
          >
            <p className="text-sm text-muted-foreground">{m.label}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-semibold text-foreground">
                {m.value}
              </span>
              <TrendBadge change={m.change} trend={m.trend} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
