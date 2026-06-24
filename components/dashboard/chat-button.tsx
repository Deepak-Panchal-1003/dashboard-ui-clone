import { MessageSquareText } from 'lucide-react'

export function ChatButton() {
  return (
    <button
      aria-label="Open chat support"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageSquareText className="size-6" />
    </button>
  )
}
