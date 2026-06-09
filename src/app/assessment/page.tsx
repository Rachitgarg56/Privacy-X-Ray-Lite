"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Loader2, Shield } from "lucide-react"

import { Industry, DataType } from "@/lib/types"
import { generateRiskAssessment } from "@/lib/riskEngine"
import { useAssessmentStore } from "@/store/useAssessmentStore"

const INDUSTRIES: Industry[] = ['Healthcare', 'Fintech', 'E-commerce', 'HR', 'Education', 'SaaS', 'Other']
const DATA_TYPES: DataType[] = [
  'Name', 'Email', 'Phone Number', 'Location', 
  'Financial Data', 'Health Data', 'Biometric Data', 
  'Employee Data', 'Customer Support Data', 'Behavioral Data'
]

export default function AssessmentPage() {
  const router = useRouter()
  const { addAssessment } = useAssessmentStore()
  
  const [appName, setAppName] = useState("")
  const [industry, setIndustry] = useState<Industry>("SaaS")
  const [description, setDescription] = useState("")
  const [dataTypes, setDataTypes] = useState<DataType[]>([])
  const [thirdPartySharing, setThirdPartySharing] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleDataTypeChange = (type: DataType, checked: boolean) => {
    if (checked) {
      setDataTypes([...dataTypes, type])
    } else {
      setDataTypes(dataTypes.filter(t => t !== type))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsAnalyzing(true)

    // Simulate API call / analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const input = {
      id: 'req_' + Math.random().toString(36).substr(2, 9),
      appName,
      industry,
      description,
      dataTypes,
      thirdPartySharing,
      createdAt: new Date().toISOString()
    }

    const result = generateRiskAssessment(input)
    addAssessment(result)

    setIsAnalyzing(false)
    router.push(`/assessment/results?id=${result.id}`)
  }

  return (
    <div className="container max-w-3xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">New Privacy Assessment</h1>
        <p className="text-muted-foreground">Fill in the details of your AI application to generate a comprehensive privacy risk report.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Application Details
            </CardTitle>
            <CardDescription>Basic information about your product</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="appName">Application Name <span className="text-destructive">*</span></Label>
                <Input 
                  id="appName" 
                  required 
                  placeholder="e.g. HealthAssist AI" 
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry <span className="text-destructive">*</span></Label>
                <Select value={industry} onValueChange={(val) => setIndustry(val as Industry)} required>
                  <SelectTrigger id="industry">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map(ind => (
                      <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">AI Application Description <span className="text-destructive">*</span></Label>
              <Textarea 
                id="description" 
                required 
                placeholder="Describe what your AI application does, how it uses models, and how it processes data..."
                className="min-h-[120px] resize-y"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="space-y-1">
                <Label className="text-base">Data Types Collected</Label>
                <p className="text-sm text-muted-foreground">Select all types of data your application processes.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-muted/30 p-4 rounded-lg border">
                {DATA_TYPES.map(type => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`dt-${type}`} 
                      checked={dataTypes.includes(type)}
                      onCheckedChange={(checked) => handleDataTypeChange(type, checked as boolean)}
                    />
                    <label 
                      htmlFor={`dt-${type}`} 
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-4 bg-muted/10 gap-4">
                <div className="space-y-0.5">
                  <Label className="text-base">Third-Party Data Sharing</Label>
                  <p className="text-sm text-muted-foreground">
                    Does this application share data with external APIs or third-party vendors?
                  </p>
                </div>
                <Switch 
                  checked={thirdPartySharing}
                  onCheckedChange={setThirdPartySharing}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 border-t py-6 flex justify-end">
            <Button 
              type="submit" 
              size="lg" 
              className="w-full md:w-auto"
              disabled={isAnalyzing || !appName || !description}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Privacy Risks...
                </>
              ) : (
                "Analyze Privacy Risks"
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  )
}
