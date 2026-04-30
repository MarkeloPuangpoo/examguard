"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Loader2, PlusCircle, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { addQuestion } from "@/app/actions/question"
import { toast } from "sonner"

export default function AddQuestionPage() {
  const params = useParams()
  const examId = params.examId as string
  
  const [isPending, setIsPending] = useState(false)
  const [qType, setQType] = useState<"CHOICE" | "SHORT_ANSWER">("CHOICE")

  async function handleSubmit(formData: FormData) {
    setIsPending(true)
    formData.append("examId", examId)
    formData.append("type", qType)
    
    const result = await addQuestion(formData)
    if (result?.error) {
      toast.error(result.error)
      setIsPending(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href={`/dashboard/teacher/exam/${examId}`}>
          <Button variant="outline" size="icon" className="rounded h-9 w-9 bg-muted/30 border-border hover:bg-muted">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-mono tracking-widest uppercase font-bold text-foreground flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" /> INSERT QUERY
          </h1>
          <p className="text-xs font-mono text-muted-foreground mt-1">Append new evaluation block to protocol.</p>
        </div>
      </div>

      <Card className="premium-card overflow-hidden">
        <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
          <CardTitle className="text-xs font-mono text-primary uppercase tracking-widest">Query Configuration</CardTitle>
          <CardDescription className="text-[10px] font-mono mt-1">Define structural parameters</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 bg-background/30">
          <form action={handleSubmit} className="space-y-6">
            
            <div className="space-y-3">
              <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Node Type</Label>
              <RadioGroup 
                value={qType} 
                onValueChange={(v: "CHOICE" | "SHORT_ANSWER") => setQType(v)}
                className="flex gap-4"
              >
                <div className={`flex items-center space-x-2 p-3 rounded border flex-1 cursor-pointer transition-all ${
                  qType === "CHOICE" ? "bg-primary/10 border-primary/40 shadow-[0_0_10px_rgba(var(--primary),0.1)]" : "bg-muted/20 border-border hover:bg-muted/40"
                }`}>
                  <RadioGroupItem value="CHOICE" id="r-choice" className="border-border text-primary" />
                  <Label htmlFor="r-choice" className="cursor-pointer font-mono text-xs uppercase tracking-wider flex-1 text-foreground/90">MULTI_NODE</Label>
                </div>
                <div className={`flex items-center space-x-2 p-3 rounded border flex-1 cursor-pointer transition-all ${
                  qType === "SHORT_ANSWER" ? "bg-amber-500/10 border-amber-500/40 shadow-[0_0_10px_rgba(var(--amber-500),0.1)]" : "bg-muted/20 border-border hover:bg-muted/40"
                }`}>
                  <RadioGroupItem value="SHORT_ANSWER" id="r-short" className="border-border text-amber-500" />
                  <Label htmlFor="r-short" className="cursor-pointer font-mono text-xs uppercase tracking-wider flex-1 text-foreground/90">TEXT_BUFFER</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="text" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Payload (Question Text)</Label>
              <Textarea 
                id="text" 
                name="text" 
                placeholder="Input query string..." 
                required 
                className="min-h-[100px] rounded bg-muted/20 border-border focus:bg-background focus:ring-1 focus:ring-primary font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="points" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Weight (Points)</Label>
              <Input 
                id="points" 
                name="points" 
                type="number" 
                min="1" 
                defaultValue="1" 
                required 
                className="w-24 h-10 rounded bg-muted/20 border-border focus:bg-background focus:ring-1 focus:ring-primary font-mono text-sm text-center"
              />
            </div>

            {qType === "CHOICE" && (
              <div className="space-y-4 p-5 border border-primary/20 rounded bg-primary/5">
                <Label className="text-primary font-mono text-xs uppercase tracking-widest">Available Vectors (Options)</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="opt1" className="text-[9px] font-mono uppercase text-muted-foreground">Vector 1 (REQ)</Label>
                    <Input id="opt1" name="opt1" required placeholder="Data string 1" className="h-9 rounded bg-background/50 border-border font-mono text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt2" className="text-[9px] font-mono uppercase text-muted-foreground">Vector 2 (REQ)</Label>
                    <Input id="opt2" name="opt2" required placeholder="Data string 2" className="h-9 rounded bg-background/50 border-border font-mono text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt3" className="text-[9px] font-mono uppercase text-muted-foreground">Vector 3 (OPT)</Label>
                    <Input id="opt3" name="opt3" placeholder="Data string 3" className="h-9 rounded bg-background/50 border-border font-mono text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt4" className="text-[9px] font-mono uppercase text-muted-foreground">Vector 4 (OPT)</Label>
                    <Input id="opt4" name="opt4" placeholder="Data string 4" className="h-9 rounded bg-background/50 border-border font-mono text-xs" />
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-primary/20 mt-4">
                  <Label htmlFor="correctAnswer" className="text-emerald-400 font-mono text-[10px] uppercase tracking-widest">Valid Vector (Exact Match)</Label>
                  <Input 
                    id="correctAnswer" 
                    name="correctAnswer" 
                    required 
                    placeholder="Must precisely match one vector above" 
                    className="h-10 rounded border-emerald-500/30 bg-emerald-500/5 focus:ring-emerald-500/50 font-mono text-xs text-emerald-100"
                  />
                  <p className="text-[9px] font-mono text-muted-foreground uppercase opacity-70">Strict string comparison applied during validation.</p>
                </div>
              </div>
            )}

            {qType === "SHORT_ANSWER" && (
              <div className="space-y-2 p-5 border border-amber-500/20 rounded bg-amber-500/5">
                <Label htmlFor="correctAnswer" className="text-amber-400 font-mono text-xs uppercase tracking-widest">Validation Matrix (Reference)</Label>
                <Textarea 
                  id="correctAnswer" 
                  name="correctAnswer" 
                  placeholder="Insert keywords or heuristics for manual grading..." 
                  className="rounded bg-background/50 border-border font-mono text-xs min-h-[80px]"
                />
                <p className="text-[9px] font-mono text-muted-foreground uppercase opacity-70">Auto-grading disabled for this node type. Manual verification required.</p>
              </div>
            )}

            <div className="pt-6 mt-4 border-t border-border/50 flex justify-end gap-3">
              <Link href={`/dashboard/teacher/exam/${examId}`}>
                <Button type="button" variant="ghost" className="rounded text-[10px] font-mono uppercase tracking-widest h-9">ABORT</Button>
              </Link>
              <Button type="submit" disabled={isPending} className="rounded bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(var(--primary),0.3)] text-[10px] font-mono uppercase tracking-widest h-9">
                {isPending ? (
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <PlusCircle className="mr-2 h-3.5 w-3.5" />
                )}
                INJECT QUERY
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
