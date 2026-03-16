"use client"

import { Flame, Target, Clock, Trophy, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const stats = [
  {
    title: "Learning Streak",
    value: "12",
    unit: "days",
    icon: Flame,
    change: "+3 from last week",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
  },
  {
    title: "Courses Completed",
    value: "8",
    unit: "courses",
    icon: Trophy,
    change: "2 this month",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Hours Learned",
    value: "47",
    unit: "hours",
    icon: Clock,
    change: "+12h this week",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "XP Earned",
    value: "2,450",
    unit: "points",
    icon: TrendingUp,
    change: "+350 today",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

const weeklyGoals = [
  { day: "Mon", completed: true, hours: 2 },
  { day: "Tue", completed: true, hours: 1.5 },
  { day: "Wed", completed: true, hours: 3 },
  { day: "Thu", completed: true, hours: 2 },
  { day: "Fri", completed: false, hours: 0 },
  { day: "Sat", completed: false, hours: 0 },
  { day: "Sun", completed: false, hours: 0 },
]

export function ProgressTracker() {
  const totalHoursThisWeek = weeklyGoals.reduce((sum, day) => sum + day.hours, 0)
  const weeklyGoal = 10
  const progressPercentage = Math.min((totalHoursThisWeek / weeklyGoal) * 100, 100)

  return (
    <div className="space-y-6">
      {/* Overall Course Progress */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold text-slate-800">Overall Progress</h3>
              <p className="text-sm text-slate-500">Your learning journey so far</p>
            </div>
            <span className="text-2xl font-bold text-primary">68%</span>
          </div>
          <Progress value={68} className="h-3" />
          <div className="flex items-center justify-between mt-3 text-sm text-slate-500">
            <span>8 of 12 courses started</span>
            <span>3 courses completed</span>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-slate-200 bg-white shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-2xl font-bold text-slate-800">{stat.value}</span>
                    <span className="text-sm text-slate-500">{stat.unit}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{stat.change}</p>
                </div>
                <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Progress */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2 text-slate-800">
              <Target className="h-5 w-5 text-primary" />
              Weekly Learning Goal
            </CardTitle>
            <span className="text-sm text-slate-500">
              {totalHoursThisWeek}h / {weeklyGoal}h
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercentage} className="h-2 mb-4" />
          <div className="grid grid-cols-7 gap-2">
            {weeklyGoals.map((day) => (
              <div key={day.day} className="flex flex-col items-center gap-2">
                <div
                  className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-colors ${
                    day.completed
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {day.hours > 0 ? `${day.hours}h` : "-"}
                </div>
                <span className="text-xs text-slate-500">{day.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Preview */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2 text-slate-800">
              <Trophy className="h-5 w-5 text-amber-500" />
              Recent Achievements
            </CardTitle>
            <span className="text-sm text-primary cursor-pointer hover:underline font-medium">View All</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {[
              { name: "First Steps", emoji: "rocket", earned: true },
              { name: "Quick Learner", emoji: "zap", earned: true },
              { name: "Streak Master", emoji: "fire", earned: true },
              { name: "Quiz Champion", emoji: "trophy", earned: false },
              { name: "DeFi Expert", emoji: "gem", earned: false },
            ].map((achievement) => (
              <div
                key={achievement.name}
                className={`flex flex-col items-center gap-2 min-w-[85px] p-3 rounded-lg transition-colors ${
                  achievement.earned ? "bg-primary/5 border border-primary/20" : "bg-slate-50 opacity-60"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    achievement.earned ? "bg-primary/10" : "bg-slate-100"
                  }`}
                >
                  <Trophy
                    className={`h-5 w-5 ${achievement.earned ? "text-primary" : "text-slate-400"}`}
                  />
                </div>
                <span className="text-xs text-center text-slate-600 font-medium">
                  {achievement.name}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
