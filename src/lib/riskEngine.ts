import { AssessmentInput, AssessmentResult, RiskCategoryResult, RiskLevel } from './types';

function calculateLevel(score: number): RiskLevel {
  if (score >= 80) return 'Low';
  if (score >= 50) return 'Medium';
  return 'High';
}

export function generateRiskAssessment(input: AssessmentInput): AssessmentResult {
  const { industry, dataTypes, thirdPartySharing, description } = input;
  const descLower = description.toLowerCase();

  // 1. Personal Data Exposure (0-100 where 100 is excellent privacy)
  let pdeRisk = 0;
  if (dataTypes.includes('Name')) pdeRisk += 10;
  if (dataTypes.includes('Email')) pdeRisk += 10;
  if (dataTypes.includes('Phone Number')) pdeRisk += 15;
  if (dataTypes.includes('Location')) pdeRisk += 20;
  if (dataTypes.includes('Behavioral Data')) pdeRisk += 15;
  
  let pdeScore = Math.max(0, 100 - pdeRisk);
  
  // 2. Sensitive Data Handling
  let sdhRisk = 0;
  if (dataTypes.includes('Health Data')) sdhRisk += 35;
  if (dataTypes.includes('Financial Data')) sdhRisk += 30;
  if (dataTypes.includes('Biometric Data')) sdhRisk += 40;
  if (dataTypes.includes('Employee Data')) sdhRisk += 20;
  
  if (industry === 'Healthcare') sdhRisk += 10;
  
  let sdhScore = Math.max(0, 100 - sdhRisk);

  // 3. Third-Party Sharing Risk
  let tpsRisk = 0;
  if (thirdPartySharing) tpsRisk += 40;
  if (descLower.includes('api') || descLower.includes('integration') || descLower.includes('cloud')) {
    tpsRisk += 15;
  }
  let tpsScore = Math.max(0, 100 - tpsRisk);

  // 4. Data Retention Risk
  let drRisk = 10; // Base risk
  if (descLower.includes('store forever') || descLower.includes('indefinite')) drRisk += 50;
  if (descLower.includes('log') || descLower.includes('history')) drRisk += 20;
  let drScore = Math.max(0, 100 - drRisk);

  // 5. Regulatory Compliance Risk
  let rcRisk = 0;
  if (industry === 'Healthcare' || dataTypes.includes('Health Data')) rcRisk += 30; // HIPAA
  if (industry === 'Fintech' || dataTypes.includes('Financial Data')) rcRisk += 30; // GLBA/PCI
  if (dataTypes.includes('Location') || dataTypes.includes('Behavioral Data')) rcRisk += 20; // GDPR/CCPA
  if (industry === 'Education') rcRisk += 20; // FERPA
  if (industry === 'HR' || dataTypes.includes('Employee Data')) rcRisk += 20;
  let rcScore = Math.max(0, 100 - rcRisk);

  // 6. AI Governance Risk
  let aiRisk = 20; // Base AI risk
  if (descLower.includes('train') || descLower.includes('model') || descLower.includes('fine-tune')) aiRisk += 30;
  if (descLower.includes('generative') || descLower.includes('llm') || descLower.includes('openai')) aiRisk += 20;
  if (descLower.includes('automated decision') || descLower.includes('prediction')) aiRisk += 30;
  let aiScore = Math.max(0, 100 - aiRisk);

  const categories = {
    personalDataExposure: {
      score: pdeScore,
      level: calculateLevel(pdeScore),
      explanation: pdeScore < 50 ? 'High volume of personal identifiers collected.' : pdeScore < 80 ? 'Moderate personal data collection.' : 'Minimal personal identifiers collected.',
      recommendation: 'Implement data minimization. Only collect what is strictly necessary.'
    },
    sensitiveDataHandling: {
      score: sdhScore,
      level: calculateLevel(sdhScore),
      explanation: sdhScore < 50 ? 'Highly sensitive data types are being processed.' : sdhScore < 80 ? 'Some sensitive information is handled.' : 'No highly sensitive data detected.',
      recommendation: sdhScore < 80 ? 'Implement strict encryption (at rest and in transit) and stringent access controls.' : 'Maintain current data hygiene.'
    },
    thirdPartySharing: {
      score: tpsScore,
      level: calculateLevel(tpsScore),
      explanation: thirdPartySharing ? 'Data is explicitly shared with third parties.' : tpsScore < 100 ? 'Potential integrations may expose data.' : 'Data remains internal.',
      recommendation: thirdPartySharing ? 'Establish robust DPAs (Data Processing Agreements) and audit vendor security.' : 'Monitor future integrations for data leakage.'
    },
    dataRetention: {
      score: drScore,
      level: calculateLevel(drScore),
      explanation: drScore < 50 ? 'Potentially indefinite or broad data retention.' : 'Standard retention practices inferred.',
      recommendation: 'Define and enforce strict automated data retention and deletion policies.'
    },
    regulatoryCompliance: {
      score: rcScore,
      level: calculateLevel(rcScore),
      explanation: rcScore < 50 ? 'High likelihood of strict regulatory requirements (e.g., HIPAA, GDPR).' : 'Subject to standard privacy laws.',
      recommendation: 'Consult legal counsel to ensure specific compliance frameworks are met.'
    },
    aiGovernance: {
      score: aiScore,
      level: calculateLevel(aiScore),
      explanation: aiScore < 50 ? 'AI models may be training on user data or making automated decisions.' : 'Basic AI usage detected.',
      recommendation: 'Provide clear opt-outs for AI training and ensure human-in-the-loop for critical decisions.'
    }
  };

  const overallScore = Math.round((pdeScore + sdhScore + tpsScore + drScore + rcScore + aiScore) / 6);
  const overallLevel = calculateLevel(overallScore);

  const topRisks = [];
  if (sdhScore < 60) topRisks.push({ title: 'Sensitive Data Exposure', description: 'Handling high-risk data requires advanced security measures.' });
  if (tpsScore < 70) topRisks.push({ title: 'Third-Party Risk', description: 'External sharing increases the surface area for breaches.' });
  if (aiScore < 60) topRisks.push({ title: 'AI Model Training', description: 'Using user data for AI training presents severe compliance risks.' });
  if (rcScore < 60) topRisks.push({ title: 'Regulatory Scrutiny', description: 'Your industry/data combination triggers strict legal requirements.' });
  
  if (topRisks.length === 0) {
    topRisks.push({ title: 'General Data Sprawl', description: 'Ensure data does not proliferate across systems unnecessarily.' });
  }

  const recommendedActions = [
    'Implement a comprehensive Data Processing Agreement (DPA) for all vendors.',
    'Encrypt all sensitive data both at rest and in transit using industry standards.',
    'Add an explicit consent mechanism for AI model training if applicable.',
    'Establish automated data deletion schedules based on data type.'
  ];

  return {
    id: 'res_' + Math.random().toString(36).substr(2, 9),
    inputId: input.id,
    input,
    overallScore,
    overallLevel,
    categories,
    topRisks: topRisks.slice(0, 3), // Max 3
    recommendedActions,
    createdAt: new Date().toISOString()
  };
}
