import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { PerformanceOverTime } from '@/components/dashboard/performance-over-time'
import { CampaignPerformance } from '@/components/dashboard/campaign-performance'
import { ScheduleCampaign } from '@/components/dashboard/schedule-campaign'
import {
  ChartCard,
  EngagementAreaChart,
  GrowthLineChart,
} from '@/components/dashboard/analytics-charts'

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome, Let's dive into your personalized setup guide."
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="size-4" />
            Create campaigns
          </button>
        }
      />

      <PerformanceOverTime />

      <div className="grid gap-6 lg:grid-cols-2">
        <CampaignPerformance />
        <ScheduleCampaign />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="Engagement This Week"
          subtitle="Daily opens and clicks across all campaigns"
        >
          <EngagementAreaChart />
        </ChartCard>
        <ChartCard
          title="Subscriber Growth"
          subtitle="Total subscribers over the last 6 months"
        >
          <GrowthLineChart />
        </ChartCard>
      </div>
    </div>
  )
}
