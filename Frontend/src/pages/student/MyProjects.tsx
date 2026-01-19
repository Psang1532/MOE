import React, { useState, useMemo } from 'react';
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
import { ProjectListItem, ProjectType, ProjectStatus } from '../../types/project.types';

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
 * Mock Projects Data (Expanded list)
 */
const mockProjects: ProjectListItem[] = [
  {
    id: 'proj-001',
    title: 'Community Water Sanitation Initiative',
    studentName: 'Mary Wanjiku Kamau',
    schoolName: 'ABC Secondary School',
    type: 'action_research',
    category: 'water',
    grade: 11,
    status: 'under_review',
    phase: 3,
    submittedAt: new Date('2026-01-15'),
    overallScore: 3.4,
    performanceLevel: 'meets',
  },
  {
    id: 'proj-002',
    title: 'Youth Employment Skills Training Program',
    studentName: 'Mary Wanjiku Kamau',
    schoolName: 'ABC Secondary School',
    type: 'social_enterprise',
    category: 'economic',
    grade: 11,
    status: 'evaluated',
    phase: 3,
    submittedAt: new Date('2025-11-20'),
    overallScore: 3.8,
    performanceLevel: 'exceeds',
  },
  {
    id: 'proj-003',
    title: 'School Nutrition and Health Awareness',
    studentName: 'Mary Wanjiku Kamau',
    schoolName: 'ABC Secondary School',
    type: 'action_research',
    category: 'health',
    grade: 10,
    status: 'evaluated',
    phase: 3,
    submittedAt: new Date('2025-05-10'),
    overallScore: 3.2,
    performanceLevel: 'meets',
  },
  {
    id: 'proj-004',
    title: 'Digital Literacy for Senior Citizens',
    studentName: 'Mary Wanjiku Kamau',
    schoolName: 'ABC Secondary School',
    type: 'social_enterprise',
    category: 'education',
    grade: 10,
    status: 'evaluated',
    phase: 3,
    submittedAt: new Date('2025-03-15'),
    overallScore: 2.8,
    performanceLevel: 'approaches',
  },
  {
    id: 'proj-005',
    title: 'Waste Management and Recycling Project',
    studentName: 'Mary Wanjiku Kamau',
    schoolName: 'ABC Secondary School',
    type: 'action_research',
    category: 'environment',
    grade: 11,
    status: 'draft',
    phase: 1,
    submittedAt: undefined,
  },
];

/**
 * Sort Options
 */
type SortOption = 'recent' | 'oldest' | 'score-high' | 'score-low' | 'title';

/**
 * My Projects Page Component
 */
