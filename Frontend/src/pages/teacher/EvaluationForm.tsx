import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
 * Mock Project Data (the one being evaluated)
 */
const mockProject = {
  id: 'proj-006',
  title: 'Renewable Energy Solutions for Rural Schools',
  studentName: 'James Ochieng',
  studentId: 'student-006',
  admissionNumber: 'MOE/S/67890',
  grade: 11,
  type: 'action_research' as const,
  category: 'environment',
  submittedAt: new Date('2026-01-18'),
  abstract: 'This Action Research project explores the implementation of solar panel systems in rural schools in Siaya County. Through community engagement and technical training, we aim to provide reliable electricity access to 5 schools, enabling evening study programs and digital learning opportunities.',
};

/**
 * CBC Rubric Strands for Action Research (Strand 3.0)
 */
const rubricStrands = [
  {
    code: '3.1',
    name: 'Problem Identification & Research Design',
    description: 'Clear problem statement, well-formulated research questions, appropriate methodology',
    criteria: [
      'Problem clearly identified and contextualized',
      'Research questions are specific and measurable',
      'Methodology appropriate for the problem',
      'Ethical considerations addressed',
    ],
  },
  {
    code: '3.2',
    name: 'Data Collection & Analysis',
    description: 'Systematic data collection, appropriate analysis methods, valid conclusions',
    criteria: [
      'Multiple data sources used effectively',
      'Data collection methods clearly documented',
      'Analysis is thorough and appropriate',
      'Findings are clearly presented',
    ],
  },
  {
    code: '3.3',
    name: 'Implementation & Action',
    description: 'Planned actions executed, community engagement, evidence of impact',
    criteria: [
      'Actions implemented as planned',
      'Community participation evident',
      'Evidence of tangible outcomes',
      'Documentation of process is comprehensive',
    ],
  },
  {
    code: '3.4',
    name: 'Reflection & Communication',
    description: 'Critical reflection on outcomes, clear communication, lessons learned',
    criteria: [
      'Deep reflection on outcomes and process',
      'CBC values clearly demonstrated',
      'Communication is clear and well-structured',
      'Recommendations for future action',
    ],
  },
];

/**
 * Performance Level Descriptors
 */
const performanceLevels = {
  4: { level: 'exceeds' as PerformanceLevel, label: 'Exceeds Expectations', color: 'green', description: 'Exceptional work showing mastery' },
  3: { level: 'meets' as PerformanceLevel, label: 'Meets Expectations', color: 'blue', description: 'Solid work meeting all requirements' },
  2: { level: 'approaches' as PerformanceLevel, label: 'Approaches Expectations', color: 'orange', description: 'Adequate work with room for growth' },
  1: { level: 'below' as PerformanceLevel, label: 'Below Expectations', color: 'red', description: 'Work needs significant improvement' },
};

/**
 * Strand Score Interface
 */
interface StrandScore {
  strandCode: string;
  score: number;
  feedback: string;
}

/**
 * Evaluation Form Component
 */
