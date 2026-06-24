import { MoreVertical, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

type Bar = { month: string; value: number; highlight?: boolean }

const bars: Bar[] = [
  { month: 'Jan', value: 78 },
  { month: 'Feb', value: 34 },
  { month: 'Mar', value: 67, highlight: true },
  { month: 'Apr', value: 28 },
  { month: 'May', value: 39 },
  { month: 'Jun', value: 80 },
]

export function CampaignPerformance() {
  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="flex items-start justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Campaign Performance
        </h2>
        <button
          aria-label="More options"
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
        >
          <MoreVertical className="size-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-4xl font-semibold tracking-tight text-foreground">
          $24,747.01
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-accent/40 px-2 py-1 text-xs font-medium text-accent-foreground">
          <ArrowUp className="size-3" />
          12%
        </span>
        <span className="text-sm text-muted-foreground">vs last month</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">29 Sept, 2024</p>

      {/* Chart */}
      <div className="relative mt-8 flex-1">
        {/* Avg line */}
        <div
          className="pointer-events-none absolute inset-x-0 z-10 flex items-center"
          style={{ bottom: '60%' }}
        >
          <span className="rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Avg $150k
          </span>
          <div className="ml-2 flex-1 border-t border-dashed border-muted-foreground/40" />
        </div>

        <div className="flex h-64 items-end justify-between gap-3 sm:gap-4">
          {bars.map((bar) => (
            <div
              key={bar.month}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <div
                className={cn(
                  'relative w-full rounded-xl',
                  bar.highlight ? 'bg-chart-1' : 'bg-secondary',
                )}
                style={{ height: `${bar.value}%` }}
              >
                <span
                  className={cn(
                    'absolute -top-6 left-1/2 -translate-x-1/2 text-sm font-medium',
                    bar.highlight ? 'text-chart-1' : 'text-muted-foreground',
                  )}
                >
                  {bar.value}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-between gap-3 sm:gap-4">
          {bars.map((bar) => (
            <span
              key={bar.month}
              className={cn(
                'flex-1 text-center text-sm',
                bar.month === 'Feb'
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground',
              )}
            >
              {bar.month}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
