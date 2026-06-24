import { ChevronLeft, ChevronRight, MoreVertical, Layers, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const days = [
  { name: 'Mon', date: 15 },
  { name: 'Tue', date: 16 },
  { name: 'Wed', date: 17 },
  { name: 'Thu', date: 18 },
  { name: 'Fri', date: 19, active: true },
  { name: 'Sat', date: 20 },
  { name: 'Sun', date: 21 },
]

type EventCard = {
  title: string
  time: string
  icon: typeof Layers
  tone: 'yellow' | 'pink'
  group: string
}

const events: EventCard[] = [
  {
    group: 'Today',
    title: 'Element of Design Test',
    time: '10:00 - 11:00 AM',
    icon: Layers,
    tone: 'yellow',
  },
  {
    group: 'Sat, Jan 20',
    title: 'Design Principle Test',
    time: '10:00 - 11:00 AM',
    icon: Zap,
    tone: 'pink',
  },
]

const toneStyles = {
  yellow: 'bg-[oklch(0.92_0.13_95)] text-[oklch(0.35_0.08_80)]',
  pink: 'bg-[oklch(0.9_0.08_350)] text-[oklch(0.4_0.12_350)]',
}

const iconToneStyles = {
  yellow: 'bg-[oklch(0.82_0.16_90)] text-[oklch(0.3_0.08_80)]',
  pink: 'bg-[oklch(0.82_0.13_350)] text-[oklch(0.32_0.12_350)]',
}

export function ScheduleCampaign() {
  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Schedule Campaign
        </h2>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">September 2024</p>
        <div className="flex items-center gap-1">
          <button
            aria-label="Previous week"
            className="flex size-7 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-secondary"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            aria-label="Next week"
            className="flex size-7 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-secondary"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {days.map((d) => (
          <div key={d.name} className="space-y-2">
            <p className="text-xs text-muted-foreground">{d.name}</p>
            <div
              className={cn(
                'mx-auto flex size-9 items-center justify-center rounded-full text-sm font-medium',
                d.active
                  ? 'bg-accent/40 text-accent-foreground'
                  : 'text-foreground',
              )}
            >
              {d.date}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-5 border-t border-border pt-5">
        {events.map((ev) => {
          const Icon = ev.icon
          return (
            <div key={ev.title} className="space-y-2">
              <p className="text-xs text-muted-foreground">{ev.group}</p>
              <div
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-3',
                  toneStyles[ev.tone],
                )}
              >
                <span
                  className={cn(
                    'flex size-9 items-center justify-center rounded-lg',
                    iconToneStyles[ev.tone],
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{ev.title}</p>
                  <p className="text-xs opacity-80">{ev.time}</p>
                </div>
                <button
                  aria-label="Event options"
                  className="opacity-70 hover:opacity-100"
                >
                  <MoreVertical className="size-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
