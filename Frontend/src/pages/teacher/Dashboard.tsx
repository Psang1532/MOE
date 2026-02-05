// src/pages/teacher/Dashboard.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, { StatusBadge, ProjectTypeBadge, GradeBadge } from '../../components/common/Badge';
import { Teacher } from '../../types/user.types';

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
 * Mock Pending Projects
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
];

/**
 * Recent Evaluation Interface
 */
interface RecentEvaluation {
  projectId: string;
  title: string;
  studentName: string;
  score: number;
  evaluatedAt: Date;
  level: 'exceeds' | 'meets' | 'approaches' | 'below';
}

/**
 * Recent Evaluations
 */
const recentEvaluations: RecentEvaluation[] = [
  {
    projectId: 'proj-001',
    title: 'Water Sanitation Initiative',
    studentName: 'Mary Wanjiku',
    score: 3.4,
    evaluatedAt: new Date('2026-01-15'),
    level: 'meets',
  },
  {
    projectId: 'proj-002',
    title: 'Youth Employment Program',
    studentName: 'Mary Wanjiku',
    score: 3.8,
    evaluatedAt: new Date('2025-11-22'),
    level: 'exceeds',
  },
];

/**
 * Teacher Dashboard Component
 */
const TeacherDashboard: React.FC = () => {
  const navigate = useNavigate();

  /**
   * Get greeting based on time
   */
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockTeacher} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar - Teacher Navigation */}
        <Sidebar
          activePath="/teacher/dashboard"
          userGrade={0}
          userRole="teacher"
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {getGreeting()}, {mockTeacher.name}!
            </h1>
            <p className="text-gray-600">
              {mockTeacher.schoolName} • {mockTeacher.subjects?.join(' & ')}
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Pending Reviews */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-orange-600 text-3xl mb-2">⏳</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {pendingProjects.length}
                </div>
                <div className="text-sm text-gray-600">
                  Pending Reviews
                </div>
                <Button 
                  variant="ghost" 
                  size="small" 
                  className="mt-3"
                  onClick={() => navigate('/teacher/pending')}
                >
                  Review Now →
                </Button>
              </div>
            </Card>

            {/* Completed This Month */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-green-600 text-3xl mb-2">✓</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  12
                </div>
                <div className="text-sm text-gray-600">
                  Completed This Month
                </div>
              </div>
            </Card>

            {/* Average Score Given */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-blue-600 text-3xl mb-2">📊</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  3.5
                </div>
                <div className="text-sm text-gray-600">
                  Average Score Given
                </div>
              </div>
            </Card>

            {/* Students Supervised */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-purple-600 text-3xl mb-2">👥</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  28
                </div>
                <div className="text-sm text-gray-600">
                  Students Supervised
                </div>
              </div>
            </Card>
          </div>

          {/* Urgent: Pending Evaluations */}
          <Card className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⏰</span>
                  <h2 className="text-xl font-bold text-gray-900">
                    Pending Evaluations
                  </h2>
                  <Badge variant="orange" size="small">
                    {pendingProjects.length} Urgent
                  </Badge>
                </div>
                <Button 
                  variant="ghost" 
                  size="small"
                  onClick={() => navigate('/teacher/pending')}
                >
                  View All →
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                {pendingProjects.map((project) => (
                  <Card key={project.id} variant="outlined" hoverable>
                    <Card.Body>
                      <div className="flex items-start justify-between">
                        
                        {/* Project Info */}
                        <div className="flex-1">
                          <div className="flex gap-2 mb-2">
                            <ProjectTypeBadge type={project.type} />
                            <GradeBadge grade={project.grade as 10 | 11 | 12} />
                            <Badge variant="teal" size="small">{project.category}</Badge>
                          </div>

                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {project.title}
                          </h3>

                          <div className="flex gap-4 text-sm text-gray-600 mb-2">
                            <span>👤 {project.studentName}</span>
                            <span>🆔 {project.admissionNumber}</span>
                            <span>📅 Submitted {project.submittedAt.toLocaleDateString('en-GB')}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={project.daysWaiting >= 3 ? 'red' : 'orange'} 
                              size="small"
                            >
                              ⏱️ Waiting {project.daysWaiting} day{project.daysWaiting > 1 ? 's' : ''}
                            </Badge>
                            <Badge variant="blue" size="small">
                              Phase {project.phase}/3 Complete
                            </Badge>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="ml-4">
                          <Button 
                            variant="primary" 
                            size="small"
                            onClick={() => navigate(`/teacher/evaluate/${project.id}`)}
                          >
                            Start Evaluation →
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Recent Evaluations */}
          <Card className="mb-8">
            <Card.Header>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  <h2 className="text-xl font-bold text-gray-900">
                    Recent Evaluations
                  </h2>
                </div>
                <Button 
                  variant="ghost" 
                  size="small"
                  onClick={() => navigate('/teacher/evaluations')}
                >
                  View All →
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                {recentEvaluations.map((evaluation) => (
                  <div 
                    key={evaluation.projectId}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => navigate(`/student/projects/${evaluation.projectId}`)}
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {evaluation.title}
                      </h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>👤 {evaluation.studentName}</span>
                        <span>📅 {evaluation.evaluatedAt.toLocaleDateString('en-GB')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                          {evaluation.score.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-600">/ 4.0</div>
                      </div>
                      <Badge 
                        variant={
                          evaluation.level === 'exceeds' ? 'green' :
                          evaluation.level === 'meets' ? 'blue' :
                          evaluation.level === 'approaches' ? 'orange' : 'red'
                        }
                      >
                        {evaluation.level === 'exceeds' ? 'Exceeds' :
                         evaluation.level === 'meets' ? 'Meets' :
                         evaluation.level === 'approaches' ? 'Approaches' : 'Below'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Action 1 */}
            <Card hoverable onClick={() => navigate('/teacher/pending')}>
              <Card.Body>
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">📝</div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Review Submissions
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Evaluate pending student projects
                  </p>
                  <Button variant="ghost" size="small" fullWidth>
                    Go to Reviews
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Action 2 */}
            <Card hoverable onClick={() => navigate('/teacher/students')}>
              <Card.Body>
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Student Analytics
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Track class performance trends
                  </p>
                  <Button variant="ghost" size="small" fullWidth>
                    View Analytics
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Action 3 */}
            <Card hoverable onClick={() => navigate('/teacher/evaluations')}>
              <Card.Body>
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">📊</div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    My Evaluations
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    View evaluation history
                  </p>
                  <Button variant="ghost" size="small" fullWidth>
                    View History
                  </Button>
                </div>
              </Card.Body>
            </Card>

            {/* Action 4: Download Templates */}
            <Card hoverable onClick={() => navigate('/teacher/templates')}>
              <Card.Body>
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">📥</div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Download Templates
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Print templates for offline submissions
                  </p>
                  <Button variant="ghost" size="small" fullWidth>
                    Get Templates
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </div>

        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;