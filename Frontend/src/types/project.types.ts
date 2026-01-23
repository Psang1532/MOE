/**
 * Project Types (CBC Strands)
 */
export type ProjectType = 
  | 'action_research'      // Strand 3.0
  | 'social_enterprise';   // Strand 4.0

/**
 * Project Status
 * Tracks the lifecycle of a project
 */
export type ProjectStatus = 
  | 'draft'                // Student is still working on it
  | 'submitted'            // Submitted, waiting for teacher review
  | 'under_review'         // Teacher is currently evaluating
  | 'revision_requested'   // Teacher asked for changes
  | 'evaluated'            // Evaluation complete
  | 'moderated'            // Moderator (KNEC) has reviewed
  | 'published';           // Visible in public gallery

/**
 * Project Phase
 * CBC has 3 phases for all projects
 */
export type ProjectPhase = 1 | 2 | 3;

/**
 * Project Categories (Subject Areas)
 * Based on CBC focus areas
 */
export type ProjectCategory = 
  | 'health'               // Health & wellness
  | 'education'            // Education & literacy
  | 'environment'          // Environmental conservation
  | 'water'                // Water & sanitation
  | 'agriculture'          // Agriculture & food security
  | 'technology'           // ICT & innovation
  | 'economic'             // Economic development
  | 'social'               // Social issues
  | 'infrastructure'       // Infrastructure development
  | 'governance';          // Governance & civic participation

/**
 * Base Project Interface
 * Common fields for ALL projects (both Action Research & Social Enterprise)
 */
export interface BaseProject {
  id: string;                          // Unique project ID (UUID)
  studentId: string;                   // Who created it
  studentName: string;                 // For display
  schoolId: string;                    // Which school
  schoolName: string;                  // For display
  county: string;                      // Location
  
  type: ProjectType;                   // action_research or social_enterprise
  title: string;                       // Project title (max 150 chars)
  category: ProjectCategory;           // Subject area
  grade: 10 | 11 | 12;                // Which grade
  
  phase: ProjectPhase;                 // Current phase (1, 2, or 3)
  status: ProjectStatus;               // Current status
  
  abstract: string;                    // Project summary (200-300 words)
  
  createdAt: Date;                     // When project was created
  updatedAt: Date;                     // Last modification
  submittedAt?: Date;                  // When submitted for evaluation
  evaluatedAt?: Date;                  // When evaluation completed
  
  fileUrls: string[];                  // Uploaded files (PDFs, images, etc)
  
  overallScore?: number;               // Average score (1.0 to 4.0)
  performanceLevel?: PerformanceLevel; // Overall performance level
}

/**
 * Performance Levels (MOE Rubric)
 */
export type PerformanceLevel = 
  | 'exceeds'              // Exceeds Expectations (4.0)
  | 'meets'                // Meets Expectations (3.0)
  | 'approaches'           // Approaches Expectations (2.0)
  | 'below';               // Below Expectations (1.0)

/**
 * Action Research Project Interface
 * Extends BaseProject with Action Research specific fields
 */
export interface ActionResearchProject extends BaseProject {
  type: 'action_research';
  
  // Phase 1: Problem Identification
  phase1Data?: {
    problemStatement: string;              // What problem are you addressing?
    contextOfProblem: string;              // Background/setting
    researchQuestions: {
      overall: string;                     // Main research question
      subQuestions: string[];              // 3 sub-questions
    };
    valuesAndEthics: string;               // CBC values considerations
    stakeholders: string[];                // Who is involved/affected
    literatureReview: string;              // Existing research/theories
    resolutionInOtherContexts: string;     // How others solved similar problems
    plannedActions: string;                // What you plan to do
    proposedDuration: string;              // Timeline (e.g., "8 weeks")
    documentationMethod: string;           // How you'll document (video, photos, etc)
  };
  
  // Phase 2: Implementation
  phase2Data?: {
    actions: Array<{
      actionNumber: number;                // Action 1, 2, 3, etc
      actionsTaken: string;                // What did you do?
      dateRange: {
        start: Date;
        end: Date;
      };
      immediateOutcomes: string;           // Results of this action
      evidenceUrls: string[];              // Photos, videos, documents
      valueReflection: string;             // CBC values demonstrated
    }>;
    reflectiveDiary: Array<{
      date: Date;
      aspect: string;                      // What happened
      reflection: string;                  // What did you learn?
      nextSteps: string;                   // What follows?
    }>;
  };
  
  // Phase 3: Review & Reflection
  phase3Data?: {
    subQuestionAnalysis: Array<{
      questionNumber: number;
      reflectionOnOutcome: string;         // What were the outcomes?
      qualitativeAnalysis: string;         // Qualitative data analysis
      quantitativeAnalysis?: string;       // Quantitative data (if applicable)
      comparisonWithLiterature: string;    // How do results compare to research?
    }>;
    overallConclusion: {
      situationChange: string;             // Before vs after
      whatWouldYouDoDifferently: string;   // Lessons learned
      valuesAndGrade12Experience: string;  // CBC values alignment
      personalStakeholderImpact: string;   // Impact on you and community
    };
    portfolioOfEvidence: string[];         // All evidence files
    references: string;                    // Bibliography (APA format)
  };
}

