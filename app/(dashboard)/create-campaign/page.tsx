import { Plus, Mail, Users, Clock, ImageIcon } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { ChartCard, ChannelBarChart } from '@/components/dashboard/analytics-charts'

const channels = [
  { label: 'Email Blast', desc: 'One-off broadcast to a list', active: true },
  { label: 'Drip Sequence', desc: 'Automated series over days' },
  { label: 'A/B Test', desc: 'Compare two variants' },
]

export default function CreateCampaignPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create campaign"
        description="Set up a new email campaign in a few simple steps."
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            Save draft
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">
              Campaign type
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {channels.map((c) => (
                <button
                  key={c.label}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    c.active
                      ? 'border-accent bg-accent/20'
                      : 'border-border bg-card hover:bg-secondary'
                  }`}
                >
                  <p className="text-sm font-semibold text-foreground">
                    {c.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">
              Campaign details
            </h2>
            <Field label="Campaign name">
              <input
                placeholder="Spring product launch"
                className="h-11 w-full rounded-xl border border-border bg-secondary/50 px-3 text-sm text-foreground outline-none focus:border-ring"
              />
            </Field>
            <Field label="Subject line" icon={<Mail className="size-4" />}>
              <input
                placeholder="Your exclusive early access is here"
                className="h-11 w-full rounded-xl border border-border bg-secondary/50 px-3 text-sm text-foreground outline-none focus:border-ring"
              />
            </Field>
            <Field label="Audience" icon={<Users className="size-4" />}>
              <select className="h-11 w-full rounded-xl border border-border bg-secondary/50 px-3 text-sm text-foreground outline-none focus:border-ring">
                <option>All subscribers (12,480)</option>
                <option>Active in last 30 days (8,210)</option>
                <option>New signups (425)</option>
              </select>
            </Field>
            <Field label="Email content">
              <textarea
                rows={5}
                placeholder="Write your email content here..."
                className="w-full rounded-xl border border-border bg-secondary/50 p-3 text-sm text-foreground outline-none focus:border-ring"
              />
            </Field>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Schedule</h2>
            <Field label="Send date" icon={<Clock className="size-4" />}>
              <input
                type="datetime-local"
                className="h-11 w-full rounded-xl border border-border bg-secondary/50 px-3 text-sm text-foreground outline-none focus:border-ring"
              />
            </Field>
            <button className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              Schedule campaign
            </button>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Preview</h2>
            <div className="mt-4 flex aspect-video items-center justify-center rounded-xl border border-dashed border-border bg-secondary/40 text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <ImageIcon className="size-6" />
                <span className="text-xs">Email preview appears here</span>
              </div>
            </div>
          </section>

          <ChartCard
            title="Avg. Open Rate by Type"
            subtitle="Historical performance to guide your choice"
          >
            <ChannelBarChart />
          </ChartCard>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  icon,
  children,
}: {
  label: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="block space-y-2">
      <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
        {icon ? <span className="text-muted-foreground">{icon}</span> : null}
        {label}
      </span>
      {children}
    </label>
  )
}
