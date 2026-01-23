import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, { PerformanceLevelBadge } from '../../components/common/Badge';
import { Student } from '../../types/user.types';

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
 * Mock Progress Data
 */
const progressData = {
  overallStats: {
    averageScore: 3.6,
    totalProjects: 5,
    projectsEvaluated: 3,
    currentLevel: 'meets' as const,
    percentile: 72, // Better than 72% of peers
  },
  
  scoreHistory: [
    { project: 'Digital Literacy', date: 'Mar 2025', score: 2.8, level: 'approaches' as const },
    { project: 'School Nutrition', date: 'May 2025', score: 3.2, level: 'meets' as const },
    { project: 'Youth Employment', date: 'Nov 2025', score: 3.8, level: 'exceeds' as const },
    { project: 'Water Sanitation', date: 'Jan 2026', score: 3.4, level: 'meets' as const },
  ],
  
  strandPerformance: [
    { strand: '3.1 Problem Identification', score: 3.8, level: 'exceeds' as const },
    { strand: '3.2 Data Collection', score: 3.2, level: 'meets' as const },
    { strand: '3.3 Implementation', score: 3.7, level: 'meets' as const },
    { strand: '3.4 Reflection', score: 3.3, level: 'meets' as const },
  ],
  
  strengths: [
    'Strong community engagement skills',
    'Clear problem identification',
    'Excellent documentation practices',
    'Creative solution development',
  ],
  
  improvements: [
    'Add more quantitative data analysis',
    'Strengthen statistical methods',
    'Include more diverse data sources',
    'Develop longer-term sustainability plans',
  ],
  
  achievements: [
    { title: 'First Project Submitted', date: 'Mar 2025', icon: '🎯' },
    { title: 'Exceeds Expectations', date: 'Nov 2025', icon: '⭐' },
    { title: '3 Projects Completed', date: 'Jan 2026', icon: '🏆' },
    { title: 'Community Impact Award', date: 'Jan 2026', icon: '🌟' },
  ],
  
  comparison: {
    myAverage: 3.6,
    classAverage: 3.2,
    countyAverage: 3.0,
    nationalAverage: 2.9,
  },
};

/**
 * My Progress Page Component
 */
