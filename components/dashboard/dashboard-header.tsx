"use client"

import { Search, Bell, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { SidebarToggle } from "./app-sidebar"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-slate-200 bg-white px-4 md:px-6 shadow-sm">
      <SidebarTrigger className="md:hidden" />
      <div className="hidden md:block">
        <SidebarToggle />
      </div>

      <div className="flex-1 flex items-center gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search courses, lessons..."
            className="pl-9 bg-slate-50 border-slate-200 focus:border-primary focus:bg-white h-9 text-slate-700 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="hidden md:flex gap-2 border-primary/30 text-primary hover:bg-primary hover:text-white hover:border-primary h-9"
        >
          <Sparkles className="h-4 w-4" />
          Upgrade to Pro
        </Button>

        <Button variant="ghost" size="icon" className="relative h-9 w-9 text-slate-600 hover:text-slate-900 hover:bg-slate-100">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[10px] bg-primary text-white">
            3
          </Badge>
        </Button>
      </div>
    </header>
  )
}
