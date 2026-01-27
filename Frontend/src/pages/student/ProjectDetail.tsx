import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, {
  ProjectTypeBadge,
  StatusBadge,
  PerformanceLevelBadge,
  GradeBadge,
} from '../../components/common/Badge';
import { Student } from '../../types/user.types';
import { ActionResearchProject } from '../../types/project.types';

/**
 * Mock Student Data
 */
const mockStudent: Student = {
  id: 'student-001',
  email: 'mary.wanjiku@student.ke',
  role: 'student',
  name: 'Mary Wanjiku Kamau',
  admissionNumber: 'MOE/S/12345',
  grade: 11,
  schoolId: 'school-abc',
  schoolName: 'ABC Secondary School',
  county: 'Nairobi',
  createdAt: new Date('2024-01-10'),
  updatedAt: new Date('2026-01-16'),
};

/**
 * Mock Complete Project Data
 * Shows Action Research project with all 3 phases completed
 */
const mockProject: ActionResearchProject = {
  id: 'proj-001',
  studentId: 'student-001',
  studentName: 'Mary Wanjiku Kamau',
  schoolId: 'school-abc',
  schoolName: 'ABC Secondary School',
  county: 'Nairobi',
  
  type: 'action_research',
  title: 'Community Water Sanitation Initiative',
  category: 'water',
  grade: 11,
  
  phase: 3,
  status: 'under_review',
  
  abstract: 'This Action Research project addresses the critical issue of inadequate water sanitation facilities in our local community. Through systematic investigation and community engagement, we implemented sustainable solutions to improve access to clean water and proper sanitation.',
  
  createdAt: new Date('2025-09-01'),
  updatedAt: new Date('2026-01-15'),
  submittedAt: new Date('2026-01-15'),
  
  fileUrls: [
    '/uploads/evidence-photos.pdf',
    '/uploads/community-survey-data.xlsx',
    '/uploads/implementation-photos.zip',
  ],
  
  overallScore: 3.4,
  performanceLevel: 'meets',
  
  // Phase 1: Problem Identification
  phase1Data: {
    problemStatement: 'Our community of Kawangware faces severe water scarcity and poor sanitation facilities. Many households lack access to clean water, leading to waterborne diseases. Existing water points are overcrowded and poorly maintained, forcing residents to travel long distances or use contaminated sources.',
    
    contextOfProblem: 'Kawangware is a densely populated informal settlement with over 50,000 residents. The area has only 3 public water points serving the entire community. The water supply is irregular, available only 2-3 hours per day. Most residents store water in unhygienic containers, increasing disease risk.',
    
    researchQuestions: {
      overall: 'How can we improve water access and sanitation practices in Kawangware community to reduce waterborne diseases?',
      subQuestions: [
        'What are the current water access patterns and challenges faced by community members?',
        'What sanitation practices are currently employed and what are their health impacts?',
        'Which interventions would be most effective and sustainable for improving water and sanitation?',
      ],
    },
    
    valuesAndEthics: 'This project embodies Ubuntu (community care), responsibility (for environmental health), and integrity (ensuring accurate data collection). We respect community dignity and ensure confidential handling of health information.',
    
    stakeholders: [
      'Community residents (500+ households)',
      'Nairobi City Water and Sewerage Company',
      'Local Chief and community leaders',
      'Kawangware Health Center staff',
      'Local water vendors',
    ],
    
    literatureReview: 'Research by UNICEF (2023) shows that 2.2 billion people globally lack safely managed drinking water. WHO guidelines emphasize community participation in water management. Studies from similar Kenyan settlements demonstrate that community-led initiatives achieve 70% better sustainability than top-down approaches.',
    
    resolutionInOtherContexts: 'Similar projects in Kibera and Mathare settlements successfully implemented community water committees, rainwater harvesting systems, and hygiene education programs. The Mukuru Water Project reduced waterborne diseases by 45% through similar interventions.',
    
    plannedActions: 'We will: (1) Conduct household surveys on water access, (2) Organize community meetings to discuss solutions, (3) Implement pilot water storage and treatment systems, (4) Train community health volunteers, (5) Establish a water management committee.',
    
    proposedDuration: '6 months (September 2025 - February 2026)',
    
    documentationMethod: 'Digital photos, video interviews, survey data (Google Forms), water quality test results, attendance registers, and reflective diary entries.',
  },
  
  // Phase 2: Implementation
  phase2Data: {
    actions: [
      {
        actionNumber: 1,
        actionsTaken: 'Conducted comprehensive household survey covering 250 households. Used structured questionnaires to assess water access patterns, storage methods, and sanitation practices.',
        dateRange: {
          start: new Date('2025-09-15'),
          end: new Date('2025-10-05'),
        },
        immediateOutcomes: 'Collected quantitative data showing 78% of households travel >500m for water, 65% store water in open containers, and 82% lack handwashing facilities. Data informed intervention design.',
        evidenceUrls: ['/uploads/survey-results.pdf', '/uploads/data-analysis.xlsx'],
        valueReflection: 'Demonstrated respect and integrity by ensuring informed consent and data confidentiality.',
      },
      {
        actionNumber: 2,
        actionsTaken: 'Organized 3 community meetings with 120+ participants. Presented survey findings and facilitated discussions on solutions. Community selected water treatment and storage as priority interventions.',
        dateRange: {
          start: new Date('2025-10-10'),
          end: new Date('2025-10-25'),
        },
        immediateOutcomes: 'Strong community buy-in achieved. 45 households volunteered for pilot program. Community water committee formed with 12 members (7 women, 5 men).',
        evidenceUrls: ['/uploads/meeting-photos.zip', '/uploads/attendance-registers.pdf'],
        valueReflection: 'Practiced patriotism by empowering community members to take ownership of local solutions.',
      },
      {
        actionNumber: 3,
        actionsTaken: 'Implemented pilot program with 45 households: Distributed covered water storage containers (20L jerrycans), installed simple water filters (ceramic pot filters), conducted hygiene training sessions.',
        dateRange: {
          start: new Date('2025-11-01'),
          end: new Date('2025-12-15'),
        },
        immediateOutcomes: '100% of pilot households adopted covered storage. Water quality tests showed 85% reduction in bacterial contamination. Handwashing stations established in 40 households.',
        evidenceUrls: ['/uploads/implementation-photos.zip', '/uploads/water-test-results.pdf'],
        valueReflection: 'Showed responsibility by following through on commitments and ensuring quality implementation.',
      },
      {
        actionNumber: 4,
        actionsTaken: 'Trained 15 Community Health Volunteers (CHVs) on water treatment methods, proper storage, and hygiene promotion. CHVs conducted door-to-door education reaching 180+ households.',
        dateRange: {
          start: new Date('2025-12-01'),
          end: new Date('2026-01-10'),
        },
        immediateOutcomes: 'CHVs reached 180 households with hygiene messages. Knowledge surveys showed 75% increase in awareness of safe water practices. 12 additional households requested to join program.',
        evidenceUrls: ['/uploads/training-materials.pdf', '/uploads/chv-reports.pdf'],
        valueReflection: 'Demonstrated social justice by ensuring knowledge sharing benefited the entire community.',
      },
    ],
    
    reflectiveDiary: [
      {
        date: new Date('2025-09-20'),
        aspect: 'First community survey day',
        reflection: 'Initially nervous about approaching households. Many residents were welcoming and eager to share their experiences. Realized the depth of the water crisis - some wake up at 4am to queue for water.',
        nextSteps: 'Need to ensure survey captures time and economic costs of current water access. Will add questions about income spent on water.',
      },
      {
        date: new Date('2025-10-15'),
        aspect: 'First community meeting',
        reflection: 'Powerful moment when community members shared stories. One mother explained how her child got typhoid from contaminated water. Community knowledge is incredible - they already have many solutions in mind.',
        nextSteps: 'Must ensure we are facilitators, not imposers of solutions. Community ownership is key to sustainability.',
      },
      {
        date: new Date('2025-11-30'),
        aspect: 'Seeing first results',
        reflection: 'Visited Mrs. Njeri\'s household - she proudly showed her covered water storage and explained how she now treats water. Her children have had no waterborne illness in 3 weeks. This impact is real and measurable.',
        nextSteps: 'Document these success stories to share with broader community and motivate expansion.',
      },
      {
        date: new Date('2026-01-05'),
        aspect: 'Project sustainability concerns',
        reflection: 'Worried about what happens after the project ends. Need to ensure Community Water Committee is fully empowered and has resources to continue. Discussing partnership with City Water for long-term support.',
        nextSteps: 'Develop sustainability plan with committee. Explore microfinance options for water filters.',
      },
    ],
  },
  
  // Phase 3: Review & Reflection
  phase3Data: {
    subQuestionAnalysis: [
      {
        questionNumber: 1,
        reflectionOnOutcome: 'Successfully documented water access patterns through surveys and observation. Found that women and girls spend average 2.5 hours daily collecting water, impacting school attendance and economic activities.',
        qualitativeAnalysis: 'Interview data revealed psychological stress of water scarcity, social tensions at water points, and coping mechanisms like rationing. Community expressed frustration with government neglect but also resilience and self-help spirit.',
        quantitativeAnalysis: 'Survey of 250 households: 78% travel >500m for water, 92% experience regular shortages, 65% use uncovered storage, 45% report waterborne illness in past 6 months. Pre/post intervention data shows 85% improvement in water quality tests.',
        comparisonWithLiterature: 'Findings align with UNICEF data on urban informal settlements. Our implementation success rate (85% adoption) exceeds typical rates (60%) reported in literature, likely due to strong community participation.',
      },
      {
        questionNumber: 2,
        reflectionOnOutcome: 'Documented widespread unsafe practices: open storage containers, lack of water treatment, absence of handwashing facilities. Post-intervention surveys show significant behavioral change in pilot households.',
        qualitativeAnalysis: 'Participants explained unsafe practices stemmed from lack of knowledge, poverty (cannot afford storage containers), and cultural habits. Education combined with practical tools proved effective.',
        quantitativeAnalysis: 'Baseline: 65% open storage, 12% treat water, 18% have handwashing stations. Post-intervention in pilot group: 100% covered storage, 85% treat water, 89% have handwashing stations. Health center reports 40% reduction in waterborne disease cases from pilot area.',
        comparisonWithLiterature: 'Results consistent with WHO research showing that combined hardware (filters, containers) and software (education) interventions achieve better outcomes than either alone.',
      },
      {
        questionNumber: 3,
        reflectionOnOutcome: 'Community-selected interventions (covered storage, water filters, hygiene training) proved highly effective and acceptable. Strong evidence for scaling up with sustainable financing model.',
        qualitativeAnalysis: 'Community feedback overwhelmingly positive. Participants appreciated practical solutions, respected traditional knowledge, and built local capacity. Water committee provides ongoing support.',
        quantitativeAnalysis: 'Cost-effectiveness: KES 2,500 per household for complete kit (jerrycan, filter, soap). Health savings estimated at KES 5,000 per household annually (reduced medical costs). ROI positive within 6 months.',
        comparisonWithLiterature: 'Our cost per household lower than similar projects due to bulk procurement and community contribution. Sustainability indicators (committee function, continued use) exceed benchmarks.',
      },
    ],
    
    overallConclusion: {
      situationChange: 'Before: Community faced severe water scarcity, unsafe storage, high disease rates, and no organized response. After: 45 pilot households have safe water storage, treatment capacity, improved hygiene. Community Water Committee established. Knowledge and confidence increased. Model ready for scaling.',
      
      whatWouldYouDoDifferently: 'Would start with community mapping exercise earlier. Should have involved local schools more (student peer education). Need better baseline health data. Would budget for longer-term follow-up. Should have documented traditional water management knowledge better.',
      
      valuesAndGrade12Experience: 'This project deepened my understanding of Ubuntu - true community problem-solving requires listening, respect, and shared ownership. Learned that technical solutions without social organization fail. Gained confidence in research methods, project management, and community mobilization. Realized how classroom learning (biology, chemistry, mathematics) applies to real problems. Developed leadership and communication skills. Understanding of social justice - water is a human right but unequally distributed.',
      
      personalStakeholderImpact: 'Personal: Transformed my career aspirations - now want to study public health and work in community development. Gained practical skills in data collection, analysis, presentation. Built relationships across socioeconomic boundaries. Stakeholder impact: 45 households directly benefited (200+ individuals). 180+ households received education. Community Committee empowered to continue work. Local health center partnering for expansion. Area Chief recognizing project in community meetings.',
    },
    
    portfolioOfEvidence: [
      '/uploads/survey-questionnaires.pdf',
      '/uploads/survey-data-excel.xlsx',
      '/uploads/community-meeting-photos.zip',
      '/uploads/implementation-photos.zip',
      '/uploads/water-quality-tests.pdf',
      '/uploads/training-materials.pdf',
      '/uploads/reflective-diary.pdf',
      '/uploads/health-center-letter.pdf',
      '/uploads/final-presentation.pptx',
    ],
    
    references: 'UNICEF (2023). Progress on Household Drinking Water, Sanitation and Hygiene 2000-2022. WHO (2022). Guidelines for Drinking Water Quality. Ndeti, M. & Mwaura, P. (2021). Community-Led Water Management in Kenyan Informal Settlements. Journal of African Development, 15(2), 45-67. Kenya Ministry of Health (2023). National Water and Sanitation Policy Framework.',
  },
};

