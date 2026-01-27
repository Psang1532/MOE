// src/types/evaluation.types.ts

import { PerformanceLevel, Project, ProjectType } from './project.types';
import { Student, Teacher } from './user.types';

/**
 * CBC Rubric Score
 * Maps to MOE performance levels
 */
export type RubricScore = 
  | 4  // Exceeds Expectations
  | 3  // Meets Expectations
  | 2  // Approaches Expectations
  | 1; // Below Expectations

/**
 * Rubric Score with Label
 * Used in UI to show both number and text
 */
export interface RubricScoreOption {
  value: RubricScore;
  level: PerformanceLevel;
  label: string;
  description: string;
  color: string;  // UI color code
}

/**
 * The 4 scoring options (constant data for UI)
 */
export const RUBRIC_SCORE_OPTIONS: RubricScoreOption[] = [
  {
    value: 4,
    level: 'exceeds',
    label: 'Exceeds Expectations',
    description: 'Demonstrates exceptional understanding and application',
    color: '#10B981'  // Green
  },
  {
    value: 3,
    level: 'meets',
    label: 'Meets Expectations',
    description: 'Demonstrates adequate understanding and application',
    color: '#3B82F6'  // Blue
  },
  {
    value: 2,
    level: 'approaches',
    label: 'Approaches Expectations',
    description: 'Demonstrates partial understanding and application',
    color: '#F59E0B'  // Amber/Orange
  },
  {
    value: 1,
    level: 'below',
    label: 'Below Expectations',
    description: 'Does not demonstrate adequate understanding',
    color: '#EF4444'  // Red
  }
];

/**
 * CBC Strands (Assessment Areas)
 */
export type ActionResearchStrand = 
  | '3.1'  // Problem Identification
  | '3.2'  // Data Collection
  | '3.3'  // Implementation
  | '3.4'; // Reflection

export type SocialEnterpriseStrand = 
  | '4.1'  // Business Idea & Planning
  | '4.2'  // Resource Mobilization
  | '4.3'  // Execution
  | '4.4'; // Impact & Sustainability

/**
 * Union of all possible strands
 */
export type Strand = ActionResearchStrand | SocialEnterpriseStrand;

/**
 * Strand Details (for UI display)
 */
export interface StrandInfo {
  code: Strand;
  name: string;
  description: string;
  indicators: IndicatorInfo[];
}

/**
 * Individual Indicator within a Strand
 */
export interface IndicatorInfo {
  code: string;          // e.g., "3.1.1", "3.1.2"
  description: string;   // What this indicator measures
  maxScore: RubricScore; // Always 4 (but type-safe)
}

/**
 * Action Research Strands (complete rubric structure)
 */
export const ACTION_RESEARCH_STRANDS: StrandInfo[] = [
  {
    code: '3.1',
    name: 'Problem Identification',
    description: 'Ability to identify and articulate a research problem',
    indicators: [
      {
        code: '3.1.1',
        description: 'Uses data collection tools to record characteristics of the problem',
        maxScore: 4
      },
      {
        code: '3.1.2',
        description: 'Formulates clear research questions based on the problem',
        maxScore: 4
      },
      {
        code: '3.1.3',
        description: 'Conducts relevant literature review',
        maxScore: 4
      }
    ]
  },
  {
    code: '3.2',
    name: 'Data Collection & Analysis',
    description: 'Ability to collect and analyze data systematically',
    indicators: [
      {
        code: '3.2.1',
        description: 'Collects data using appropriate methods',
        maxScore: 4
      },
      {
        code: '3.2.2',
        description: 'Analyzes data to draw meaningful conclusions',
        maxScore: 4
      }
    ]
  },
  {
    code: '3.3',
    name: 'Implementation',
    description: 'Ability to implement action research cycle',
    indicators: [
      {
        code: '3.3.1',
        description: 'Plans and implements appropriate interventions',
        maxScore: 4
      },
      {
        code: '3.3.2',
        description: 'Documents implementation process systematically',
        maxScore: 4
      },
      {
        code: '3.3.3',
        description: 'Demonstrates flexibility and adaptation during implementation',
        maxScore: 4
      },
      {
        code: '3.3.4',
        description: 'Gathers evidence of outcomes',
        maxScore: 4
      }
    ]
  },
  {
    code: '3.4',
    name: 'Reflection & Communication',
    description: 'Ability to reflect on process and communicate findings',
    indicators: [
      {
        code: '3.4.1',
        description: 'Reflects critically on the action research process',
        maxScore: 4
      },
      {
        code: '3.4.2',
        description: 'Communicates findings clearly and effectively',
        maxScore: 4
      },
      {
        code: '3.4.3',
        description: 'Demonstrates understanding of CBC values in reflection',
        maxScore: 4
      }
    ]
  }
];

/**
 * Individual Indicator Evaluation
 * A teacher's score for ONE specific indicator
 */
export interface IndicatorEvaluation {
  indicatorCode: string;        // "3.1.1", "3.2.1", etc
  score: RubricScore;           // 1, 2, 3, or 4
  performanceLevel: PerformanceLevel;  // exceeds, meets, approaches, below
  evidenceNotes: string;        // REQUIRED: Teacher must explain their scoring
  timestamp: Date;              // When this indicator was scored
}

/**
 * Complete Strand Evaluation
 * All indicators within one strand
 */
export interface StrandEvaluation {
  strandCode: Strand;           // "3.1", "3.2", etc
  indicatorEvaluations: IndicatorEvaluation[];  // Array of individual scores
  strandAverageScore: number;   // Average of all indicators in this strand
  strandPerformanceLevel: PerformanceLevel;
  overallStrandFeedback?: string;  // Optional summary comment for the strand
}

