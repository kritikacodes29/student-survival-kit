"use client"

import { useState, useEffect } from "react"
import { Timer, Plus, Trash2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Exam {
  id: string
  name: string
  date: string
  subject: string
}

export function ExamCountdown() {
  const [exams, setExams] = useState<Exam[]>([
    { id: "1", name: "Midterm Exam", subject: "Computer Science", date: "2026-06-15" },
    { id: "2", name: "Final Exam", subject: "Mathematics", date: "2026-07-01" },
  ])
  const [newName, setNewName] = useState("")
  const [newSubject, setNewSubject] = useState("")
  const [newDate, setNewDate] = useState("")
  const [now, setNow] = useState<Date | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const addExam = () => {
    if (newName && newDate) {
      setExams([
        ...exams,
        {
          id: Date.now().toString(),
          name: newName,
          subject: newSubject || "General",
          date: newDate
        }
      ])
      setNewName("")
      setNewSubject("")
      setNewDate("")
    }
  }

  const removeExam = (id: string) => {
    setExams(exams.filter(e => e.id !== id))
  }

  const getTimeRemaining = (date: string) => {
    if (!now) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: false }
    
    const target = new Date(date).getTime()
    const diff = target - now.getTime()

    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      passed: false
    }
  }

  const sortedExams = [...exams].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  const nextExam = sortedExams.find(e => !getTimeRemaining(e.date).passed)
  const nextExamTime = nextExam ? getTimeRemaining(nextExam.date) : null

  return (
    <Card className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-2 rounded-lg bg-chart-4/20">
            <Timer className="h-5 w-5 text-chart-4" />
          </div>
          Exam Countdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!mounted ? (
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-chart-4/10 border border-primary/20">
            <p className="text-xs text-muted-foreground mb-1">Loading...</p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {["Days", "Hours", "Mins", "Secs"].map((label, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold font-mono text-foreground">--</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </div>
        ) : nextExam && nextExamTime ? (
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-chart-4/10 border border-primary/20">
            <p className="text-xs text-muted-foreground mb-1">Next up: {nextExam.name}</p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { value: nextExamTime.days, label: "Days" },
                { value: nextExamTime.hours, label: "Hours" },
                { value: nextExamTime.minutes, label: "Mins" },
                { value: nextExamTime.seconds, label: "Secs" },
              ].map((item, i) => (
                <div key={i} className="animate-in fade-in duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="text-2xl font-bold font-mono text-foreground">
                    {item.value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex gap-2">
          <Input
            placeholder="Exam name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="h-9 text-sm"
          />
          <Input
            placeholder="Subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="w-24 h-9 text-sm"
          />
          <Input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="w-36 h-9 text-sm"
          />
          <Button onClick={addExam} size="icon" className="h-9 w-9 shrink-0">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
          {sortedExams.map((exam, index) => {
            const time = getTimeRemaining(exam.date)
            return (
              <div
                key={exam.id}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all animate-in fade-in slide-in-from-left-2 ${
                  time.passed 
                    ? "bg-secondary/50 opacity-60" 
                    : time.days <= 3 
                      ? "bg-destructive/5 border-destructive/20" 
                      : "bg-card hover:bg-secondary/50"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Calendar className={`h-4 w-4 shrink-0 ${
                  time.passed ? "text-muted-foreground" :
                  time.days <= 3 ? "text-destructive" : "text-chart-4"
                }`} />
                
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${time.passed ? "line-through" : ""}`}>
                    {exam.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{exam.subject}</p>
                </div>

                <div className="text-right shrink-0">
                  <p className={`text-xs font-mono font-medium ${
                    time.passed ? "text-muted-foreground" :
                    time.days <= 3 ? "text-destructive" :
                    "text-muted-foreground"
                  }`}>
                    {time.passed ? "Completed" : `${time.days}d ${time.hours}h`}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeExam(exam.id)}
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
