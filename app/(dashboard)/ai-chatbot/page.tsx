import { Sparkles, Send, Bot, User } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { ChartCard, AIUsageChart } from '@/components/dashboard/analytics-charts'
import { cn } from '@/lib/utils'

const suggestions = [
  'Write a subject line for a spring sale',
  'Summarize last month’s campaign results',
  'Suggest a re-engagement email',
  'Draft a welcome email for new subscribers',
]

type Message = { role: 'bot' | 'user'; text: string }

const conversation: Message[] = [
  { role: 'bot', text: 'Hi James! I’m your AI marketing assistant. How can I help with your campaigns today?' },
  { role: 'user', text: 'Help me write a catchy subject line for our product launch.' },
  {
    role: 'bot',
    text: 'Here are three options:\n1. “Your early access starts now ✨”\n2. “The wait is over — meet the new collection”\n3. “Be the first. Shop the launch today.”',
  },
]

export default function AIChatbotPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Chatbot"
        description="Generate copy, ideas, and insights with your marketing assistant."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-border bg-card lg:col-span-2">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent/40 text-accent-foreground">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Emitly Assistant</p>
              <p className="text-xs text-muted-foreground">Always ready to help</p>
            </div>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            {conversation.map((m, i) => (
              <div
                key={i}
                className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}
              >
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-lg',
                    m.role === 'bot'
                      ? 'bg-accent/40 text-accent-foreground'
                      : 'bg-primary text-primary-foreground',
                  )}
                >
                  {m.role === 'bot' ? <Bot className="size-4" /> : <User className="size-4" />}
                </span>
                <div
                  className={cn(
                    'max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm',
                    m.role === 'bot'
                      ? 'bg-secondary text-foreground'
                      : 'bg-primary text-primary-foreground',
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 py-2">
              <input
                placeholder="Ask anything about your campaigns..."
                className="h-9 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                aria-label="Send message"
                className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Send className="size-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Quick prompts</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap a prompt to get started instantly.
          </p>
          <div className="mt-4 space-y-3">
            {suggestions.map((s) => (
              <button
                key={s}
                className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-left text-sm text-foreground transition-colors hover:bg-secondary"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-foreground">
              Prompts this week
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Your AI assistant usage
            </p>
            <div className="mt-3">
              <AIUsageChart />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
