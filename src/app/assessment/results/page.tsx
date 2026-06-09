"use client"

import { useEffect, useRef, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { AssessmentResult, RiskCategoryResult, RiskLevel } from "@/lib/types"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Download, ShieldAlert, ShieldCheck, AlertTriangle, CheckCircle2, ChevronRight, Activity } from "lucide-react"

function getLevelColor(level: RiskLevel) {
  switch(level) {
    case 'High': return 'text-destructive bg-destructive/10 border-destructive/20';
    case 'Medium': return 'text-yellow-600 dark:text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
    case 'Low': return 'text-emerald-600 dark:text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  }
}

function getScoreColorClass(score: number) {
  if (score >= 80) return "text-emerald-500";
  if (score >= 50) return "text-yellow-500";
  return "text-destructive";
}

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const id = searchParams.get('id')
  
  const { history, currentAssessment } = useAssessmentStore()
  const [result, setResult] = useState<AssessmentResult | null>(null)
  
  const reportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (id) {
      const found = history.find(r => r.id === id) || (currentAssessment?.id === id ? currentAssessment : null)
      if (found) {
        setResult(found)
      } else {
        router.push('/assessment')
      }
    }
  }, [id, history, currentAssessment, router])

  if (!result) {
    return <div className="p-12 text-center">Loading results...</div>
  }

  const handleExportPDF = () => {
    window.print();
  }

  const categoryMap = [
    { key: 'personalDataExposure', label: 'Personal Data Exposure' },
    { key: 'sensitiveDataHandling', label: 'Sensitive Data Handling' },
    { key: 'thirdPartySharing', label: 'Third-Party Sharing' },
    { key: 'dataRetention', label: 'Data Retention' },
    { key: 'regulatoryCompliance', label: 'Regulatory Compliance' },
    { key: 'aiGovernance', label: 'AI Governance' },
  ] as const;

  return (
    <div className="container max-w-5xl mx-auto py-8 px-4 space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <Button variant="ghost" onClick={() => router.push('/assessment')} className="pl-0 hover:bg-transparent">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Assessment
        </Button>
        <Button onClick={handleExportPDF}>
          <Download className="mr-2 h-4 w-4" />
          Export as PDF
        </Button>
      </div>

      <div ref={reportRef} className="space-y-8 bg-background p-1 md:p-4 rounded-xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between p-6 bg-card rounded-2xl border shadow-sm gap-8">
          <div className="flex-1 space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <Badge variant="outline" className="text-muted-foreground uppercase tracking-wider text-xs">
                {result.input.industry}
              </Badge>
              <span className="text-muted-foreground text-sm">
                {new Date(result.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">{result.input.appName}</h1>
            <p className="text-muted-foreground line-clamp-2">{result.input.description}</p>
          </div>
          
          <div className="flex flex-col items-center justify-center bg-background rounded-full h-40 w-40 border-8 border-muted relative shadow-inner shrink-0">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                className="stroke-muted fill-none stroke-[8px]"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                className={`fill-none stroke-[8px] transition-all duration-1000 ease-out`}
                stroke={result.overallScore >= 80 ? '#10b981' : result.overallScore >= 50 ? '#f59e0b' : '#ef4444'}
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * result.overallScore) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="text-4xl font-black">{result.overallScore}</span>
            <span className="text-xs font-medium text-muted-foreground uppercase mt-1">Privacy Score</span>
          </div>
        </div>

        {/* Risk Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-card">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
              <ShieldAlert className={`h-8 w-8 mb-2 ${getScoreColorClass(result.overallScore)}`} />
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Overall Risk Level</h3>
              <Badge className={`text-sm px-4 py-1 rounded-full ${getLevelColor(result.overallLevel)}`} variant="outline">
                {result.overallLevel} Risk
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="bg-card md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Top Identified Risks</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {result.topRisks.map((risk, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">{risk.title}</p>
                      <p className="text-muted-foreground text-sm">{risk.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Findings */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            Category Analysis
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {categoryMap.map(({ key, label }) => {
              const cat = result.categories[key];
              return (
                <Card key={key} className="overflow-hidden border-l-4" style={{ borderLeftColor: cat.score >= 80 ? '#10b981' : cat.score >= 50 ? '#f59e0b' : '#ef4444' }}>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                    <CardTitle className="text-base">{label}</CardTitle>
                    <Badge variant="outline" className={getLevelColor(cat.level)}>
                      {cat.score}/100
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className={cat.score >= 80 ? '[&>div>div]:bg-emerald-500' : cat.score >= 50 ? '[&>div>div]:bg-yellow-500' : '[&>div>div]:bg-destructive'}>
                      <Progress value={cat.score} className="h-1.5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">Finding:</p>
                      <p className="text-sm text-muted-foreground">{cat.explanation}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recommendations */}
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <ShieldCheck className="h-6 w-6 text-primary" />
              Recommended Actions
            </CardTitle>
            <CardDescription>Implement these changes to improve your privacy posture.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.recommendedActions.map((action, i) => (
                <li key={i} className="flex items-start gap-3 bg-background p-3 rounded-lg border shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{action}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  )
}
