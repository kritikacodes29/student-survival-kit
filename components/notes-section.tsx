"use client"

import { useState, useEffect } from "react"
import { StickyNote, Plus, Trash2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Note {
  id: string
  title: string
  content: string
  color: string
  createdAt: Date
}

const noteColors = [
  "bg-chart-1/10 border-chart-1/20",
  "bg-chart-2/10 border-chart-2/20",
  "bg-chart-3/10 border-chart-3/20",
  "bg-chart-4/10 border-chart-4/20",
  "bg-chart-5/10 border-chart-5/20",
]

export function NotesSection() {
  const [notes, setNotes] = useState<Note[]>([
    { 
      id: "1", 
      title: "Study Tips", 
      content: "Use active recall and spaced repetition for better retention.", 
      color: noteColors[0],
      createdAt: new Date()
    },
    { 
      id: "2", 
      title: "Project Ideas", 
      content: "Build a portfolio website, create a CLI tool, contribute to open source.", 
      color: noteColors[1],
      createdAt: new Date()
    },
  ])
  const [newTitle, setNewTitle] = useState("")
  const [newContent, setNewContent] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  const addNote = () => {
    if (newTitle || newContent) {
      setNotes([
        {
          id: Date.now().toString(),
          title: newTitle || "Untitled",
          content: newContent,
          color: noteColors[Math.floor(Math.random() * noteColors.length)],
          createdAt: new Date()
        },
        ...notes
      ])
      setNewTitle("")
      setNewContent("")
      setIsAdding(false)
    }
  }

  const removeNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id))
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <Card className="h-full animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="p-2 rounded-lg bg-chart-5/20">
              <StickyNote className="h-5 w-5 text-chart-5" />
            </div>
            Quick Notes
          </CardTitle>
          <Button 
            variant={isAdding ? "secondary" : "default"} 
            size="sm" 
            onClick={() => setIsAdding(!isAdding)}
            className="gap-1"
          >
            <Plus className={`h-4 w-4 transition-transform ${isAdding ? "rotate-45" : ""}`} />
            {isAdding ? "Cancel" : "New"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAdding && (
          <div className="space-y-2 p-3 rounded-lg border bg-secondary/30 animate-in fade-in slide-in-from-top-2 duration-200">
            <Input
              placeholder="Note title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="h-9 text-sm bg-background"
            />
            <Textarea
              placeholder="Write your note here..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="text-sm bg-background min-h-[80px] resize-none"
            />
            <Button onClick={addNote} size="sm" className="w-full">
              Save Note
            </Button>
          </div>
        )}

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 pl-9 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 max-h-[280px] overflow-y-auto pr-1">
          {filteredNotes.length === 0 ? (
            <div className="col-span-2 text-center py-8 text-muted-foreground text-sm">
              {searchQuery ? "No notes found" : "No notes yet. Create one!"}
            </div>
          ) : (
            filteredNotes.map((note, index) => (
              <div
                key={note.id}
                className={`group p-3 rounded-lg border transition-all hover:scale-[1.02] cursor-default animate-in fade-in zoom-in-95 duration-300 ${note.color}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-medium truncate flex-1">{note.title}</h4>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeNote(note.id)}
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-3">{note.content}</p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
