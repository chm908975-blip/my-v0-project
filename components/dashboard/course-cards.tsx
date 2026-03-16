"use client"

import { Clock, Users, Star, Play, BookOpen } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Course {
  id: string
  title: string
  description: string
  category: string
  duration: string
  students: number
  rating: number
  progress?: number
  lessons: number
  image: string
  level: "Beginner" | "Intermediate" | "Advanced"
}

const courses: Course[] = [
  {
    id: "1",
    title: "Bitcoin Fundamentals",
    description: "Learn the basics of Bitcoin, blockchain technology, and how decentralized networks work.",
    category: "Cryptocurrency",
    duration: "4h 30m",
    students: 12453,
    rating: 4.9,
    progress: 75,
    lessons: 24,
    image: "/courses/bitcoin.jpg",
    level: "Beginner",
  },
  {
    id: "2",
    title: "DeFi Masterclass",
    description: "Deep dive into decentralized finance protocols, yield farming, and liquidity provision.",
    category: "DeFi",
    duration: "6h 15m",
    students: 8234,
    rating: 4.8,
    progress: 45,
    lessons: 32,
    image: "/courses/defi.jpg",
    level: "Intermediate",
  },
  {
    id: "3",
    title: "Smart Contract Development",
    description: "Build and deploy smart contracts on Ethereum using Solidity programming language.",
    category: "Development",
    duration: "8h 45m",
    students: 5621,
    rating: 4.7,
    lessons: 42,
    image: "/courses/smart-contracts.jpg",
    level: "Advanced",
  },
  {
    id: "4",
    title: "Crypto Trading Strategies",
    description: "Master technical analysis, risk management, and trading psychology for crypto markets.",
    category: "Trading",
    duration: "5h 20m",
    students: 15789,
    rating: 4.6,
    progress: 30,
    lessons: 28,
    image: "/courses/trading.jpg",
    level: "Intermediate",
  },
]

const levelColors = {
  Beginner: "bg-success/10 text-success border-success/20",
  Intermediate: "bg-warning/10 text-orange-600 border-warning/20",
  Advanced: "bg-primary/10 text-primary border-primary/20",
}

export function CourseCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {courses.map((course) => (
        <Card
          key={course.id}
          className="group overflow-hidden border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300"
        >
          <CardHeader className="p-0">
            <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-slate-50/50 to-primary/5 flex items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="absolute top-3 left-3">
                <Badge variant="outline" className={`${levelColors[course.level]} text-xs font-medium bg-white/80 backdrop-blur-sm`}>
                  {course.level}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-white/95 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <Button size="sm" className="gap-2 shadow-lg">
                  <Play className="h-4 w-4" />
                  {course.progress ? "Continue" : "Start"}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                {course.category}
              </Badge>
              <div className="flex items-center gap-1 text-xs text-slate-500 ml-auto">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                <span className="font-medium text-slate-700">{course.rating}</span>
              </div>
            </div>
            <h3 className="font-semibold text-slate-800 mb-2 line-clamp-1">{course.title}</h3>
            <p className="text-sm text-slate-500 line-clamp-2 mb-3 leading-relaxed">
              {course.description}
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                <span>{course.students.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
          {course.progress !== undefined && (
            <CardFooter className="px-4 pb-4 pt-0">
              <div className="w-full">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-500">Progress</span>
                  <span className="text-primary font-semibold">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5" />
              </div>
            </CardFooter>
          )}
        </Card>
      ))}
    </div>
  )
}
