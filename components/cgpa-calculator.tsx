"use client"

import { useState } from "react"
import { Plus, Trash2, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Course {
  id: string
  name: string
  credits: string
  grade: string
}

const gradePoints: Record<string, number> = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "D-": 0.7,
  "F": 0.0
}

export function CGPACalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: "1", name: "", credits: "", grade: "" }
  ])

  const addCourse = () => {
    setCourses([...courses, { id: Date.now().toString(), name: "", credits: "", grade: "" }])
  }

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id))
    }
  }

  const updateCourse = (id: string, field: keyof Course, value: string) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c))
  }

  const calculateCGPA = () => {
    let totalPoints = 0
    let totalCredits = 0

    courses.forEach(course => {
      const credits = parseFloat(course.credits)
      const gradePoint = gradePoints[course.grade.toUpperCase()]

      if (!isNaN(credits) && gradePoint !== undefined) {
        totalPoints += credits * gradePoint
        totalCredits += credits
      }
    })

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00"
  }

  const cgpa = calculateCGPA()
  const cgpaNum = parseFloat(cgpa)

  return (
    <Card className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-2 rounded-lg bg-primary/10">
            <GraduationCap className="h-5 w-5 text-primary" />
          </div>
          CGPA Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
          {courses.map((course, index) => (
            <div 
              key={course.id} 
              className="flex gap-2 items-center animate-in fade-in slide-in-from-left-2 duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Input
                placeholder="Course"
                value={course.name}
                onChange={(e) => updateCourse(course.id, "name", e.target.value)}
                className="flex-1 h-9 text-sm"
              />
              <Input
                placeholder="Credits"
                type="number"
                value={course.credits}
                onChange={(e) => updateCourse(course.id, "credits", e.target.value)}
                className="w-20 h-9 text-sm"
              />
              <Input
                placeholder="Grade"
                value={course.grade}
                onChange={(e) => updateCourse(course.id, "grade", e.target.value)}
                className="w-20 h-9 text-sm uppercase"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeCourse(course.id)}
                className="h-9 w-9 text-muted-foreground hover:text-destructive transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button 
          onClick={addCourse} 
          variant="outline" 
          size="sm" 
          className="w-full gap-2 hover:bg-primary/10 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Course
        </Button>

        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Your CGPA</span>
            <span className={`text-3xl font-bold font-mono transition-colors ${
              cgpaNum >= 3.5 ? "text-success" : 
              cgpaNum >= 2.5 ? "text-warning" : 
              cgpaNum > 0 ? "text-destructive" : "text-muted-foreground"
            }`}>
              {cgpa}
            </span>
          </div>
          <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ease-out rounded-full ${
                cgpaNum >= 3.5 ? "bg-success" : 
                cgpaNum >= 2.5 ? "bg-warning" : 
                "bg-destructive"
              }`}
              style={{ width: `${(cgpaNum / 4) * 100}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
