import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, { ProjectTypeBadge, GradeBadge } from '../../components/common/Badge';
import { Teacher } from '../../types/user.types';
import { ProjectType } from '../../types/project.types';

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
 * Mock Pending Projects (Expanded List)
 */
const pendingProjects = [
  {
    id: 'proj-006',
    title: 'Renewable Energy Solutions for Rural Schools',
    studentName: 'James Ochieng',
    studentId: 'student-006',
    admissionNumber: 'MOE/S/67890',
    type: 'action_research' as const,
    grade: 11,
    category: 'environment',
    submittedAt: new Date('2026-01-18'),
    phase: 3,
    daysWaiting: 1,
  },
  {
    id: 'proj-007',
    title: 'Digital Marketing Training for Youth',
    studentName: 'Grace Mwangi',
    studentId: 'student-007',
    admissionNumber: 'MOE/S/67891',
    type: 'social_enterprise' as const,
    grade: 12,
    category: 'economic',
    submittedAt: new Date('2026-01-17'),
    phase: 3,
    daysWaiting: 2,
  },
  {
    id: 'proj-008',
    title: 'Mental Health Awareness Campaign',
    studentName: 'Sarah Njeri',
    studentId: 'student-008',
    admissionNumber: 'MOE/S/67892',
    type: 'action_research' as const,
    grade: 11,
    category: 'health',
    submittedAt: new Date('2026-01-16'),
    phase: 3,
    daysWaiting: 3,
  },
  {
    id: 'proj-009',
    title: 'Sustainable Agriculture Training Program',
    studentName: 'Peter Kimani',
    studentId: 'student-009',
    admissionNumber: 'MOE/S/67893',
    type: 'social_enterprise' as const,
    grade: 12,
    category: 'agriculture',
    submittedAt: new Date('2026-01-15'),
    phase: 3,
    daysWaiting: 4,
  },
  {
    id: 'proj-010',
    title: 'Community Library Access Initiative',
    studentName: 'Lucy Wambui',
    studentId: 'student-010',
    admissionNumber: 'MOE/S/67894',
    type: 'action_research' as const,
    grade: 10,
    category: 'education',
    submittedAt: new Date('2026-01-14'),
    phase: 3,
    daysWaiting: 5,
  },
  {
    id: 'proj-011',
    title: 'E-Waste Recycling Business Model',
    studentName: 'David Mutua',
    studentId: 'student-011',
    admissionNumber: 'MOE/S/67895',
    type: 'social_enterprise' as const,
    grade: 11,
    category: 'environment',
    submittedAt: new Date('2026-01-13'),
    phase: 3,
    daysWaiting: 6,
  },
  {
    id: 'proj-012',
    title: 'Road Safety Education for Primary Schools',
    studentName: 'Alice Chebet',
    studentId: 'student-012',
    admissionNumber: 'MOE/S/67896',
    type: 'action_research' as const,
    grade: 10,
    category: 'social',
    submittedAt: new Date('2026-01-12'),
    phase: 3,
    daysWaiting: 7,
  },
  {
    id: 'proj-013',
    title: 'Affordable Housing Information Platform',
    studentName: 'Kevin Otieno',
    studentId: 'student-013',
    admissionNumber: 'MOE/S/67897',
    type: 'social_enterprise' as const,
    grade: 12,
    category: 'infrastructure',
    submittedAt: new Date('2026-01-11'),
    phase: 3,
    daysWaiting: 8,
  },
];

/**
 * Sort Options
 */
type SortOption = 'urgent' | 'recent' | 'oldest' | 'student-az';

/**
 * Pending Evaluations Page Component
 */
