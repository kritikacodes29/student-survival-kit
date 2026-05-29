"use client"

import { useState } from "react"
import { UserCheck, Target } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export function AttendanceCalculator() {
  const [attended, setAttended] = useState("")
  const [total, setTotal] = useState("")
  const [target, setTarget] = useState("75")

  const percentage = total && attended 
    ? ((parseFloat(attended) / parseFloat(total)) * 100).toFixed(1)
    : "0.0"
  
  const percentNum = parseFloat(percentage)
  const targetNum = parseFloat(target) || 75

  const calculateClassesNeeded = () => {
    const att = parseFloat(attended) || 0
    const tot = parseFloat(total) || 0
    if (tot === 0) return { canSkip: 0, needAttend: 0, status: "neutral" }

    if (percentNum >= targetNum) {
      let canSkip = 0
      while (((att) / (tot + canSkip + 1)) * 100 >= targetNum) {
        canSkip++
      }
      return { canSkip, needAttend: 0, status: "good" }
    } else {
      let needAttend = 0
      let newAtt = att
      let newTot = tot
      while (((newAtt + needAttend) / (newTot + needAttend)) * 100 < targetNum && needAttend < 100) {
        needAttend++
      }
      return { canSkip: 0, needAttend, status: "warning" }
    }
  }

  const { canSkip, needAttend, status } = calculateClassesNeeded()

  return (
    <Card className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-2 rounded-lg bg-accent/20">
            <UserCheck className="h-5 w-5 text-accent" />
          </div>
          Attendance Tracker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Attended</Label>
            <Input
              type="number"
              placeholder="0"
              value={attended}
              onChange={(e) => setAttended(e.target.value)}
              className="h-10 text-center font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Total</Label>
            <Input
              type="number"
              placeholder="0"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="h-10 text-center font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <Target className="h-3 w-3" /> Target %
            </Label>
            <Input
              type="number"
              placeholder="75"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="h-10 text-center font-mono"
            />
          </div>
        </div>

        <div className="relative pt-4">
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-secondary"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeLinecap="round"
                  className={`transition-all duration-700 ease-out ${
                    percentNum >= targetNum ? "text-success" : 
                    percentNum >= targetNum - 10 ? "text-warning" : 
                    "text-destructive"
                  }`}
                  strokeDasharray={`${(percentNum / 100) * 352} 352`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold font-mono">{percentage}%</span>
                <span className="text-xs text-muted-foreground">attendance</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`p-3 rounded-lg text-center text-sm transition-colors ${
          status === "good" ? "bg-success/10 text-success" :
          status === "warning" ? "bg-warning/10 text-warning" :
          "bg-secondary text-muted-foreground"
        }`}>
          {status === "good" && canSkip > 0 && (
            <span>You can skip <strong>{canSkip}</strong> more class{canSkip !== 1 ? "es" : ""}</span>
          )}
          {status === "good" && canSkip === 0 && (
            <span>Perfect! Maintain your attendance</span>
          )}
          {status === "warning" && needAttend > 0 && (
            <span>Attend <strong>{needAttend}</strong> more class{needAttend !== 1 ? "es" : ""} to reach target</span>
          )}
          {status === "neutral" && (
            <span>Enter your attendance to get started</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
