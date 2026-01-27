import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, { ProjectTypeBadge, GradeBadge, PerformanceLevelBadge } from '../../components/common/Badge';
import { Teacher } from '../../types/user.types';
import { PerformanceLevel } from '../../types/project.types';

/**
 * Mock Teacher Data
 */
const mockTeacher: Teacher = {
  id: 'teacher-001',
  email: 'john.kamau@teacher.ke',
  role: 'teacher',
  name: 'Mr. John Kamau',
  employeeNumber: 'MOE/T/67890',
  schoolId: 'school-abc',
  schoolName: 'ABC Secondary School',
  county: 'Nairobi',
  subject: 'Community Service Learning',
  subjects: ['Community Service Learning', 'Business Studies'],
  createdAt: new Date('2023-01-15'),
  updatedAt: new Date('2026-01-19'),
};

/**
 * Completed Evaluation Interface
 */
interface CompletedEvaluation {
  id: string;
  projectId: string;
  projectTitle: string;
  studentName: string;
  studentId: string;
  admissionNumber: string;
  grade: 10 | 11 | 12;
  type: 'action_research' | 'social_enterprise';
  category: string;
  evaluatedAt: Date;
  overallScore: number;
  performanceLevel: PerformanceLevel;
  strandScores: {
    strand31: number;
    strand32: number;
    strand33: number;
    strand34: number;
  };
}

/**
 * Mock Completed Evaluations
 */
const completedEvaluations: CompletedEvaluation[] = [
  {
    id: 'eval-001',
    projectId: 'proj-001',
    projectTitle: 'Community Water Sanitation Initiative',
    studentName: 'Mary Wanjiku Kamau',
    studentId: 'student-001',
    admissionNumber: 'MOE/S/12345',
    grade: 11,
    type: 'action_research',
    category: 'water',
    evaluatedAt: new Date('2026-01-15'),
    overallScore: 3.4,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 4.0,
      strand32: 3.0,
      strand33: 3.5,
      strand34: 3.0,
    },
  },
  {
    id: 'eval-002',
    projectId: 'proj-002',
    projectTitle: 'Youth Employment Skills Training Program',
    studentName: 'Mary Wanjiku Kamau',
    studentId: 'student-001',
    admissionNumber: 'MOE/S/12345',
    grade: 11,
    type: 'social_enterprise',
    category: 'economic',
    evaluatedAt: new Date('2025-11-22'),
    overallScore: 3.8,
    performanceLevel: 'exceeds',
    strandScores: {
      strand31: 4.0,
      strand32: 3.5,
      strand33: 4.0,
      strand34: 3.5,
    },
  },
  {
    id: 'eval-003',
    projectId: 'proj-003',
    projectTitle: 'School Nutrition and Health Awareness',
    studentName: 'Mary Wanjiku Kamau',
    studentId: 'student-001',
    admissionNumber: 'MOE/S/12345',
    grade: 10,
    type: 'action_research',
    category: 'health',
    evaluatedAt: new Date('2025-05-10'),
    overallScore: 3.2,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 3.0,
      strand32: 3.0,
      strand33: 3.5,
      strand34: 3.0,
    },
  },
  {
    id: 'eval-004',
    projectId: 'proj-004',
    projectTitle: 'Digital Literacy for Senior Citizens',
    studentName: 'Mary Wanjiku Kamau',
    studentId: 'student-001',
    admissionNumber: 'MOE/S/12345',
    grade: 10,
    type: 'social_enterprise',
    category: 'education',
    evaluatedAt: new Date('2025-03-15'),
    overallScore: 2.8,
    performanceLevel: 'approaches',
    strandScores: {
      strand31: 3.0,
      strand32: 2.5,
      strand33: 3.0,
      strand34: 2.5,
    },
  },
  {
    id: 'eval-005',
    projectId: 'proj-014',
    projectTitle: 'Climate Change Awareness Campaign',
    studentName: 'John Mwangi',
    studentId: 'student-014',
    admissionNumber: 'MOE/S/67898',
    grade: 12,
    type: 'action_research',
    category: 'environment',
    evaluatedAt: new Date('2025-12-05'),
    overallScore: 3.6,
    performanceLevel: 'exceeds',
    strandScores: {
      strand31: 3.5,
      strand32: 3.5,
      strand33: 4.0,
      strand34: 3.5,
    },
  },
  {
    id: 'eval-006',
    projectId: 'proj-015',
    projectTitle: 'Mobile Money Agent Training',
    studentName: 'Grace Achieng',
    studentId: 'student-015',
    admissionNumber: 'MOE/S/67899',
    grade: 12,
    type: 'social_enterprise',
    category: 'economic',
    evaluatedAt: new Date('2025-10-18'),
    overallScore: 3.3,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 3.0,
      strand32: 3.5,
      strand33: 3.5,
      strand34: 3.0,
    },
  },
  {
    id: 'eval-007',
    projectId: 'proj-016',
    projectTitle: 'Traditional Medicine Documentation',
    studentName: 'Samuel Kipchoge',
    studentId: 'student-016',
    admissionNumber: 'MOE/S/67900',
    grade: 11,
    type: 'action_research',
    category: 'health',
    evaluatedAt: new Date('2025-09-22'),
    overallScore: 2.9,
    performanceLevel: 'approaches',
    strandScores: {
      strand31: 3.0,
      strand32: 2.5,
      strand33: 3.0,
      strand34: 3.0,
    },
  },
  {
    id: 'eval-008',
    projectId: 'proj-017',
    projectTitle: 'Community Radio Station Initiative',
    studentName: 'Faith Wangari',
    studentId: 'student-017',
    admissionNumber: 'MOE/S/67901',
    grade: 12,
    type: 'social_enterprise',
    category: 'social',
    evaluatedAt: new Date('2025-08-14'),
    overallScore: 3.5,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 3.5,
      strand32: 3.5,
      strand33: 3.5,
      strand34: 3.5,
    },
  },
  {
    id: 'eval-009',
    projectId: 'proj-018',
    projectTitle: 'Plastic Waste to Fuel Conversion',
    studentName: 'Brian Omondi',
    studentId: 'student-018',
    admissionNumber: 'MOE/S/67902',
    grade: 11,
    type: 'social_enterprise',
    category: 'environment',
    evaluatedAt: new Date('2025-07-03'),
    overallScore: 3.9,
    performanceLevel: 'exceeds',
    strandScores: {
      strand31: 4.0,
      strand32: 4.0,
      strand33: 3.5,
      strand34: 4.0,
    },
  },
  {
    id: 'eval-010',
    projectId: 'proj-019',
    projectTitle: 'Youth Voter Education Program',
    studentName: 'Mercy Njoki',
    studentId: 'student-019',
    admissionNumber: 'MOE/S/67903',
    grade: 12,
    type: 'action_research',
    category: 'governance',
    evaluatedAt: new Date('2025-06-20'),
    overallScore: 3.1,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 3.0,
      strand32: 3.0,
      strand33: 3.5,
      strand34: 3.0,
    },
  },
  {
    id: 'eval-011',
    projectId: 'proj-020',
    projectTitle: 'Smart Irrigation System Design',
    studentName: 'Daniel Korir',
    studentId: 'student-020',
    admissionNumber: 'MOE/S/67904',
    grade: 11,
    type: 'social_enterprise',
    category: 'agriculture',
    evaluatedAt: new Date('2025-05-25'),
    overallScore: 3.7,
    performanceLevel: 'exceeds',
    strandScores: {
      strand31: 4.0,
      strand32: 3.5,
      strand33: 3.5,
      strand34: 3.5,
    },
  },
  {
    id: 'eval-012',
    projectId: 'proj-021',
    projectTitle: 'First Aid Training for Schools',
    studentName: 'Christine Muthoni',
    studentId: 'student-021',
    admissionNumber: 'MOE/S/67905',
    grade: 10,
    type: 'action_research',
    category: 'health',
    evaluatedAt: new Date('2025-04-12'),
    overallScore: 3.0,
    performanceLevel: 'meets',
    strandScores: {
      strand31: 3.0,
      strand32: 3.0,
      strand33: 3.0,
      strand34: 3.0,
    },
  },
];