/**
 * Mock Teacher Evaluation Data
 */
const mockEvaluation = {
  evaluatorName: 'Mr. John Kamau',
  evaluatorRole: 'Community Service Learning Teacher',
  evaluatedAt: new Date('2026-01-16'),
  overallScore: 3.4,
  overallPerformanceLevel: 'meets' as const,
  
  strandScores: [
    {
      strandCode: '3.1',
      strandName: 'Problem Identification',
      score: 4.0,
      level: 'exceeds' as const,
      feedback: 'Excellent problem identification with clear data and community engagement. Research questions well-formulated.',
    },
    {
      strandCode: '3.2',
      strandName: 'Data Collection & Analysis',
      score: 3.0,
      level: 'meets' as const,
      feedback: 'Good data collection methods and sample size. Analysis could include more statistical rigor.',
    },
    {
      strandCode: '3.3',
      strandName: 'Implementation',
      score: 3.5,
      level: 'meets' as const,
      feedback: 'Strong implementation with clear documentation. Excellent community involvement and practical outcomes.',
    },
    {
      strandCode: '3.4',
      strandName: 'Reflection & Communication',
      score: 3.0,
      level: 'meets' as const,
      feedback: 'Good reflection showing personal growth and learning. Communication clear and well-structured.',
    },
  ],
  
  overallFeedback: {
    strengths: 'Outstanding community engagement and practical problem-solving approach. Clear documentation of the action research cycle. Strong evidence of impact through both quantitative data and qualitative stories. Excellent demonstration of CBC values, particularly Ubuntu and social justice.',
    
    areasForImprovement: 'Consider incorporating more rigorous statistical analysis in future projects. While the qualitative data is rich, adding correlation analysis or significance testing would strengthen conclusions. The sustainability plan could be more detailed with specific resource mobilization strategies.',
    
    detailedComments: 'This is exemplary Action Research that demonstrates mature understanding of community development principles. Your systematic approach to problem identification, stakeholder engagement, and evidence-based intervention is commendable. The reflective diary shows genuine learning and adaptability. Your impact on 45 households with measurable health outcomes is significant. The project sets a strong foundation for scaling. Well done!',
    
    recommendedActions: 'Continue monitoring the Community Water Committee effectiveness over the next 6 months. Consider presenting findings at the County Education Science Congress. Explore partnership with your school\'s Water and Sanitation club to replicate the model.',
  },
};

