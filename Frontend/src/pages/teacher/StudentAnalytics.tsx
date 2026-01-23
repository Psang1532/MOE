// src/pages/teacher/StudentAnalytics.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge, { PerformanceLevelBadge } from '../../components/common/Badge';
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
 * Student Performance Data
 */
const studentsData = [
  {
    id: 'student-001',
    name: 'Mary Wanjiku Kamau',
    admissionNumber: 'MOE/S/12345',
    grade: 11,
    projectsSubmitted: 5,
    projectsEvaluated: 3,
    averageScore: 3.6,
    performanceLevel: 'exceeds' as const,
    recentScore: 3.4,
    trend: 'up' as const,
  },
  {
    id: 'student-006',
    name: 'James Ochieng',
    admissionNumber: 'MOE/S/67890',
    grade: 11,
    projectsSubmitted: 4,
    projectsEvaluated: 4,
    averageScore: 3.4,
    performanceLevel: 'meets' as const,
    recentScore: 3.5,
    trend: 'up' as const,
  },
  {
    id: 'student-007',
    name: 'Grace Mwangi',
    admissionNumber: 'MOE/S/67891',
    grade: 12,
    projectsSubmitted: 6,
    projectsEvaluated: 6,
    averageScore: 3.8,
    performanceLevel: 'exceeds' as const,
    recentScore: 3.9,
    trend: 'up' as const,
  },
  {
    id: 'student-008',
    name: 'Sarah Njeri',
    admissionNumber: 'MOE/S/67892',
    grade: 11,
    projectsSubmitted: 3,
    projectsEvaluated: 3,
    averageScore: 3.2,
    performanceLevel: 'meets' as const,
    recentScore: 3.3,
    trend: 'up' as const,
  },
  {
    id: 'student-009',
    name: 'Peter Kimani',
    admissionNumber: 'MOE/S/67893',
    grade: 12,
    projectsSubmitted: 5,
    projectsEvaluated: 5,
    averageScore: 3.1,
    performanceLevel: 'meets' as const,
    recentScore: 3.0,
    trend: 'down' as const,
  },
  {
    id: 'student-010',
    name: 'Lucy Wambui',
    admissionNumber: 'MOE/S/67894',
    grade: 10,
    projectsSubmitted: 2,
    projectsEvaluated: 2,
    averageScore: 2.9,
    performanceLevel: 'approaches' as const,
    recentScore: 3.1,
    trend: 'up' as const,
  },
  {
    id: 'student-011',
    name: 'David Mutua',
    admissionNumber: 'MOE/S/67895',
    grade: 11,
    projectsSubmitted: 4,
    projectsEvaluated: 4,
    averageScore: 3.5,
    performanceLevel: 'exceeds' as const,
    recentScore: 3.7,
    trend: 'up' as const,
  },
  {
    id: 'student-012',
    name: 'Alice Chebet',
    admissionNumber: 'MOE/S/67896',
    grade: 10,
    projectsSubmitted: 3,
    projectsEvaluated: 2,
    averageScore: 2.8,
    performanceLevel: 'approaches' as const,
    recentScore: 2.9,
    trend: 'stable' as const,
  },
];

/**
 * Strand Performance Data
 */
const strandPerformance = [
  {
    strand: '3.1 Problem Identification',
    average: 3.4,
    highest: 4.0,
    lowest: 2.5,
  },
  {
    strand: '3.2 Data Collection',
    average: 3.1,
    highest: 3.5,
    lowest: 2.0,
  },
  {
    strand: '3.3 Implementation',
    average: 3.5,
    highest: 4.0,
    lowest: 2.5,
  },
  {
    strand: '3.4 Reflection',
    average: 3.2,
    highest: 4.0,
    lowest: 2.5,
  },
];

/**
 * Student Analytics Page Component
 */
