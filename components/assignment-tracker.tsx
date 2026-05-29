"use client"

import { useState } from "react"
import { ClipboardList, Plus, Trash2, Check, Circle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Assignment {
  id: string
  title: string
  subject: string
  dueDate: string
  completed: boolean
}

export function AssignmentTracker() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    { id: "1", title: "Math Problem Set", subject: "Mathematics", dueDate: "2026-06-05", completed: false },
    { id: "2", title: "Essay Draft", subject: "English", dueDate: "2026-06-03", completed: true },
  ])
  const [newTitle, setNewTitle] = useState("")
  const [newSubject, setNewSubject] = useState("")
  const [newDate, setNewDate] = useState("")

  const addAssignment = () => {
    if (newTitle && newDate) {
      setAssignments([
        ...assignments,
        {
          id: Date.now().toString(),
          title: newTitle,
          subject: newSubject || "General",
          dueDate: newDate,
          completed: false
        }
      ])
      setNewTitle("")
      setNewSubject("")
      setNewDate("")
    }
  }

  const toggleComplete = (id: string) => {
    setAssignments(assignments.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    ))
  }

  const removeAssignment = (id: string) => {
    setAssignments(assignments.filter(a => a.id !== id))
  }

  const getDaysUntil = (date: string) => {
    const diff = Math.ceil((new Date(date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  const sortedAssignments = [...assignments].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  })

  const completedCount = assignments.filter(a => a.completed).length

  return (
    <Card className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="p-2 rounded-lg bg-chart-3/20">
              <ClipboardList className="h-5 w-5 text-chart-3" />
            </div>
            Assignment Tracker
          </CardTitle>
          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            {completedCount}/{assignments.length} done
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Assignment title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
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
          <Button onClick={addAssignment} size="icon" className="h-9 w-9 shrink-0">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
          {sortedAssignments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No assignments yet. Add one above!
            </div>
          ) : (
            sortedAssignments.map((assignment, index) => {
              const daysUntil = getDaysUntil(assignment.dueDate)
              return (
                <div
                  key={assignment.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 animate-in fade-in slide-in-from-left-2 ${
                    assignment.completed 
                      ? "bg-secondary/50 opacity-60" 
                      : daysUntil <= 1 
                        ? "bg-destructive/5 border-destructive/20" 
                        : "bg-card hover:bg-secondary/50"
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <button
                    onClick={() => toggleComplete(assignment.id)}
                    className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      assignment.completed 
                        ? "bg-success border-success text-success-foreground" 
                        : "border-muted-foreground/30 hover:border-primary"
                    }`}
                  >
                    {assignment.completed ? <Check className="h-3 w-3 text-primary-foreground" /> : <Circle className="h-3 w-3 opacity-0" />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${assignment.completed ? "line-through" : ""}`}>
                      {assignment.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{assignment.subject}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className={`text-xs font-medium ${
                      assignment.completed ? "text-muted-foreground" :
                      daysUntil <= 0 ? "text-destructive" :
                      daysUntil <= 2 ? "text-warning" :
                      "text-muted-foreground"
                    }`}>
                      {assignment.completed ? "Done" :
                       daysUntil <= 0 ? "Overdue!" :
                       daysUntil === 1 ? "Tomorrow" :
                       `${daysUntil} days`}
                    </p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeAssignment(assignment.id)}
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
