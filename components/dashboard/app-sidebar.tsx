"use client"

import {
  BookOpen,
  GraduationCap,
  Home,
  Trophy,
  FileQuestion,
  Settings,
  User,
  Bitcoin,
  TrendingUp,
  Wallet,
  Shield,
  Zap,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"

const mainNavItems = [
  { title: "Dashboard", icon: Home, isActive: true },
  { title: "My Courses", icon: BookOpen, badge: "3" },
  { title: "Certificates", icon: GraduationCap },
  { title: "Leaderboard", icon: Trophy },
  { title: "Quizzes", icon: FileQuestion, badge: "2" },
]

const courseCategories = [
  { title: "Bitcoin Basics", icon: Bitcoin, progress: 75 },
  { title: "DeFi Fundamentals", icon: TrendingUp, progress: 45 },
  { title: "Wallet Security", icon: Wallet, progress: 90 },
  { title: "Smart Contracts", icon: Shield, progress: 30 },
  { title: "NFT & Web3", icon: Zap, progress: 10 },
]

export function AppSidebar() {
  const { toggleSidebar, open } = useSidebar()

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-white">
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
              <Bitcoin className="h-5 w-5 text-primary" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
              <h1 className="text-base font-semibold text-sidebar-foreground">CryptoLearn</h1>
              <p className="text-xs text-muted-foreground">Master the future</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 group-data-[collapsible=icon]:hidden"
            onClick={toggleSidebar}
          >
            <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.isActive}
                    tooltip={item.title}
                    className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-medium"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.badge && (
                    <SidebarMenuBadge className="bg-primary text-primary-foreground rounded-full text-[10px] px-1.5">
                      {item.badge}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Learning Paths
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {courseCategories.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className="flex-col items-start h-auto py-3 gap-2 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-2 w-full">
                      <item.icon className="h-4 w-4 text-primary/80" />
                      <span className="flex-1 text-sm text-slate-700">{item.title}</span>
                      <span className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                        {item.progress}%
                      </span>
                    </div>
                    <Progress
                      value={item.progress}
                      className="h-1 w-full group-data-[collapsible=icon]:hidden"
                    />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings" className="text-slate-600 hover:bg-slate-50 hover:text-slate-900">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-3 flex items-center gap-3 rounded-lg bg-slate-50 border border-slate-100 p-3 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:justify-center">
          <Avatar className="h-8 w-8 border-2 border-primary/20">
            <AvatarImage src="/avatar.jpg" alt="User" />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
              AC
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-medium text-slate-800 truncate">Alex Chen</p>
            <p className="text-xs text-slate-500 truncate">Pro Learner</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export function SidebarToggle() {
  const { toggleSidebar, open } = useSidebar()

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9"
      onClick={toggleSidebar}
    >
      {open ? (
        <PanelLeftClose className="h-4 w-4" />
      ) : (
        <PanelLeft className="h-4 w-4" />
      )}
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  )
}