const StudentAnalytics: React.FC = () => {
  const navigate = useNavigate();

  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');

  /**
   * Filter students by grade
   */
  const filteredStudents = selectedGrade === 'all' 
    ? studentsData 
    : studentsData.filter(s => s.grade === selectedGrade);

  /**
   * Calculate class statistics
   */
  const classStats = {
    totalStudents: filteredStudents.length,
    totalProjects: filteredStudents.reduce((acc, s) => acc + s.projectsEvaluated, 0),
    averageScore: (filteredStudents.reduce((acc, s) => acc + s.averageScore, 0) / filteredStudents.length).toFixed(1),
    exceeds: filteredStudents.filter(s => s.performanceLevel === 'exceeds').length,
    meets: filteredStudents.filter(s => s.performanceLevel === 'meets').length,
    approaches: filteredStudents.filter(s => s.performanceLevel === 'approaches').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockTeacher} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/teacher/students"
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
                  Student Analytics
                </h1>
                <p className="text-gray-600">
                  Track class performance and individual student progress
                </p>
              </div>

              {/* Grade Filter */}
              <div>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Grades</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
              </div>
            </div>
          </div>

          {/* Class Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-purple-600 text-3xl mb-2">👥</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {classStats.totalStudents}
                </div>
                <div className="text-sm text-gray-600">Students</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-blue-600 text-3xl mb-2">📝</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {classStats.totalProjects}
                </div>
                <div className="text-sm text-gray-600">Projects Evaluated</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-green-600 text-3xl mb-2">📊</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {classStats.averageScore}
                </div>
                <div className="text-sm text-gray-600">Class Average</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-yellow-600 text-3xl mb-2">⭐</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {classStats.exceeds}
                </div>
                <div className="text-sm text-gray-600">Exceeds</div>
              </div>
            </Card>
          </div>

          {/* Performance Distribution */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Performance Distribution
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {classStats.exceeds}
                  </div>
                  <div className="text-sm font-medium text-gray-700 mb-1">
                    Exceeds Expectations
                  </div>
                  <div className="text-xs text-gray-600">
                    {((classStats.exceeds / classStats.totalStudents) * 100).toFixed(0)}% of class
                  </div>
                </div>

                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {classStats.meets}
                  </div>
                  <div className="text-sm font-medium text-gray-700 mb-1">
                    Meets Expectations
                  </div>
                  <div className="text-xs text-gray-600">
                    {((classStats.meets / classStats.totalStudents) * 100).toFixed(0)}% of class
                  </div>
                </div>

                <div className="text-center p-6 bg-orange-50 rounded-lg">
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {classStats.approaches}
                  </div>
                  <div className="text-sm font-medium text-gray-700 mb-1">
                    Approaches Expectations
                  </div>
                  <div className="text-xs text-gray-600">
                    {((classStats.approaches / classStats.totalStudents) * 100).toFixed(0)}% of class
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Strand Performance */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Performance by CBC Strand
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                {strandPerformance.map((strand, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {strand.strand}
                      </span>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">
                          Avg: <span className="font-bold text-gray-900">{strand.average}</span>
                        </span>
                        <span className="text-gray-600">
                          High: <span className="font-bold text-green-600">{strand.highest}</span>
                        </span>
                        <span className="text-gray-600">
                          Low: <span className="font-bold text-red-600">{strand.lowest}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3 relative">
                      <div 
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${(strand.average / 4) * 100}%` }}
                      />
                      {/* Markers */}
                      <div className="absolute top-0 left-1/4 w-0.5 h-3 bg-gray-400"></div>
                      <div className="absolute top-0 left-1/2 w-0.5 h-3 bg-gray-400"></div>
                      <div className="absolute top-0 left-3/4 w-0.5 h-3 bg-gray-400"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1.0</span>
                      <span>2.0</span>
                      <span>3.0</span>
                      <span>4.0</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Individual Student Performance */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Individual Student Performance
              </h2>
            </Card.Header>
            <Card.Body>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Student
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Grade
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Projects
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Avg Score
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Recent
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Trend
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Level
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div>
                            <div className="font-medium text-gray-900">
                              {student.name}
                            </div>
                            <div className="text-xs text-gray-600">
                              {student.admissionNumber}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <Badge variant="gray" size="small">
                            Grade {student.grade}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm text-gray-900">
                            {student.projectsEvaluated}/{student.projectsSubmitted}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-lg font-bold text-gray-900">
                            {student.averageScore.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm text-gray-700">
                            {student.recentScore.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {student.trend === 'up' && (
                            <span className="text-green-600 text-xl">↗</span>
                          )}
                          {student.trend === 'down' && (
                            <span className="text-red-600 text-xl">↘</span>
                          )}
                          {student.trend === 'stable' && (
                            <span className="text-gray-600 text-xl">→</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <PerformanceLevelBadge level={student.performanceLevel} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>

          {/* Insights and Recommendations */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Top Performers */}
            <Card>
              <Card.Header>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  <h3 className="text-lg font-bold text-gray-900">Top Performers</h3>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="space-y-3">
                  {filteredStudents
                    .sort((a, b) => b.averageScore - a.averageScore)
                    .slice(0, 3)
                    .map((student, index) => (
                      <div 
                        key={student.id}
                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {student.name}
                            </div>
                            <div className="text-xs text-gray-600">
                              Grade {student.grade}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-600">
                            {student.averageScore.toFixed(1)}
                          </div>
                          <div className="text-xs text-gray-600">avg score</div>
                        </div>
                      </div>
                    ))}
                </div>
              </Card.Body>
            </Card>

            {/* Students Needing Support */}
            <Card>
              <Card.Header>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📌</span>
                  <h3 className="text-lg font-bold text-gray-900">Needs Support</h3>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="space-y-3">
                  {filteredStudents
                    .filter(s => s.performanceLevel === 'approaches')
                    .map((student) => (
                      <div 
                        key={student.id}
                        className="flex items-center justify-between p-3 bg-orange-50 rounded-lg"
                      >
                        <div>
                          <div className="font-semibold text-gray-900">
                            {student.name}
                          </div>
                          <div className="text-xs text-gray-600">
                            Grade {student.grade} • Avg: {student.averageScore.toFixed(1)}
                          </div>
                        </div>
                        <Button variant="ghost" size="small">
                          View Details →
                        </Button>
                      </div>
                    ))}
                  {filteredStudents.filter(s => s.performanceLevel === 'approaches').length === 0 && (
                    <p className="text-sm text-gray-600 text-center py-4">
                      No students currently need additional support
                    </p>
                  )}
                </div>
              </Card.Body>
            </Card>
          </div>

        </main>
      </div>
    </div>
  );
};

export default StudentAnalytics;