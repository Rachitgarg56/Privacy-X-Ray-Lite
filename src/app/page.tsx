import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Database, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 text-center">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          <ShieldCheck className="mr-2 h-4 w-4" />
          Production-Ready Privacy Scoring
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
          Privacy X-Ray <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Lite</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          Analyze AI applications for privacy risks in seconds. Ensure compliance and protect user data with our advanced rule-based engine.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link href="/assessment">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all">
              Start Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/history">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full">
              View History
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mt-24 mb-24 text-left">
        <div className="flex flex-col space-y-4 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <Database className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Deep Data Analysis</h3>
          <p className="text-muted-foreground">Comprehensive evaluation of the data types your AI application collects, processes, and stores.</p>
        </div>
        
        <div className="flex flex-col space-y-4 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Risk Scoring</h3>
          <p className="text-muted-foreground">Actionable risk levels calculated across 6 major privacy vectors including AI Governance and Regulatory Compliance.</p>
        </div>

        <div className="flex flex-col space-y-4 p-6 rounded-2xl bg-card border shadow-sm">
          <div className="h-12 w-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <FileText className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold">Actionable Reports</h3>
          <p className="text-muted-foreground">Generate and export beautiful PDF reports with precise recommendations for risk mitigation.</p>
        </div>
      </div>
    </div>
  );
}