/**
 * Teacher Feedback Structure
 * Organized feedback for different aspects
 */
export interface TeacherFeedback {
  strengths: string;            // What the student did well
  areasForImprovement: string;  // What needs work
  detailedComments: string;     // Overall detailed feedback
  recommendedActions?: string;  // Suggestions for student
  audioFeedbackUrl?: string;    // Optional: Audio recording of feedback
}

/**
 * AI Preliminary Analysis
 * Generated before teacher evaluation
 */
export interface AIAnalysis {
  confidence: number;           // 0.0 to 1.0 (e.g., 0.78 = 78% confident)
  strengths: string[];          // Array of identified strengths
  concerns: string[];           // Array of potential issues
  suggestedScores: {
    [strandCode: string]: {
      score: RubricScore;
      reasoning: string;
    };
  };
  dataQualityIssues?: string[]; // Missing files, incomplete sections, etc
  plagiarismCheck?: {
    flagged: boolean;
    similarity: number;         // Percentage
    sources?: string[];
  };
  generatedAt: Date;
}

/**
 * Complete Evaluation
 * The full evaluation of a project by a teacher
 */
export interface Evaluation {
  id: string;                   // Unique evaluation ID
  projectId: string;            // Which project
  project?: Project;            // Full project object (optional, for display)
  
  evaluatorId: string;          // Teacher's ID
  evaluator?: Teacher;          // Full teacher object (optional)
  evaluatorRole: 'teacher' | 'moderator';  // Who did the evaluation
  
  strandEvaluations: StrandEvaluation[];  // All strands with scores
  
  teacherFeedback: TeacherFeedback;
  
  aiAnalysis?: AIAnalysis;      // Optional: Pre-evaluation AI insights
  
  overallScore: number;         // Average of all strands (1.0 to 4.0)
  overallPerformanceLevel: PerformanceLevel;
  
  status: EvaluationStatus;
  
  createdAt: Date;              // When evaluation started
  submittedAt?: Date;           // When teacher submitted evaluation
  moderatedAt?: Date;           // When moderator reviewed (if applicable)
  
  revisionRequested?: {
    reason: string;
    requestedAt: Date;
    requestedBy: string;
  };
}

/**
 * Evaluation Status
 * Tracks evaluation workflow
 */
export type EvaluationStatus = 
  | 'in_progress'       // Teacher is currently evaluating
  | 'submitted'         // Teacher completed evaluation
  | 'under_moderation'  // KNEC moderator is reviewing
  | 'moderation_complete'
  | 'revision_requested'; // Teacher must revise evaluation

/**
 * Evaluation Summary (for dashboards)
 * Condensed evaluation data for lists/cards
 */
export interface EvaluationSummary {
  evaluationId: string;
  projectId: string;
  projectTitle: string;
  studentName: string;
  evaluatorName: string;
  overallScore: number;
  overallPerformanceLevel: PerformanceLevel;
  submittedAt?: Date;
  status: EvaluationStatus;
}

/**
 * Evaluation Queue Item
 * For teacher dashboard "pending evaluations" list
 */
export interface EvaluationQueueItem {
  projectId: string;
  projectTitle: string;
  projectType: ProjectType;
  studentId: string;
  studentName: string;
  studentGrade: number;
  submittedAt: Date;
  deadline?: Date;              // Optional: Evaluation deadline
  priority: 'urgent' | 'normal' | 'low';
  fileCount: number;
  hasAIAnalysis: boolean;
}

/**
 * Class Performance Analytics
 * Aggregated data for a teacher's classes
 */
export interface ClassPerformanceAnalytics {
  teacherId: string;
  grade: number;
  totalStudents: number;
  totalProjects: number;
  projectsEvaluated: number;
  projectsPending: number;
  
  averageScore: number;         // Class average
  performanceLevelDistribution: {
    exceeds: number;            // Count of students at each level
    meets: number;
    approaches: number;
    below: number;
  };
  
  strandAverages: {
    [strandCode: string]: number;
  };
  
  topPerformers: Array<{
    studentId: string;
    studentName: string;
    projectTitle: string;
    score: number;
  }>;
  
  needsSupport: Array<{
    studentId: string;
    studentName: string;
    projectTitle: string;
    score: number;
    weakStrands: string[];
  }>;
}

/**
 * National Analytics
 * Aggregated data for MOE dashboard
 */
export interface NationalAnalytics {
  academicYear: string;         // "2024", "2025", etc
  totalProjects: number;
  totalStudents: number;
  totalSchools: number;
  
  projectTypeDistribution: {
    action_research: number;
    social_enterprise: number;
  };
  
  categoryDistribution: {
    [category: string]: number;
  };
  
  nationalAverageScore: number;
  
  performanceLevelDistribution: {
    exceeds: number;
    meets: number;
    approaches: number;
    below: number;
  };
  
  countyRankings: Array<{
    county: string;
    averageScore: number;
    totalProjects: number;
    rank: number;
  }>;
  
  topPerformingSchools: Array<{
    schoolId: string;
    schoolName: string;
    county: string;
    averageScore: number;
    totalProjects: number;
  }>;
  
  trendsOverTime: Array<{
    month: string;
    submissions: number;
    averageScore: number;
  }>;
}

/**
 * Evaluation Form Data
 * What teacher sees/fills in the evaluation interface
 */
export interface EvaluationFormData {
  currentStrandIndex: number;   // Which strand (0-3)
  currentIndicatorIndex: number; // Which indicator within strand
  strandEvaluations: StrandEvaluation[];
  teacherFeedback: Partial<TeacherFeedback>;  // Partial = not all fields required yet
  isDraft: boolean;             // True if saving as draft
}