/**
 * Social Enterprise Project Interface
 * Extends BaseProject with Social Enterprise specific fields
 */
export interface SocialEnterpriseProject extends BaseProject {
  type: 'social_enterprise';
  
  // Phase 1: Business Idea & Planning
  phase1Data?: {
    businessIdea: string;                  // What is your business?
    problemSolved: string;                 // What problem does it solve?
    targetMarket: string;                  // Who are your customers?
    competitiveAdvantage: string;          // What makes you different?
    
    businessModel: {
      revenueStreams: string[];            // How will you make money?
      costStructure: string[];             // What are your expenses?
      keyResources: string[];              // What do you need?
      keyActivities: string[];             // What will you do?
      keyPartners: string[];               // Who will help you?
    };
    
    budgetTable: {
      items: Array<{
        itemName: string;                  // What item?
        quantity: number;                  // How many?
        unitCost: number;                  // Cost per unit (KES)
        totalCost: number;                 // quantity × unitCost
        source: 'school' | 'parents' | 'community' | 'donation' | 'sales';
      }>;
      totalBudget: number;                 // Sum of all totalCosts
    };
    
    resourceMobilizationPlan: string;      // How will you get resources?
    sustainabilityPlan: string;            // How will it continue after Grade 12?
    communityImpact: string;               // How does it help the community?
  };
  
  // Phase 2: Execution
  phase2Data?: {
    executionSteps: Array<{
      stepNumber: number;
      description: string;                 // What did you do?
      dateCompleted: Date;
      challenges: string;                  // Problems faced
      solutions: string;                   // How you solved them
      evidenceUrls: string[];              // Photos, receipts, etc
    }>;
    
    financialTracking: {
      actualExpenses: Array<{
        itemName: string;
        amount: number;                    // Actual cost (KES)
        date: Date;
        receiptUrl?: string;
      }>;
      revenue: Array<{
        source: string;                    // Sale of product/service
        amount: number;                    // Amount earned (KES)
        date: Date;
      }>;
      totalExpenses: number;
      totalRevenue: number;
      profitLoss: number;                  // revenue - expenses
    };
    
    customerFeedback: Array<{
      date: Date;
      customerName?: string;
      feedback: string;
      rating?: number;                     // 1-5 stars
    }>;
  };
  
  // Phase 3: Evaluation
  phase3Data?: {
    businessPerformance: {
      unitsSold?: number;                  // How many products/services sold
      customersServed: number;             // How many customers
      revenueGenerated: number;            // Total income (KES)
      profitMargin?: number;               // Percentage
    };
    
    socialImpact: {
      peopleImpacted: number;              // How many benefited
      problemSolvedExtent: string;         // How well did you solve the problem?
      communityFeedback: string;           // What does community say?
      environmentalImpact?: string;        // Any environmental effects?
    };
    
    lessonsLearned: {
      whatWorkedWell: string;
      whatDidntWork: string;
      skillsAcquired: string[];            // Marketing, accounting, etc
      personalGrowth: string;
    };
    
    futureScalability: {
      canThisContinue: boolean;
      howToScale: string;                  // Growth plan
      incubatorInterest?: boolean;         // Grade 12 only
    };
    
    portfolioOfEvidence: string[];         // All evidence files
  };
}

/**
 * Union type for any project
 * Use this when a component can handle both types
 */
export type Project = ActionResearchProject | SocialEnterpriseProject;

/**
 * Project Submission Request
 * What Frontend sends to Backend when student submits
 */
export interface ProjectSubmissionRequest {
  title: string;
  type: ProjectType;
  category: ProjectCategory;
  grade: 10 | 11 | 12;
  phase: ProjectPhase;
  abstract: string;
  phase1Data?: ActionResearchProject['phase1Data'] | SocialEnterpriseProject['phase1Data'];
  phase2Data?: ActionResearchProject['phase2Data'] | SocialEnterpriseProject['phase2Data'];
  phase3Data?: ActionResearchProject['phase3Data'] | SocialEnterpriseProject['phase3Data'];
  files?: File[];  // Uploaded files
}

/**
 * Project Response (from Backend)
 * What Backend returns when fetching projects
 */
export interface ProjectResponse {
  project: Project;
  evaluations?: Array<{
    evaluatorName: string;
    role: 'teacher' | 'moderator';
    evaluatedAt: Date;
    overallScore: number;
  }>;
}

/**
 * Project List Item (for dashboard/gallery)
 * Simplified project data for lists
 */
export interface ProjectListItem {
  id: string;
  title: string;
  studentName: string;
  schoolName: string;
  type: ProjectType;
  category: ProjectCategory;
  grade: number;
  status: ProjectStatus;
  phase: ProjectPhase;
  submittedAt?: Date;
  overallScore?: number;
  performanceLevel?: PerformanceLevel;
  thumbnailUrl?: string;
}