const EvaluationForm: React.FC = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  // Form state
  const [strandScores, setStrandScores] = useState<StrandScore[]>(
    rubricStrands.map(strand => ({
      strandCode: strand.code,
      score: 0,
      feedback: '',
    }))
  );

  const [overallFeedback, setOverallFeedback] = useState({
    strengths: '',
    improvements: '',
    comments: '',
    recommendations: '',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Calculate overall score
   */
  const calculateOverallScore = (): number => {
    const validScores = strandScores.filter(s => s.score > 0);
    if (validScores.length === 0) return 0;
    const sum = validScores.reduce((acc, s) => acc + s.score, 0);
    return sum / validScores.length;
  };

  /**
   * Get performance level based on score
   */
  const getPerformanceLevel = (score: number): PerformanceLevel => {
    if (score >= 3.5) return 'exceeds';
    if (score >= 2.5) return 'meets';
    if (score >= 1.5) return 'approaches';
    return 'below';
  };

  const overallScore = calculateOverallScore();
  const performanceLevel = getPerformanceLevel(overallScore);

  /**
   * Update strand score
   */
  const updateStrandScore = (strandCode: string, score: number) => {
    setStrandScores(prev =>
      prev.map(s =>
        s.strandCode === strandCode ? { ...s, score } : s
      )
    );
  };

  /**
   * Update strand feedback
   */
  const updateStrandFeedback = (strandCode: string, feedback: string) => {
    setStrandScores(prev =>
      prev.map(s =>
        s.strandCode === strandCode ? { ...s, feedback } : s
      )
    );
  };

  /**
   * Validate form
   */
  const validateForm = (): boolean => {
    // Check all strands have scores
    const allScored = strandScores.every(s => s.score > 0);
    if (!allScored) {
      alert('Please score all strands before submitting.');
      return false;
    }

    // Check overall feedback
    if (!overallFeedback.strengths.trim()) {
      alert('Please provide feedback on strengths.');
      return false;
    }

    if (!overallFeedback.improvements.trim()) {
      alert('Please provide feedback on areas for improvement.');
      return false;
    }

    return true;
  };

  /**
   * Save as draft
   */
  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Evaluation saved as draft. You can continue later.');
    }, 1000);
  };

  /**
   * Submit evaluation
   */
  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert(`Evaluation submitted successfully!\n\nOverall Score: ${overallScore.toFixed(1)}/4.0\nPerformance Level: ${performanceLevel.toUpperCase()}\n\nStudent will be notified.`);
      navigate('/teacher/dashboard');
    }, 1500);
  };

  /**
   * Cancel evaluation
   */
  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      navigate('/teacher/dashboard');
    }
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
                  Project Evaluation
                </h1>
                <p className="text-gray-600">
                  Score and provide feedback on student project
                </p>
              </div>

              {/* Live Score Display */}
              {overallScore > 0 && (
                <div className="bg-white border-2 border-blue-600 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Overall Score</div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {overallScore.toFixed(1)}/4.0
                  </div>
                  <PerformanceLevelBadge level={performanceLevel} />
                </div>
              )}
            </div>
          </div>

          {/* Project Information */}
          <Card className="mb-8" variant="elevated">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">Project Information</h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                
                {/* Badges */}
                <div className="flex gap-2">
                  <ProjectTypeBadge type={mockProject.type} />
                  <GradeBadge grade={mockProject.grade as 10 | 11 | 12} />
                  <Badge variant="teal">{mockProject.category}</Badge>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {mockProject.title}
                  </h3>
                </div>

                {/* Metadata */}
                <div className="flex gap-6 text-sm text-gray-600">
                  <span>👤 {mockProject.studentName}</span>
                  <span>🆔 {mockProject.admissionNumber}</span>
                  <span>📅 Submitted: {mockProject.submittedAt.toLocaleDateString('en-GB')}</span>
                </div>

                {/* Abstract */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-2">Project Abstract:</p>
                  <p className="text-gray-700">{mockProject.abstract}</p>
                </div>

                {/* View Full Project Button */}
                <Button 
                  variant="ghost" 
                  size="small"
                  onClick={() => window.open(`/student/projects/${projectId}`, '_blank')}
                >
                  📄 View Full Project Details →
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Rubric Scoring */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">CBC Rubric Scoring</h2>
              <p className="text-sm text-gray-600 mt-1">
                Score each strand from 1-4 based on the rubric criteria
              </p>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {rubricStrands.map((strand, index) => {
                  const strandScore = strandScores.find(s => s.strandCode === strand.code);
                  const score = strandScore?.score || 0;

                  return (
                    <div key={strand.code} className="border border-gray-200 rounded-lg p-6">
                      
                      {/* Strand Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="blue" size="small">{strand.code}</Badge>
                            <h3 className="text-lg font-bold text-gray-900">
                              {strand.name}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">
                            {strand.description}
                          </p>
                          
                          {/* Criteria */}
                          <div className="bg-blue-50 p-3 rounded">
                            <p className="text-xs font-semibold text-blue-900 mb-2">
                              Assessment Criteria:
                            </p>
                            <ul className="text-xs text-blue-800 space-y-1">
                              {strand.criteria.map((criterion, i) => (
                                <li key={i}>• {criterion}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Current Score Display */}
                        {score > 0 && (
                          <div className="ml-6 text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-1">
                              {score.toFixed(1)}
                            </div>
                            <div className="text-xs text-gray-600">/ 4.0</div>
                          </div>
                        )}
                      </div>

                      {/* Score Buttons */}
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-3">Select Score:</p>
                        <div className="grid grid-cols-4 gap-3">
                          {[1, 2, 3, 4].map((scoreValue) => {
                            const level = performanceLevels[scoreValue as 1 | 2 | 3 | 4];
                            const isSelected = score === scoreValue;
                            
                            return (
                              <button
                                key={scoreValue}
                                onClick={() => updateStrandScore(strand.code, scoreValue)}
                                className={`
                                  p-4 rounded-lg border-2 transition-all text-left
                                  ${isSelected
                                    ? level.color === 'green' ? 'border-green-600 bg-green-50' :
                                      level.color === 'blue' ? 'border-blue-600 bg-blue-50' :
                                      level.color === 'orange' ? 'border-orange-600 bg-orange-50' :
                                      'border-red-600 bg-red-50'
                                    : 'border-gray-300 hover:border-gray-400 bg-white'
                                  }
                                `}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`
                                    text-2xl font-bold
                                    ${isSelected
                                      ? level.color === 'green' ? 'text-green-600' :
                                        level.color === 'blue' ? 'text-blue-600' :
                                        level.color === 'orange' ? 'text-orange-600' :
                                        'text-red-600'
                                      : 'text-gray-600'
                                    }
                                  `}>
                                    {scoreValue}
                                  </span>
                                  {isSelected && (
                                    <span className="text-xl">✓</span>
                                  )}
                                </div>
                                <p className={`
                                  text-xs font-semibold mb-1
                                  ${isSelected
                                    ? level.color === 'green' ? 'text-green-900' :
                                      level.color === 'blue' ? 'text-blue-900' :
                                      level.color === 'orange' ? 'text-orange-900' :
                                      'text-red-900'
                                    : 'text-gray-700'
                                  }
                                `}>
                                  {level.label}
                                </p>
                                <p className={`
                                  text-xs
                                  ${isSelected
                                    ? level.color === 'green' ? 'text-green-800' :
                                      level.color === 'blue' ? 'text-blue-800' :
                                      level.color === 'orange' ? 'text-orange-800' :
                                      'text-red-800'
                                    : 'text-gray-600'
                                  }
                                `}>
                                  {level.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Strand-Specific Feedback */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Feedback for this strand:
                        </label>
                        <textarea
                          value={strandScore?.feedback || ''}
                          onChange={(e) => updateStrandFeedback(strand.code, e.target.value)}
                          rows={3}
                          placeholder="Provide specific feedback on this strand..."
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>

          {/* Overall Feedback */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">Overall Feedback</h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-6">
                
                {/* Strengths */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Strengths *
                  </label>
                  <textarea
                    value={overallFeedback.strengths}
                    onChange={(e) => setOverallFeedback(prev => ({ ...prev, strengths: e.target.value }))}
                    rows={4}
                    placeholder="What did the student do particularly well?"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Areas for Improvement */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Areas for Improvement *
                  </label>
                  <textarea
                    value={overallFeedback.improvements}
                    onChange={(e) => setOverallFeedback(prev => ({ ...prev, improvements: e.target.value }))}
                    rows={4}
                    placeholder="What could be improved in future projects?"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Detailed Comments */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Detailed Comments
                  </label>
                  <textarea
                    value={overallFeedback.comments}
                    onChange={(e) => setOverallFeedback(prev => ({ ...prev, comments: e.target.value }))}
                    rows={4}
                    placeholder="Additional comments on the project..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Recommendations */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recommendations for Next Steps
                  </label>
                  <textarea
                    value={overallFeedback.recommendations}
                    onChange={(e) => setOverallFeedback(prev => ({ ...prev, recommendations: e.target.value }))}
                    rows={4}
                    placeholder="Suggestions for continued learning or follow-up actions..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Summary and Actions */}
          <Card variant="elevated" className="mb-8">
            <Card.Body>
              <div className="flex items-center justify-between">
                
                {/* Summary */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Evaluation Summary
                  </h3>
                  {overallScore > 0 ? (
                    <div className="space-y-1 text-sm text-gray-700">
                      <p>📊 Overall Score: <span className="font-bold text-blue-600">{overallScore.toFixed(1)}/4.0</span></p>
                      <p>🎯 Performance Level: <PerformanceLevelBadge level={performanceLevel} /></p>
                      <p>✓ Strands Scored: {strandScores.filter(s => s.score > 0).length}/4</p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-600">
                      Score all strands to see overall performance
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    variant="ghost"
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="secondary"
                    onClick={handleSaveDraft}
                    loading={isSaving}
                  >
                    💾 Save Draft
                  </Button>
                  <Button 
                    variant="success"
                    onClick={handleSubmit}
                    loading={isSubmitting}
                  >
                    ✓ Submit Evaluation
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>

        </main>
      </div>
    </div>
  );
};

export default EvaluationForm;