/**
 * Project Detail Page Component
 */
const ProjectDetail: React.FC = () => {
  
  // Navigation hook
  const navigate = useNavigate();

  // Handler functions
  const handleBack = () => {
    navigate('/student/dashboard');
  };

  const handleEdit = () => {
    alert('Edit functionality - Coming soon!');
  };

  const handleDownload = () => {
    alert('Download project as PDF');
  };

  const handleShare = () => {
    alert('Share project link');
  };

  /**
   * Render file list
   */
  const renderFileList = (files: string[]) => {
    return (
      <div className="flex flex-wrap gap-2">
        {files.map((file, index) => {
          const fileName = file.split('/').pop() || 'file';
          return (
            <Badge key={index} variant="gray" size="small">
              📎 {fileName}
            </Badge>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockStudent} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/student/projects"
          userGrade={mockStudent.grade}
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Breadcrumb */}
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              <button onClick={handleBack} className="text-blue-600 hover:text-blue-700">
                Dashboard
              </button>
              {' '}/{' '}
              <button onClick={handleBack} className="text-blue-600 hover:text-blue-700">
                My Projects
              </button>
              {' '}/{' '}
              <span className="text-gray-900">Project Details</span>
            </p>
          </div>

          {/* Back Button */}
          <Button variant="ghost" size="small" onClick={handleBack} className="mb-6">
            ← Back to Projects
          </Button>

          {/* Project Header Card */}
          <Card variant="elevated" className="mb-8">
            <Card.Body>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Badges */}
                  <div className="flex gap-2 mb-4">
                    <ProjectTypeBadge type={mockProject.type} />
                    <GradeBadge grade={mockProject.grade as 10 | 11 | 12} />
                    <Badge variant="teal">{mockProject.category}</Badge>
                  </div>

                  {/* Title */}
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">
                    {mockProject.title}
                  </h1>

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <span>👤 {mockProject.studentName}</span>
                    <span>🏫 {mockProject.schoolName}</span>
                    <span>📍 {mockProject.county}</span>
                    <span>📅 Submitted: {mockProject.submittedAt?.toLocaleDateString('en-GB')}</span>
                  </div>

                  {/* Status and Score */}
                  <div className="flex items-center gap-3">
                    <StatusBadge status={mockProject.status} />
                    {mockProject.performanceLevel && (
                      <PerformanceLevelBadge level={mockProject.performanceLevel} />
                    )}
                    {mockProject.overallScore && (
                      <div className="px-3 py-1 bg-blue-50 rounded-lg">
                        <span className="text-sm text-gray-600">Overall Score: </span>
                        <span className="text-lg font-bold text-blue-600">
                          {mockProject.overallScore.toFixed(1)}/4.0
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button variant="secondary" size="small" onClick={handleEdit}>
                    ✏️ Edit
                  </Button>
                  <Button variant="primary" size="small" onClick={handleDownload}>
                    📥 Download PDF
                  </Button>
                  <Button variant="ghost" size="small" onClick={handleShare}>
                    🔗 Share
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Abstract */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">Project Abstract</h2>
            </Card.Header>
            <Card.Body>
              <p className="text-gray-700 leading-relaxed">
                {mockProject.abstract}
              </p>
            </Card.Body>
          </Card>

          {/* Phase 1: Problem Identification */}
          <Card className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Phase 1: Problem Identification
                </h2>
                <Badge variant="green">✓ Complete</Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {/* Problem Statement */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Problem Statement</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {mockProject.phase1Data?.problemStatement}
                  </p>
                </div>

                {/* Context */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Context of the Problem</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {mockProject.phase1Data?.contextOfProblem}
                  </p>
                </div>

                {/* Research Questions */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Research Questions</h3>
                  <div className="bg-blue-50 p-4 rounded-lg mb-3">
                    <p className="font-medium text-blue-900 mb-1">Overall Research Question:</p>
                    <p className="text-blue-800">{mockProject.phase1Data?.researchQuestions.overall}</p>
                  </div>
                  <p className="font-medium text-gray-700 mb-2">Sub-questions:</p>
                  <ol className="list-decimal list-inside space-y-1 text-gray-700">
                    {mockProject.phase1Data?.researchQuestions.subQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ol>
                </div>

                {/* Stakeholders */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Stakeholders</h3>
                  <div className="flex flex-wrap gap-2">
                    {mockProject.phase1Data?.stakeholders.map((s, i) => (
                      <Badge key={i} variant="indigo" size="small">{s}</Badge>
                    ))}
                  </div>
                </div>

                {/* Literature Review */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Literature Review</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {mockProject.phase1Data?.literatureReview}
                  </p>
                </div>

                {/* Planned Actions */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Planned Actions</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {mockProject.phase1Data?.plannedActions}
                  </p>
                </div>

                {/* Duration */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Proposed Duration</h3>
                  <Badge variant="gray">{mockProject.phase1Data?.proposedDuration}</Badge>
                </div>

              </div>
            </Card.Body>
          </Card>

          {/* Phase 2: Implementation */}
          <Card className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Phase 2: Implementation
                </h2>
                <Badge variant="green">✓ Complete</Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {/* Actions */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Actions Taken</h3>
                  <div className="space-y-6">
                    {mockProject.phase2Data?.actions.map((action, index) => (
                      <Card key={index} variant="outlined">
                        <Card.Body>
                          <div className="flex items-start gap-4">
                            {/* Action Number Badge */}
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                                {action.actionNumber}
                              </div>
                            </div>

                            {/* Action Content */}
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900 mb-2">
                                Action {action.actionNumber}
                              </h4>
                              
                              <p className="text-sm text-gray-600 mb-2">
                                📅 {action.dateRange.start.toLocaleDateString('en-GB')} - {action.dateRange.end.toLocaleDateString('en-GB')}
                              </p>

                              <div className="space-y-3">
                                <div>
                                  <p className="text-sm font-medium text-gray-700">What was done:</p>
                                  <p className="text-gray-700">{action.actionsTaken}</p>
                                </div>

                                <div>
                                  <p className="text-sm font-medium text-gray-700">Immediate Outcomes:</p>
                                  <p className="text-gray-700">{action.immediateOutcomes}</p>
                                </div>

                                <div>
                                  <p className="text-sm font-medium text-gray-700 mb-1">Evidence:</p>
                                  {renderFileList(action.evidenceUrls)}
                                </div>

                                <div className="bg-purple-50 p-3 rounded-lg">
                                  <p className="text-sm font-medium text-purple-900 mb-1">CBC Values Reflection:</p>
                                  <p className="text-sm text-purple-800">{action.valueReflection}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Reflective Diary */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Reflective Diary (Selected Entries)</h3>
                  <div className="space-y-4">
                    {mockProject.phase2Data?.reflectiveDiary.slice(0, 2).map((entry, index) => (
                      <Card key={index} variant="outlined">
                        <Card.Body>
                          <div className="flex items-start gap-3">
                            <div className="text-2xl">📝</div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-600 mb-1">
                                {entry.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                              </p>
                              <p className="font-medium text-gray-900 mb-2">{entry.aspect}</p>
                              <p className="text-gray-700 mb-2">{entry.reflection}</p>
                              <p className="text-sm text-blue-700">
                                <span className="font-medium">Next Steps:</span> {entry.nextSteps}
                              </p>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                  <Button variant="ghost" size="small" className="mt-3">
                    View All {mockProject.phase2Data?.reflectiveDiary.length} Diary Entries →
                  </Button>
                </div>

              </div>
            </Card.Body>
          </Card>

          {/* Phase 3: Review & Reflection */}
          <Card className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Phase 3: Review & Reflection
                </h2>
                <Badge variant="green">✓ Complete</Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {/* Sub-Question Analysis */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Analysis by Research Question</h3>
                  <div className="space-y-4">
                    {mockProject.phase3Data?.subQuestionAnalysis.map((analysis, index) => (
                      <Card key={index} variant="outlined">
                        <Card.Body>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Sub-Question {analysis.questionNumber}
                          </h4>
                          <div className="space-y-3 text-sm">
                            <div>
                              <p className="font-medium text-gray-700">Reflection on Outcome:</p>
                              <p className="text-gray-700">{analysis.reflectionOnOutcome}</p>
                            </div>
                            <div>
                              <p className="font-medium text-gray-700">Qualitative Analysis:</p>
                              <p className="text-gray-700">{analysis.qualitativeAnalysis}</p>
                            </div>
                            {analysis.quantitativeAnalysis && (
                              <div className="bg-blue-50 p-3 rounded">
                                <p className="font-medium text-blue-900">Quantitative Analysis:</p>
                                <p className="text-blue-800">{analysis.quantitativeAnalysis}</p>
                              </div>
                            )}
                          </div>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Overall Conclusion */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Overall Conclusion</h3>
                  <div className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-medium text-green-900 mb-2">How the Situation Changed:</p>
                      <p className="text-green-800">{mockProject.phase3Data?.overallConclusion.situationChange}</p>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="font-medium text-orange-900 mb-2">What I Would Do Differently:</p>
                      <p className="text-orange-800">{mockProject.phase3Data?.overallConclusion.whatWouldYouDoDifferently}</p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="font-medium text-purple-900 mb-2">CBC Values & Personal Growth:</p>
                      <p className="text-purple-800">{mockProject.phase3Data?.overallConclusion.valuesAndGrade12Experience}</p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-medium text-blue-900 mb-2">Impact (Personal & Stakeholders):</p>
                      <p className="text-blue-800">{mockProject.phase3Data?.overallConclusion.personalStakeholderImpact}</p>
                    </div>
                  </div>
                </div>

                {/* Portfolio of Evidence */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Portfolio of Evidence</h3>
                  {renderFileList(mockProject.phase3Data?.portfolioOfEvidence || [])}
                </div>

                {/* References */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">References</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {mockProject.phase3Data?.references}
                  </p>
                </div>

              </div>
            </Card.Body>
          </Card>

          {/* Teacher Evaluation */}
          <Card variant="elevated" className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Teacher Evaluation
                </h2>
                <Badge variant="green">✓ Evaluated</Badge>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {/* Evaluator Info */}
                <div className="flex items-center gap-4 pb-4 border-b">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">JK</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{mockEvaluation.evaluatorName}</p>
                    <p className="text-sm text-gray-600">{mockEvaluation.evaluatorRole}</p>
                    <p className="text-sm text-gray-500">
                      Evaluated: {mockEvaluation.evaluatedAt.toLocaleDateString('en-GB', { 
                        day: 'numeric', month: 'long', year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                {/* Overall Score */}
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {mockEvaluation.overallScore.toFixed(1)}/4.0
                  </div>
                  <PerformanceLevelBadge level={mockEvaluation.overallPerformanceLevel} />
                  <p className="text-sm text-gray-600 mt-2">Overall Performance</p>
                </div>

                {/* Strand Scores */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Scores by Strand</h3>
                  <div className="space-y-3">
                    {mockEvaluation.strandScores.map((strand, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="text-sm font-semibold text-gray-900">
                              Strand {strand.strandCode}: {strand.strandName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-gray-900">
                              {strand.score.toFixed(1)}/4.0
                            </span>
                            <PerformanceLevelBadge level={strand.level} />
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{strand.feedback}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed Feedback */}
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-green-900 mb-2">✓ Strengths</p>
                    <p className="text-green-800 text-sm">{mockEvaluation.overallFeedback.strengths}</p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-orange-900 mb-2">⚠ Areas for Improvement</p>
                    <p className="text-orange-800 text-sm">{mockEvaluation.overallFeedback.areasForImprovement}</p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-blue-900 mb-2">💬 Detailed Comments</p>
                    <p className="text-blue-800 text-sm">{mockEvaluation.overallFeedback.detailedComments}</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-purple-900 mb-2">🎯 Recommended Actions</p>
                    <p className="text-purple-800 text-sm">{mockEvaluation.overallFeedback.recommendedActions}</p>
                  </div>
                </div>

              </div>
            </Card.Body>
            <Card.Footer>
              <Button variant="ghost" size="small" fullWidth>
                Print Evaluation Report →
              </Button>
            </Card.Footer>
          </Card>

          {/* Action Buttons Footer */}
          <div className="flex gap-4">
            <Button variant="primary" onClick={handleDownload}>
              📥 Download Complete Project (PDF)
            </Button>
            <Button variant="secondary" onClick={handleShare}>
              🔗 Share Project Link
            </Button>
            <Button variant="ghost" onClick={handleBack}>
              ← Back to Projects
            </Button>
          </div>

        </main>
      </div>
    </div>
  );
};

export default ProjectDetail;