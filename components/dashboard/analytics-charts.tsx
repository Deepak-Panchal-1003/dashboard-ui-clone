'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart'

type CardProps = {
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function ChartCard({ title, subtitle, children, className }: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-border bg-card p-6 ${className ?? ''}`}
    >
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {subtitle ? (
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

/* ---------- Engagement area chart ---------- */
const engagementData = [
  { day: 'Mon', opens: 1840, clicks: 620 },
  { day: 'Tue', opens: 2310, clicks: 880 },
  { day: 'Wed', opens: 2010, clicks: 740 },
  { day: 'Thu', opens: 2780, clicks: 1120 },
  { day: 'Fri', opens: 3120, clicks: 1340 },
  { day: 'Sat', opens: 2480, clicks: 960 },
  { day: 'Sun', opens: 2890, clicks: 1180 },
]

const engagementConfig = {
  opens: { label: 'Opens', color: 'var(--chart-2)' },
  clicks: { label: 'Clicks', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function EngagementAreaChart() {
  return (
    <ChartContainer config={engagementConfig} className="h-[260px] w-full">
      <AreaChart data={engagementData} margin={{ left: 4, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="fillOpens" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-opens)" stopOpacity={0.7} />
            <stop offset="95%" stopColor="var(--color-opens)" stopOpacity={0.05} />
          </linearGradient>
          <linearGradient id="fillClicks" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-clicks)" stopOpacity={0.7} />
            <stop offset="95%" stopColor="var(--color-clicks)" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="opens"
          type="monotone"
          stroke="var(--color-opens)"
          fill="url(#fillOpens)"
          strokeWidth={2}
          stackId="a"
        />
        <Area
          dataKey="clicks"
          type="monotone"
          stroke="var(--color-clicks)"
          fill="url(#fillClicks)"
          strokeWidth={2}
          stackId="b"
        />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  )
}

/* ---------- Subscriber growth line chart ---------- */
const growthData = [
  { month: 'Apr', subscribers: 8200 },
  { month: 'May', subscribers: 9100 },
  { month: 'Jun', subscribers: 9850 },
  { month: 'Jul', subscribers: 10600 },
  { month: 'Aug', subscribers: 11700 },
  { month: 'Sep', subscribers: 12480 },
]

const growthConfig = {
  subscribers: { label: 'Subscribers', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function GrowthLineChart() {
  return (
    <ChartContainer config={growthConfig} className="h-[260px] w-full">
      <LineChart data={growthData} margin={{ left: 4, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={44} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="subscribers"
          type="monotone"
          stroke="var(--color-subscribers)"
          strokeWidth={2.5}
          dot={{ r: 3, fill: 'var(--color-subscribers)' }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ChartContainer>
  )
}

/* ---------- Plan distribution donut chart ---------- */
const planData = [
  { plan: 'Pro', value: 5240, fill: 'var(--chart-1)' },
  { plan: 'Team', value: 3180, fill: 'var(--chart-2)' },
  { plan: 'Free', value: 4060, fill: 'var(--chart-4)' },
]

const planConfig = {
  value: { label: 'Subscribers' },
  Pro: { label: 'Pro', color: 'var(--chart-1)' },
  Team: { label: 'Team', color: 'var(--chart-2)' },
  Free: { label: 'Free', color: 'var(--chart-4)' },
} satisfies ChartConfig

export function PlanDonutChart() {
  return (
    <ChartContainer
      config={planConfig}
      className="mx-auto aspect-square h-[260px]"
    >
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent nameKey="plan" hideLabel />} />
        <Pie
          data={planData}
          dataKey="value"
          nameKey="plan"
          innerRadius={60}
          strokeWidth={4}
        >
          {planData.map((entry) => (
            <Cell key={entry.plan} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend
          content={<ChartLegendContent nameKey="plan" />}
          className="flex-wrap gap-2"
        />
      </PieChart>
    </ChartContainer>
  )
}

/* ---------- Automation performance bar chart ---------- */
const automationData = [
  { flow: 'Welcome', sent: 4200, converted: 980 },
  { flow: 'Cart', sent: 1880, converted: 540 },
  { flow: 'Win-back', sent: 6420, converted: 1120 },
  { flow: 'Birthday', sent: 910, converted: 410 },
]

const automationConfig = {
  sent: { label: 'Sent', color: 'var(--chart-2)' },
  converted: { label: 'Converted', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function AutomationBarChart() {
  return (
    <ChartContainer config={automationConfig} className="h-[260px] w-full">
      <BarChart data={automationData} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="flow" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={44} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="sent" fill="var(--color-sent)" radius={[6, 6, 0, 0]} />
        <Bar dataKey="converted" fill="var(--color-converted)" radius={[6, 6, 0, 0]} />
        <ChartLegend content={<ChartLegendContent />} />
      </BarChart>
    </ChartContainer>
  )
}

/* ---------- Campaign-type performance bar chart ---------- */
const channelData = [
  { type: 'Email Blast', rate: 48 },
  { type: 'Drip', rate: 62 },
  { type: 'A/B Test', rate: 55 },
]

const channelConfig = {
  rate: { label: 'Open rate %', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function ChannelBarChart() {
  return (
    <ChartContainer config={channelConfig} className="h-[200px] w-full">
      <BarChart
        data={channelData}
        layout="vertical"
        margin={{ left: 8, right: 16 }}
      >
        <CartesianGrid horizontal={false} strokeDasharray="3 3" />
        <XAxis type="number" tickLine={false} axisLine={false} domain={[0, 80]} />
        <YAxis
          type="category"
          dataKey="type"
          tickLine={false}
          axisLine={false}
          width={80}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="rate" fill="var(--color-rate)" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ChartContainer>
  )
}

/* ---------- AI usage line chart ---------- */
const aiUsageData = [
  { day: 'Mon', prompts: 42 },
  { day: 'Tue', prompts: 68 },
  { day: 'Wed', prompts: 51 },
  { day: 'Thu', prompts: 89 },
  { day: 'Fri', prompts: 112 },
  { day: 'Sat', prompts: 73 },
  { day: 'Sun', prompts: 95 },
]

const aiUsageConfig = {
  prompts: { label: 'Prompts', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function AIUsageChart() {
  return (
    <ChartContainer config={aiUsageConfig} className="h-[200px] w-full">
      <AreaChart data={aiUsageData} margin={{ left: 4, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="fillPrompts" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-prompts)" stopOpacity={0.7} />
            <stop offset="95%" stopColor="var(--color-prompts)" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="prompts"
          type="monotone"
          stroke="var(--color-prompts)"
          fill="url(#fillPrompts)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  )
}

/* ---------- Integrations sync bar chart ---------- */
const syncData = [
  { name: 'Slack', events: 1240 },
  { name: 'Shopify', events: 3180 },
  { name: 'Analytics', events: 2620 },
  { name: 'Calendar', events: 880 },
]

const syncConfig = {
  events: { label: 'Synced events', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function IntegrationsSyncChart() {
  return (
    <ChartContainer config={syncConfig} className="h-[240px] w-full">
      <BarChart data={syncData} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={44} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="events" fill="var(--color-events)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
