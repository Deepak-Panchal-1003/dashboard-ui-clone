'use client'

import Image from 'next/image'
import { Search, Gift, Bell, ChevronDown, Menu } from 'lucide-react'

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="flex h-16 items-center gap-4 border-b border-border bg-card px-4 md:px-6">
      <button
        aria-label="Open menu"
        onClick={onMenuClick}
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground lg:hidden"
      >
        <Menu className="size-5" />
      </button>
      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search"
          className="h-10 w-full rounded-xl border border-border bg-secondary/60 pl-9 pr-16 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-card px-1.5 py-0.5 text-xs text-muted-foreground sm:flex">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          aria-label="Rewards"
          className="flex size-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
        >
          <Gift className="size-4" />
        </button>
        <button
          aria-label="Notifications"
          className="flex size-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
        >
          <Bell className="size-4" />
        </button>

        <div className="ml-1 flex items-center gap-2 rounded-full pl-1 pr-2">
          <Image
            src="/avatar.png"
            alt="James Passaquindici"
            width={36}
            height={36}
            className="size-9 rounded-full object-cover"
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium text-foreground">
              James Passaquindici
            </span>
            <span className="text-xs text-muted-foreground">ID: 4827682</span>
          </span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </div>
      </div>
    </header>
  )
}
