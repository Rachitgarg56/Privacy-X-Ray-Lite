"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Trash2, History } from "lucide-react"

export default function HistoryPage() {
  const router = useRouter()
  const { history, clearHistory } = useAssessmentStore()

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            <History className="h-7 w-7 text-primary" />
            Assessment History
          </h1>
          <p className="text-muted-foreground">View your past privacy risk assessments.</p>
        </div>
        
        {history.length > 0 && (
          <Button variant="outline" className="text-destructive" onClick={clearHistory}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear History
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <Card className="text-center py-12 border-dashed">
          <CardContent>
            <p className="text-muted-foreground mb-4">You haven't run any assessments yet.</p>
            <Link href="/assessment">
              <Button>Start New Assessment</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {history.map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-colors cursor-pointer" onClick={() => router.push(`/assessment/results?id=${item.id}`)}>
              <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold">{item.input.appName}</h3>
                    <Badge variant="secondary">{item.input.industry}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{item.input.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
                
                <div className="flex items-center gap-6 shrink-0">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground uppercase mb-1">Score</p>
                    <p className={`text-2xl font-black ${
                      item.overallScore >= 80 ? 'text-emerald-500' : item.overallScore >= 50 ? 'text-yellow-500' : 'text-destructive'
                    }`}>{item.overallScore}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground uppercase mb-1">Risk</p>
                    <Badge className={
                      item.overallLevel === 'High' ? 'bg-destructive/10 text-destructive hover:bg-destructive/10' :
                      item.overallLevel === 'Medium' ? 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/10' :
                      'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/10'
                    } variant="outline">
                      {item.overallLevel}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