const MyProjects: React.FC = () => {
  const navigate = useNavigate();

  // Filter states
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<ProjectType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  /**
   * Filtered and sorted projects
   */
  const filteredProjects = useMemo(() => {
    let filtered = [...mockProjects];

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    // Filter by type
    if (typeFilter !== 'all') {
      filtered = filtered.filter(p => p.type === typeFilter);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return (b.submittedAt?.getTime() || 0) - (a.submittedAt?.getTime() || 0);
        case 'oldest':
          return (a.submittedAt?.getTime() || 0) - (b.submittedAt?.getTime() || 0);
        case 'score-high':
          return (b.overallScore || 0) - (a.overallScore || 0);
        case 'score-low':
          return (a.overallScore || 0) - (b.overallScore || 0);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return filtered;
  }, [statusFilter, typeFilter, searchQuery, sortBy]);

  /**
   * Statistics
   */
  const stats = {
    total: mockProjects.length,
    draft: mockProjects.filter(p => p.status === 'draft').length,
    submitted: mockProjects.filter(p => p.status === 'submitted').length,
    underReview: mockProjects.filter(p => p.status === 'under_review').length,
    evaluated: mockProjects.filter(p => p.status === 'evaluated').length,
  };

  /**
   * Handle project click
   */
  const handleProjectClick = (projectId: string) => {
    navigate(`/student/projects/${projectId}`);
  };

  /**
   * Handle new project
   */
  const handleNewProject = () => {
    navigate('/student/submit');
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
          
          {/* Page Header */}
          <div className="mb-8">
            <Button 
              variant="ghost" 
              size="small" 
              onClick={() => navigate('/student/dashboard')}
              className="mb-4"
            >
              ← Back to Dashboard
            </Button>

            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  My Projects
                </h1>
                <p className="text-gray-600">
                  Manage and track all your CBC projects
                </p>
              </div>

              <Button variant="primary" onClick={handleNewProject}>
                ➕ New Project
              </Button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Projects</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-gray-500">{stats.draft}</div>
                <div className="text-sm text-gray-600">Drafts</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-blue-600">{stats.submitted}</div>
                <div className="text-sm text-gray-600">Submitted</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-orange-600">{stats.underReview}</div>
                <div className="text-sm text-gray-600">Under Review</div>
              </Card.Body>
            </Card>

            <Card className="text-center">
              <Card.Body>
                <div className="text-2xl font-bold text-green-600">{stats.evaluated}</div>
                <div className="text-sm text-gray-600">Evaluated</div>
              </Card.Body>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <Card.Body>
              <div className="flex flex-wrap gap-4 items-center">
                
                {/* Status Filter */}
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'all')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="evaluated">Evaluated</option>
                    <option value="published">Published</option>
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
                    placeholder="Search by title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sort */}
                <div className="flex-1 min-w-[200px]">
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
                    <option value="title">Title (A-Z)</option>
                  </select>
                </div>

              </div>

              {/* Active Filters Display */}
              {(statusFilter !== 'all' || typeFilter !== 'all' || searchQuery) && (
                <div className="mt-4 pt-4 border-t flex items-center gap-2">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {statusFilter !== 'all' && (
                    <Badge variant="blue" removable onRemove={() => setStatusFilter('all')}>
                      Status: {statusFilter}
                    </Badge>
                  )}
                  {typeFilter !== 'all' && (
                    <Badge variant="green" removable onRemove={() => setTypeFilter('all')}>
                      Type: {typeFilter === 'action_research' ? 'Action Research' : 'Social Enterprise'}
                    </Badge>
                  )}
                  {searchQuery && (
                    <Badge variant="purple" removable onRemove={() => setSearchQuery('')}>
                      Search: "{searchQuery}"
                    </Badge>
                  )}
                  <button
                    onClick={() => {
                      setStatusFilter('all');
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
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing {filteredProjects.length} of {mockProjects.length} projects
            </p>
          </div>

          {/* Projects List */}
          {filteredProjects.length === 0 ? (
            // Empty State
            <Card className="text-center py-12">
              <Card.Body>
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No projects found
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                    ? 'Try adjusting your filters or search query'
                    : 'Start your CBC journey by creating your first project'}
                </p>
                <Button variant="primary" onClick={handleNewProject}>
                  ➕ Create New Project
                </Button>
              </Card.Body>
            </Card>
          ) : (
            // Projects Grid
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {filteredProjects.map((project) => (
                <Card 
                  key={project.id} 
                  hoverable
                  onClick={() => handleProjectClick(project.id)}
                >
                  <Card.Body>
                    {/* Badges */}
                    <div className="flex gap-2 mb-3">
                      <ProjectTypeBadge type={project.type} />
                      <GradeBadge grade={project.grade as 10 | 11 | 12} />
                      <Badge variant="teal" size="small">{project.category}</Badge>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
                      <span>📅 Phase {project.phase}/3</span>
                      {project.submittedAt && (
                        <span>
                          Submitted: {project.submittedAt.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      )}
                    </div>

                    {/* Status and Score */}
                    <div className="flex items-center gap-2 mb-4">
                      <StatusBadge status={project.status} />
                      {project.performanceLevel && (
                        <PerformanceLevelBadge level={project.performanceLevel} />
                      )}
                    </div>

                    {/* Score Display */}
                    {project.overallScore && (
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Overall Score:</span>
                          <span className="text-lg font-bold text-gray-900">
                            {project.overallScore.toFixed(1)}/4.0
                          </span>
                        </div>
                      </div>
                    )}
                  </Card.Body>

                  <Card.Footer>
                    <div className="flex gap-2">
                        <Button 
                        variant="primary"
                        size="small" 
                        fullWidth
                        onClick={() => handleProjectClick(project.id)}
                        >
                            View Details
                            </Button>
                            {project.status === 'evaluated' && (
                                <Button 
                                variant="ghost" 
                                size="small"
                                onClick={() => alert('Download certificate')}
                        >
                            📥
                            </Button>
                        )}
                        </div>
                 </Card.Footer>
                </Card>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default MyProjects;