/**
 * Sort Options
 */
type SortOption = 'recent' | 'oldest' | 'score-high' | 'score-low' | 'student-az';

/**
 * My Evaluations Page Component
 */
const MyEvaluations: React.FC = () => {
  const navigate = useNavigate();

  // Filter states
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');
  const [performanceFilter, setPerformanceFilter] = useState<PerformanceLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [dateRange, setDateRange] = useState<'all' | 'month' | 'quarter' | 'year'>('all');

  /**
   * Filtered and sorted evaluations
   */
  const filteredEvaluations = useMemo(() => {
    let filtered = [...completedEvaluations];

    // Filter by date range
    const now = new Date();
    if (dateRange === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(e => e.evaluatedAt >= monthAgo);
    } else if (dateRange === 'quarter') {
      const quarterAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(e => e.evaluatedAt >= quarterAgo);
    } else if (dateRange === 'year') {
      const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(e => e.evaluatedAt >= yearAgo);
    }

    // Filter by grade
    if (gradeFilter !== 'all') {
      filtered = filtered.filter(e => e.grade === gradeFilter);
    }

    // Filter by performance level
    if (performanceFilter !== 'all') {
      filtered = filtered.filter(e => e.performanceLevel === performanceFilter);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(e =>
        e.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.studentName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return b.evaluatedAt.getTime() - a.evaluatedAt.getTime();
        case 'oldest':
          return a.evaluatedAt.getTime() - b.evaluatedAt.getTime();
        case 'score-high':
          return b.overallScore - a.overallScore;
        case 'score-low':
          return a.overallScore - b.overallScore;
        case 'student-az':
          return a.studentName.localeCompare(b.studentName);
        default:
          return 0;
      }
    });

    return filtered;
  }, [gradeFilter, performanceFilter, searchQuery, sortBy, dateRange]);

  /**
   * Statistics
   */
  const stats = {
    total: completedEvaluations.length,
    thisMonth: completedEvaluations.filter(e => {
      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      return e.evaluatedAt >= monthAgo;
    }).length,
    averageScore: (completedEvaluations.reduce((acc, e) => acc + e.overallScore, 0) / completedEvaluations.length).toFixed(1),
    exceeds: completedEvaluations.filter(e => e.performanceLevel === 'exceeds').length,
    meets: completedEvaluations.filter(e => e.performanceLevel === 'meets').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockTeacher} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/teacher/evaluations"
          userGrade={0}
          userRole="teacher"
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Page Header */}
          <div className="mb-8">
            <Button 
              variant="ghost" 
              size="small" 
              onClick={() => navigate('/teacher/dashboard')}
              className="mb-4"
            >
              ← Back to Dashboard
            </Button>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              My Evaluations
            </h1>
            <p className="text-gray-600">
              View and manage your completed project evaluations
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Evaluated</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-blue-600">{stats.thisMonth}</div>
                <div className="text-sm text-gray-600">This Month</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-purple-600">{stats.averageScore}</div>
                <div className="text-sm text-gray-600">Avg Score</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-green-600">{stats.exceeds}</div>
                <div className="text-sm text-gray-600">Exceeds</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-blue-600">{stats.meets}</div>
                <div className="text-sm text-gray-600">Meets</div>
              </Card.Body>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <Card.Body>
              <div className="flex flex-wrap gap-4 items-end">
                
                {/* Date Range */}
                <div className="flex-1 min-w-[150px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Period
                  </label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Time</option>
                    <option value="month">Last 30 Days</option>
                    <option value="quarter">Last 3 Months</option>
                    <option value="year">Last Year</option>
                  </select>
                </div>

                {/* Grade Filter */}
                <div className="flex-1 min-w-[150px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Grade
                  </label>
                  <select
                    value={gradeFilter}
                    onChange={(e) => setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Grades</option>
                    <option value="10">Grade 10</option>
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12</option>
                  </select>
                </div>

                {/* Performance Filter */}
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Performance Level
                  </label>
                  <select
                    value={performanceFilter}
                    onChange={(e) => setPerformanceFilter(e.target.value as PerformanceLevel | 'all')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Levels</option>
                    <option value="exceeds">Exceeds Expectations</option>
                    <option value="meets">Meets Expectations</option>
                    <option value="approaches">Approaches Expectations</option>
                    <option value="below">Below Expectations</option>
                  </select>
                </div>

                {/* Search */}
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Search
                  </label>
                  <input
                    type="text"
                    placeholder="Student or project title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sort */}
                <div className="flex-1 min-w-[150px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="oldest">Oldest First</option>
                    <option value="score-high">Highest Score</option>
                    <option value="score-low">Lowest Score</option>
                    <option value="student-az">Student Name (A-Z)</option>
                  </select>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Results Count */}
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing {filteredEvaluations.length} of {completedEvaluations.length} evaluations
            </p>
          </div>

          {/* Evaluations List */}
          {filteredEvaluations.length === 0 ? (
            // Empty State
            <Card className="text-center py-12">
              <Card.Body>
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No evaluations found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your filters
                </p>
              </Card.Body>
            </Card>
          ) : (
            // Evaluations Grid
            <div className="space-y-4 mb-8">
              {filteredEvaluations.map((evaluation) => (
                <Card 
                  key={evaluation.id} 
                  variant="outlined" 
                  hoverable
                  onClick={() => navigate(`/student/projects/${evaluation.projectId}`)}
                >
                  <Card.Body>
                    <div className="flex items-start justify-between">
                      
                      {/* Evaluation Info */}
                      <div className="flex-1">
                        <div className="flex gap-2 mb-3">
                          <ProjectTypeBadge type={evaluation.type} />
                          <GradeBadge grade={evaluation.grade} />
                          <Badge variant="teal" size="small">{evaluation.category}</Badge>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {evaluation.projectTitle}
                        </h3>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span>👤 {evaluation.studentName}</span>
                          <span>🆔 {evaluation.admissionNumber}</span>
                          <span>📅 Evaluated: {evaluation.evaluatedAt.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}</span>
                        </div>

                        {/* Strand Scores */}
                        <div className="flex gap-4 mb-3">
                          <div className="text-xs">
                            <span className="text-gray-600">3.1:</span>
                            <span className="font-semibold ml-1">{evaluation.strandScores.strand31}</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-gray-600">3.2:</span>
                            <span className="font-semibold ml-1">{evaluation.strandScores.strand32}</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-gray-600">3.3:</span>
                            <span className="font-semibold ml-1">{evaluation.strandScores.strand33}</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-gray-600">3.4:</span>
                            <span className="font-semibold ml-1">{evaluation.strandScores.strand34}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <PerformanceLevelBadge level={evaluation.performanceLevel} />
                        </div>
                      </div>

                      {/* Score Display */}
                      <div className="ml-6 text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-1">
                          {evaluation.overallScore.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-600">/ 4.0</div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default MyEvaluations;