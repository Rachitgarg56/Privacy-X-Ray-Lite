export type Industry = 'Healthcare' | 'Fintech' | 'E-commerce' | 'HR' | 'Education' | 'SaaS' | 'Other';

export type DataType = 
  | 'Name' 
  | 'Email' 
  | 'Phone Number' 
  | 'Location' 
  | 'Financial Data' 
  | 'Health Data' 
  | 'Biometric Data' 
  | 'Employee Data' 
  | 'Customer Support Data' 
  | 'Behavioral Data';

export interface AssessmentInput {
  id: string;
  appName: string;
  industry: Industry;
  description: string;
  dataTypes: DataType[];
  thirdPartySharing: boolean;
  createdAt: string;
}

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface RiskCategoryResult {
  score: number;
  level: RiskLevel;
  explanation: string;
  recommendation: string;
}

export interface AssessmentResult {
  id: string;
  inputId: string;
  input: AssessmentInput;
  overallScore: number;
  overallLevel: RiskLevel;
  categories: {
    personalDataExposure: RiskCategoryResult;
    sensitiveDataHandling: RiskCategoryResult;
    thirdPartySharing: RiskCategoryResult;
    dataRetention: RiskCategoryResult;
    regulatoryCompliance: RiskCategoryResult;
    aiGovernance: RiskCategoryResult;
  };
  topRisks: { title: string; description: string }[];
  recommendedActions: string[];
  createdAt: string;
}