const MyProgress: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockStudent} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/student/progress"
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

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              My Progress
            </h1>
            <p className="text-gray-600">
              Track your CBC project performance and growth over time
            </p>
          </div>

          {/* Overall Performance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Average Score */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-blue-600 text-3xl mb-2">📊</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {progressData.overallStats.averageScore.toFixed(1)}/4.0
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Average Score
                </div>
                <PerformanceLevelBadge level={progressData.overallStats.currentLevel} />
              </div>
            </Card>

            {/* Total Projects */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-purple-600 text-3xl mb-2">📝</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {progressData.overallStats.totalProjects}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Total Projects
                </div>
                <Badge variant="purple" size="small">
                  {progressData.overallStats.projectsEvaluated} Evaluated
                </Badge>
              </div>
            </Card>

            {/* Percentile */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-green-600 text-3xl mb-2">🎯</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {progressData.overallStats.percentile}%
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Percentile Rank
                </div>
                <Badge variant="green" size="small">
                  Top Performer
                </Badge>
              </div>
            </Card>

            {/* Trend */}
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-orange-600 text-3xl mb-2">📈</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  +0.6
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Score Improvement
                </div>
                <Badge variant="green" size="small">
                  ↑ Improving
                </Badge>
              </div>
            </Card>
          </div>

          {/* Score History */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Score Trend Over Time
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                {progressData.scoreHistory.map((item, index) => (
                  <div key={index} className="border-b last:border-b-0 pb-4 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.project}</h3>
                        <p className="text-sm text-gray-600">{item.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-gray-900">
                          {item.score.toFixed(1)}
                        </span>
                        <PerformanceLevelBadge level={item.level} />
                      </div>
                    </div>
                    
                    {/* Visual Score Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          item.level === 'exceeds' ? 'bg-green-600' :
                          item.level === 'meets' ? 'bg-blue-600' :
                          item.level === 'approaches' ? 'bg-orange-600' :
                          'bg-red-600'
                        }`}
                        style={{ width: `${(item.score / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Trend Indicator */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📈</span>
                  <div>
                    <p className="font-semibold text-green-900">Positive Trend Detected!</p>
                    <p className="text-sm text-green-800">
                      Your scores have improved by 0.6 points on average over the past year.
                    </p>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Performance by Strand */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Performance by CBC Strand
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                {progressData.strandPerformance.map((strand, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {strand.strand}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">
                          {strand.score.toFixed(1)}/4.0
                        </span>
                        <PerformanceLevelBadge level={strand.level} />
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          strand.level === 'exceeds' ? 'bg-green-600' :
                          strand.level === 'meets' ? 'bg-blue-600' :
                          'bg-orange-600'
                        }`}
                        style={{ width: `${(strand.score / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Strengths and Improvements */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            
            {/* Strengths */}
            <Card>
              <Card.Header>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  <h2 className="text-xl font-bold text-gray-900">Your Strengths</h2>
                </div>
              </Card.Header>
              <Card.Body>
                <ul className="space-y-3">
                  {progressData.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-600 mt-0.5">✓</span>
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>

            {/* Areas for Improvement */}
            <Card>
              <Card.Header>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  <h2 className="text-xl font-bold text-gray-900">Areas to Develop</h2>
                </div>
              </Card.Header>
              <Card.Body>
                <ul className="space-y-3">
                  {progressData.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-orange-600 mt-0.5">→</span>
                      <span className="text-gray-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>

          {/* Comparison with Peers */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Performance Comparison
              </h2>
            </Card.Header>
            <Card.Body>
              <p className="text-sm text-gray-600 mb-6">
                See how your performance compares to class, county, and national averages
              </p>

              <div className="space-y-4">
                {/* Your Average */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-blue-900">Your Average</span>
                      <Badge variant="blue" size="small">You</Badge>
                    </div>
                    <span className="text-lg font-bold text-blue-900">
                      {progressData.comparison.myAverage.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full"
                      style={{ width: `${(progressData.comparison.myAverage / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Class Average */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Class Average (Grade 11A)</span>
                    <span className="text-lg font-bold text-gray-900">
                      {progressData.comparison.classAverage.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gray-500 h-2 rounded-full"
                      style={{ width: `${(progressData.comparison.classAverage / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* County Average */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">County Average (Nairobi)</span>
                    <span className="text-lg font-bold text-gray-900">
                      {progressData.comparison.countyAverage.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: `${(progressData.comparison.countyAverage / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* National Average */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">National Average</span>
                    <span className="text-lg font-bold text-gray-900">
                      {progressData.comparison.nationalAverage.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gray-300 h-2 rounded-full"
                      style={{ width: `${(progressData.comparison.nationalAverage / 4) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-blue-900">
                  🎉 You're performing above the class, county, and national averages!
                </p>
                <p className="text-sm text-blue-800 mt-1">
                  Your average of {progressData.comparison.myAverage.toFixed(1)} places you in the top 28% of students nationwide.
                </p>
              </div>
            </Card.Body>
          </Card>

          {/* Achievements */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Achievements & Milestones
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {progressData.achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200"
                  >
                    <div className="text-4xl mb-2">{achievement.icon}</div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-xs text-gray-600">{achievement.date}</p>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button 
              variant="primary"
              onClick={() => navigate('/student/submit')}
            >
              ➕ Start New Project
            </Button>
            <Button 
              variant="secondary"
              onClick={() => navigate('/student/projects')}
            >
              📝 View All Projects
            </Button>
            <Button 
              variant="ghost"
              onClick={() => window.print()}
            >
              🖨️ Print Progress Report
            </Button>
          </div>

        </main>
      </div>
    </div>
  );
};

export default MyProgress;