const PendingEvaluations: React.FC = () => {
  const navigate = useNavigate();

  // Filter states
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<ProjectType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('urgent');

  /**
   * Filtered and sorted projects
   */
  const filteredProjects = useMemo(() => {
    let filtered = [...pendingProjects];

    // Filter by grade
    if (gradeFilter !== 'all') {
      filtered = filtered.filter(p => p.grade === gradeFilter);
    }

    // Filter by type
    if (typeFilter !== 'all') {
      filtered = filtered.filter(p => p.type === typeFilter);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.studentName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'urgent':
          return b.daysWaiting - a.daysWaiting; // Most urgent first
        case 'recent':
          return b.submittedAt.getTime() - a.submittedAt.getTime();
        case 'oldest':
          return a.submittedAt.getTime() - b.submittedAt.getTime();
        case 'student-az':
          return a.studentName.localeCompare(b.studentName);
        default:
          return 0;
      }
    });

    return filtered;
  }, [gradeFilter, typeFilter, searchQuery, sortBy]);

  /**
   * Statistics
   */
  const stats = {
    total: pendingProjects.length,
    urgent: pendingProjects.filter(p => p.daysWaiting >= 5).length,
    grade10: pendingProjects.filter(p => p.grade === 10).length,
    grade11: pendingProjects.filter(p => p.grade === 11).length,
    grade12: pendingProjects.filter(p => p.grade === 12).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockTeacher} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/teacher/pending"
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

            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Pending Evaluations
                </h1>
                <p className="text-gray-600">
                  Review and evaluate student projects awaiting assessment
                </p>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.urgent}</div>
                  <div className="text-xs text-gray-600">Urgent (5+ days)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                  <div className="text-xs text-gray-600">Total Pending</div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Pending</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
                <div className="text-sm text-gray-600">Urgent (5+ days)</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-blue-600">{stats.grade10}</div>
                <div className="text-sm text-gray-600">Grade 10</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-green-600">{stats.grade11}</div>
                <div className="text-sm text-gray-600">Grade 11</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-purple-600">{stats.grade12}</div>
                <div className="text-sm text-gray-600">Grade 12</div>
              </Card.Body>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <Card.Body>
              <div className="flex flex-wrap gap-4 items-end">
                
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

                {/* Type Filter */}
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Project Type
                  </label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as ProjectType | 'all')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="action_research">Action Research</option>
                    <option value="social_enterprise">Social Enterprise</option>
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
                    <option value="urgent">Most Urgent</option>
                    <option value="recent">Most Recent</option>
                    <option value="oldest">Oldest First</option>
                    <option value="student-az">Student Name (A-Z)</option>
                  </select>
                </div>
              </div>

              {/* Active Filters Display */}
              {(gradeFilter !== 'all' || typeFilter !== 'all' || searchQuery) && (
                <div className="mt-4 pt-4 border-t flex items-center gap-2">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {gradeFilter !== 'all' && (
                    <Badge variant="blue" size="small">
                      Grade {gradeFilter}
                    </Badge>
                  )}
                  {typeFilter !== 'all' && (
                    <Badge variant="green" size="small">
                      {typeFilter === 'action_research' ? 'Action Research' : 'Social Enterprise'}
                    </Badge>
                  )}
                  {searchQuery && (
                    <Badge variant="purple" size="small">
                      Search: "{searchQuery}"
                    </Badge>
                  )}
                  <button
                    onClick={() => {
                      setGradeFilter('all');
                      setTypeFilter('all');
                      setSearchQuery('');
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700 ml-2"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Results Count */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredProjects.length} of {pendingProjects.length} pending projects
            </p>
            
            {filteredProjects.filter(p => p.daysWaiting >= 5).length > 0 && (
              <Badge variant="red" size="small">
                ⚠️ {filteredProjects.filter(p => p.daysWaiting >= 5).length} Urgent
              </Badge>
            )}
          </div>

          {/* Projects List */}
          {filteredProjects.length === 0 ? (
            // Empty State
            <Card className="text-center py-12">
              <Card.Body>
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No pending evaluations found
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery || gradeFilter !== 'all' || typeFilter !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Great work! All projects have been evaluated.'}
                </p>
                {(searchQuery || gradeFilter !== 'all' || typeFilter !== 'all') && (
                  <Button 
                    variant="secondary"
                    onClick={() => {
                      setGradeFilter('all');
                      setTypeFilter('all');
                      setSearchQuery('');
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </Card.Body>
            </Card>
          ) : (
            // Projects Grid
            <div className="space-y-4 mb-8">
              {filteredProjects.map((project) => (
                <Card 
                  key={project.id} 
                  variant="outlined" 
                  hoverable
                  className={project.daysWaiting >= 5 ? 'border-red-300 bg-red-50' : ''}
                >
                  <Card.Body>
                    <div className="flex items-start justify-between">
                      
                      {/* Project Info */}
                      <div className="flex-1">
                        <div className="flex gap-2 mb-3">
                          <ProjectTypeBadge type={project.type} />
                          <GradeBadge grade={project.grade as 10 | 11 | 12} />
                          <Badge variant="teal" size="small">{project.category}</Badge>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {project.title}
                        </h3>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span>👤 {project.studentName}</span>
                          <span>🆔 {project.admissionNumber}</span>
                          <span>📅 Submitted: {project.submittedAt.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={
                              project.daysWaiting >= 7 ? 'red' :
                              project.daysWaiting >= 5 ? 'orange' :
                              project.daysWaiting >= 3 ? 'amber' : 'blue'
                            } 
                            size="small"
                          >
                            ⏱️ Waiting {project.daysWaiting} day{project.daysWaiting > 1 ? 's' : ''}
                          </Badge>
                          <Badge variant="blue" size="small">
                            Phase {project.phase}/3 Complete
                          </Badge>
                          {project.daysWaiting >= 5 && (
                            <Badge variant="red" size="small">
                              ⚠️ URGENT
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="ml-6 flex flex-col gap-2">
                        <Button 
                          variant="primary" 
                          size="small"
                          onClick={() => navigate(`/teacher/evaluate/${project.id}`)}
                        >
                          Start Evaluation →
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="small"
                          onClick={() => window.open(`/student/projects/${project.id}`, '_blank')}
                        >
                          📄 View Project
                        </Button>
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

export default PendingEvaluations;