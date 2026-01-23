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
  GradeBadge 
} from '../../components/common/Badge';
import { Student } from '../../types/user.types';
import { ProjectListItem } from '../../types/project.types';

/**
 * Mock Student Data
 * In real app, this would come from API/authentication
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
 * Mock Projects Data
 * In real app, this would come from API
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
];

/**
 * Student Dashboard Page Component
 * Main landing page for students after login
 */
const StudentDashboard: React.FC = () => {
  
  /**
   * Get greeting based on time of day
   */
  const navigate = useNavigate();

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  /**
   * Calculate progress percentage
   */
  const calculateProgress = (project: ProjectListItem): number => {
    // Phase 3 complete = 100%, Phase 2 = 66%, Phase 1 = 33%
    const phaseProgress = {
      1: 33,
      2: 66,
      3: project.status === 'evaluated' ? 100 : 90,
    };
    return phaseProgress[project.phase as keyof typeof phaseProgress] || 0;
  };

  /**
   * Statistics for stat cards
   */
  const stats = {
    projectsSubmitted: mockProjects.length,
    pendingReview: mockProjects.filter(p => p.status === 'under_review').length,
    averageScore: mockProjects
      .filter(p => p.overallScore)
      .reduce((sum, p) => sum + (p.overallScore || 0), 0) / 
      mockProjects.filter(p => p.overallScore).length || 0,
    certificates: mockProjects.filter(p => p.status === 'evaluated').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockStudent} />

      {/* Main Layout: Sidebar + Content */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar 
          activePath="/student/dashboard" 
          userGrade={mockStudent.grade}
        />

        {/* Main Content Area */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {getGreeting()}, {mockStudent.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-600">
              Grade {mockStudent.grade}A | {mockStudent.schoolName}, {mockStudent.county}
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Stat Card 1: Projects Submitted */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-blue-600 text-4xl mb-2">📝</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stats.projectsSubmitted}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Projects Submitted
                </div>
                <Badge variant="green" size="small">
                  +2 this term ↑
                </Badge>
              </div>
            </Card>

            {/* Stat Card 2: Pending Review */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-orange-600 text-4xl mb-2">⏳</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stats.pendingReview}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Pending Review
                </div>
                <Badge variant="orange" size="small">
                  Due soon
                </Badge>
              </div>
            </Card>

            {/* Stat Card 3: Average Score */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-green-600 text-4xl mb-2">⭐</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stats.averageScore.toFixed(1)}/4.0
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Average Score
                </div>
                <Badge variant="green" size="small">
                  +0.2 improvement ↑
                </Badge>
              </div>
            </Card>

            {/* Stat Card 4: Certificates */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-purple-600 text-4xl mb-2">🏆</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stats.certificates}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Certificates Earned
                </div>
                <Badge variant="purple" size="small">
                  1 new
                </Badge>
              </div>
            </Card>
          </div>

          {/* Active Projects Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Active Projects
              </h2>
              <Button 
                variant="ghost" 
                size="small"
                onClick={() => navigate('/student/projects')}
              >
                View All Projects →
              </Button>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockProjects.map((project) => {
                const progress = calculateProgress(project);
                
                return (
                  <Card key={project.id} hoverable>
                    <Card.Body>
                      {/* Project Type and Grade Badges */}
                      <div className="flex gap-2 mb-3">
                        <ProjectTypeBadge type={project.type} />
                        <GradeBadge grade={project.grade as 10 | 11 | 12} />
                      </div>

                      {/* Project Title */}
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {project.title}
                      </h3>

                      {/* Submission Date */}
                      <p className="text-sm text-gray-600 mb-3">
                        Submitted: {project.submittedAt?.toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Progress
                          </span>
                          <span className="text-sm font-semibold text-blue-600">
                            {progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Status and Performance */}
                      <div className="flex items-center gap-2 mb-4">
                        <StatusBadge status={project.status} />
                        {project.performanceLevel && (
                          <PerformanceLevelBadge level={project.performanceLevel} />
                        )}
                      </div>

                      {/* Score (if evaluated) */}
                      {project.overallScore && (
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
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
                          onClick={() => navigate(`/student/projects/${project.id}`)}
                        >
                          View Details
                        </Button>
                        {project.status === 'evaluated' && (
                          <Button variant="ghost" size="small">
                            Download Certificate
                          </Button>
                        )}
                      </div>
                    </Card.Footer>

                  </Card>
 
                );
              })}
            </div>
          </div>

          {/* Recent Feedback Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Recent Feedback
            </h2>

            <Card>
              <Card.Body>
                <div className="flex items-start gap-4">
                  {/* Teacher Avatar */}
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold">JK</span>
                  </div>

                  {/* Feedback Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">Mr. John Kamau</p>
                        <p className="text-sm text-gray-600">Community Service Learning Teacher</p>
                      </div>
                      <p className="text-sm text-gray-500">2 days ago</p>
                    </div>

                    <p className="text-gray-700 mb-3">
                      Excellent work on the Water Sanitation Initiative! Your problem identification 
                      was clear and well-researched. The implementation documentation shows strong 
                      evidence of community impact. Consider adding more quantitative data analysis 
                      in future projects.
                    </p>

                    <div className="flex items-center gap-2">
                      <PerformanceLevelBadge level="meets" />
                      <span className="text-sm text-gray-600">
                        Score: 3.4/4.0
                      </span>
                    </div>
                  </div>
                </div>
              </Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="small" fullWidth>
                  View Full Evaluation →
                </Button>
              </Card.Footer>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card hoverable>
                <Card.Body>
                  <div className="text-center">
                    <div className="text-4xl mb-3">➕</div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Start New Project
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Begin a new Action Research or Social Enterprise project
                    </p>
                    <Button 
                    variant="primary" 
                    size="small" 
                    fullWidth
                    onClick={() => navigate('/student/submit')}
                    >
                      Get Started
        
                    </Button>
                  </div>
                </Card.Body>
              </Card>

              <Card hoverable>
                <Card.Body>
                  <div className="text-center">
                    <div className="text-4xl mb-3">📚</div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Browse Resources
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Access MOE guidelines, templates, and examples
                    </p>
                    <Button variant="secondary" size="small" fullWidth>
                      Explore
                    </Button>
                  </div>
                </Card.Body>
              </Card>

              <Card hoverable>
                <Card.Body>
                  <div className="text-center">
                    <div className="text-4xl mb-3">❓</div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Need Help?
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Get support from teachers or view FAQ
                    </p>
                    <Button variant="secondary" size="small" fullWidth>
                      Get Support
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;