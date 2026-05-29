"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import { CGPACalculator } from "@/components/cgpa-calculator"
import { AttendanceCalculator } from "@/components/attendance-calculator"
import { AssignmentTracker } from "@/components/assignment-tracker"
import { ExamCountdown } from "@/components/exam-countdown"
import { NotesSection } from "@/components/notes-section"
import { BookOpen, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-chart-4 text-primary-foreground">
                  <BookOpen className="h-6 w-6" />
                </div>
                <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-chart-3 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">Student Survival Kit</h1>
                <p className="text-xs text-muted-foreground">Student Productivity Dashboard</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-balance">
              Stay on top of your{" "}
              <span className="bg-gradient-to-r from-primary via-chart-4 to-accent bg-clip-text text-transparent">
                academic game
              </span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-balance">
              Track your grades, manage assignments, and never miss an exam. 
              Everything you need to succeed, in one place.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Active Tools", value: "5", icon: "🛠️" },
              { label: "Features", value: "15+", icon: "✨" },
              { label: "Themes", value: "2", icon: "🎨" },
              { label: "Price", value: "Free", icon: "💰" },
            ].map((stat, i) => (
              <div 
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border hover:bg-secondary/50 transition-colors animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <CGPACalculator />
            </div>
            <div className="lg:col-span-1">
              <AttendanceCalculator />
            </div>
            <div className="lg:col-span-1 md:col-span-2 lg:col-span-1">
              <ExamCountdown />
            </div>
            <div className="lg:col-span-2">
              <AssignmentTracker />
            </div>
            <div className="lg:col-span-1 md:col-span-2 lg:col-span-1">
              <NotesSection />
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center text-sm text-muted-foreground animate-in fade-in duration-1000 delay-500">
            <p>
              Built with{" "}
              <span className="text-destructive">♥</span>
              {" "} by Kritika Sharma
            </p>
            <p className="mt-1 text-xs">
              Student Survival Kit © 2026
            </p>
          </footer>
        </main>
      </div>
    </ThemeProvider>
  )
}
