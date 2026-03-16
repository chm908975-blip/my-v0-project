"use client"

import { useState } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CourseCards } from "@/components/dashboard/course-cards"
import { ProgressTracker } from "@/components/dashboard/progress-tracker"
import { LessonPlayer } from "@/components/dashboard/lesson-player"
import { QuizSection } from "@/components/dashboard/quiz-section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Play, FileQuestion, BarChart3 } from "lucide-react"

export default function CryptoLearnDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen bg-slate-50/50">
        <DashboardHeader />
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-slate-800 mb-1">
                Welcome back, Alex
              </h1>
              <p className="text-slate-500">
                Continue your crypto learning journey. You&apos;re making great progress!
              </p>
            </div>

            {/* Main Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="bg-white border border-slate-200 p-1 gap-1 shadow-sm">
                <TabsTrigger
                  value="overview"
                  className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger
                  value="courses"
                  className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">Courses</span>
                </TabsTrigger>
                <TabsTrigger
                  value="lesson"
                  className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Play className="h-4 w-4" />
                  <span className="hidden sm:inline">Current Lesson</span>
                </TabsTrigger>
                <TabsTrigger
                  value="quiz"
                  className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <FileQuestion className="h-4 w-4" />
                  <span className="hidden sm:inline">Quiz</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8 mt-6">
                <section>
                  <ProgressTracker />
                </section>
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-800">Continue Learning</h2>
                    <button
                      onClick={() => setActiveTab("courses")}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      View All Courses
                    </button>
                  </div>
                  <CourseCards />
                </section>
              </TabsContent>

              <TabsContent value="courses" className="mt-6">
                <section>
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-slate-800 mb-1">All Courses</h2>
                    <p className="text-slate-500">
                      Explore our comprehensive library of cryptocurrency and blockchain courses.
                    </p>
                  </div>
                  <CourseCards />
                </section>
              </TabsContent>

              <TabsContent value="lesson" className="mt-6">
                <section>
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-slate-800 mb-1">
                      Bitcoin Fundamentals
                    </h2>
                    <p className="text-slate-500">
                      Lesson 3 of 8 • Mining and Consensus
                    </p>
                  </div>
                  <LessonPlayer />
                </section>
              </TabsContent>

              <TabsContent value="quiz" className="mt-6">
                <section>
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-slate-800 mb-1">Knowledge Check</h2>
                    <p className="text-slate-500">
                      Test your understanding of Bitcoin basics with this quick quiz.
                    </p>
                  </div>
                  <QuizSection />
                </section>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
