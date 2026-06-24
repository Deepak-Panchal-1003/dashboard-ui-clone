'use client'

import { useState, type ReactNode } from 'react'
import { Sidebar, MobileSidebar } from '@/components/dashboard/sidebar'
import { Topbar } from '@/components/dashboard/topbar'
import { ChatButton } from '@/components/dashboard/chat-button'

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-dvh overflow-hidden bg-background p-2 md:p-3">
      <div className="flex w-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <Sidebar />
        <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col bg-background">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
      <ChatButton />
    </div>
  )
}
