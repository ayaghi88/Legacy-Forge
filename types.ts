
export interface UserProfile {
  name: string;
  interests: string[];
  talents: string[];
  strengths: string[];
  weaknesses: string[];
  currentSituation: string;
  goals: string;
  backgroundConsiderations: string;
}

export interface Milestone {
  month: number;
  title: string;
  revenueTarget: number;
  keyActivities: string[];
}

export interface DailyTask {
  id: string;
  task: string;
  category: 'Marketing' | 'Operations' | 'Sales' | 'Product';
}

export interface Roadmap {
  businessName: string;
  concept: string;
  whyThisWorks: string;
  legalStrategy: string;
  milestones: Milestone[];
  dailyActionPlan: DailyTask[];
  riskAssessment: string;
  felonFriendlyAdvice: string;
}

export type AppState = 'ONBOARDING' | 'GENERATING' | 'DASHBOARD';
