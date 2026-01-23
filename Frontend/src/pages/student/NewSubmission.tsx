import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Student } from '../../types/user.types';
import { ProjectType, ProjectCategory } from '../../types/project.types';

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
 * Form Steps
 */
type FormStep = 1 | 2 | 3 | 4 | 5;

/**
 * Form Data Interface
 */
interface FormData {
  // Step 1: Project Type
  projectType: ProjectType | null;
  
  // Step 2: Basic Information
  title: string;
  category: ProjectCategory | '';
  abstract: string;
  
  // Step 3: Problem Identification (Action Research) OR Business Idea (Social Enterprise)
  problemStatement: string;
  contextOfProblem: string;
  overallResearchQuestion: string;
  subQuestion1: string;
  subQuestion2: string;
  subQuestion3: string;
  
  // Stakeholders
  stakeholders: string[];
  
  // Step 4: Additional Details
  literatureReview: string;
  plannedActions: string;
  proposedDuration: string;
  
  // Files
  uploadedFiles: File[];
}

/**
 * Project Categories
 */
const CATEGORIES: { value: ProjectCategory; label: string; icon: string }[] = [
  { value: 'health', label: 'Health & Wellness', icon: '🏥' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'environment', label: 'Environment', icon: '🌱' },
  { value: 'water', label: 'Water & Sanitation', icon: '💧' },
  { value: 'agriculture', label: 'Agriculture', icon: '🌾' },
  { value: 'technology', label: 'Technology', icon: '💻' },
  { value: 'economic', label: 'Economic Development', icon: '💼' },
  { value: 'social', label: 'Social Welfare', icon: '🤝' },
  { value: 'infrastructure', label: 'Infrastructure', icon: '🏗️' },
  { value: 'governance', label: 'Governance', icon: '🏛️' },
];

/**
 * New Submission Page Component
 */
const NewSubmission: React.FC = () => {
  const navigate = useNavigate();

  // Current step
  const [currentStep, setCurrentStep] = useState<FormStep>(1);

  // Form data
  const [formData, setFormData] = useState<FormData>({
    projectType: null,
    title: '',
    category: '',
    abstract: '',
    problemStatement: '',
    contextOfProblem: '',
    overallResearchQuestion: '',
    subQuestion1: '',
    subQuestion2: '',
    subQuestion3: '',
    stakeholders: [''],
    literatureReview: '',
    plannedActions: '',
    proposedDuration: '',
    uploadedFiles: [],
  });

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  /**
   * Update form field
   */
  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  /**
   * Add stakeholder
   */
  const addStakeholder = () => {
    setFormData(prev => ({
      ...prev,
      stakeholders: [...prev.stakeholders, ''],
    }));
  };

  /**
   * Update stakeholder
   */
  const updateStakeholder = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      stakeholders: prev.stakeholders.map((s, i) => i === index ? value : s),
    }));
  };

  /**
   * Remove stakeholder
   */
  const removeStakeholder = (index: number) => {
    setFormData(prev => ({
      ...prev,
      stakeholders: prev.stakeholders.filter((_, i) => i !== index),
    }));
  };

  /**
   * Validate current step
   */
  const validateStep = (step: FormStep): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.projectType) {
          newErrors.projectType = 'Please select a project type';
        }
        break;

      case 2:
        if (!formData.title.trim()) {
          newErrors.title = 'Project title is required';
        }
        if (!formData.category) {
          newErrors.category = 'Please select a category';
        }
        if (!formData.abstract.trim()) {
          newErrors.abstract = 'Project abstract is required';
        } else if (formData.abstract.length < 50) {
          newErrors.abstract = 'Abstract should be at least 50 characters';
        }
        break;

      case 3:
        if (!formData.problemStatement.trim()) {
          newErrors.problemStatement = 'Problem statement is required';
        }
        if (!formData.overallResearchQuestion.trim()) {
          newErrors.overallResearchQuestion = 'Overall research question is required';
        }
        if (!formData.subQuestion1.trim()) {
          newErrors.subQuestion1 = 'At least one sub-question is required';
        }
        break;

      case 4:
        if (!formData.literatureReview.trim()) {
          newErrors.literatureReview = 'Literature review is required';
        }
        if (!formData.plannedActions.trim()) {
          newErrors.plannedActions = 'Planned actions are required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Go to next step
   */
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(5, prev + 1) as FormStep);
      window.scrollTo(0, 0);
    }
  };

  /**
   * Go to previous step
   */
  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(1, prev - 1) as FormStep);
    window.scrollTo(0, 0);
  };

  /**
   * Save as draft
   */
  const handleSaveDraft = () => {
    alert('Project saved as draft! You can continue editing later.');
    navigate('/student/projects');
  };

  /**
   * Submit project
   */
  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      alert('Project submitted successfully! Your teacher will be notified.');
      navigate('/student/projects');
    }
  };

  /**
   * Cancel submission
   */
  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      navigate('/student/projects');
    }
  };

  /**
   * Progress percentage
   */
  const progressPercentage = (currentStep / 5) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockStudent} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/student/submit"
          userGrade={mockStudent.grade}
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Page Header */}
          <div className="mb-8">
            <Button 
              variant="ghost" 
              size="small" 
              onClick={() => navigate('/student/projects')}
              className="mb-4"
            >
              ← Back to My Projects
            </Button>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              New Project Submission
            </h1>
            <p className="text-gray-600">
              {formData.projectType === 'action_research' 
                ? 'Create a new Action Research project (Strand 3.0)'
                : formData.projectType === 'social_enterprise'
                ? 'Create a new Social Enterprise project (Strand 4.0)'
                : 'Choose your project type to get started'}
            </p>
          </div>

          {/* Progress Indicator */}
          <Card className="mb-8">
            <Card.Body>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Step {currentStep} of 5
                  </span>
                  <span className="text-sm text-gray-600">
                    {progressPercentage.toFixed(0)}% Complete
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Step indicators */}
              <div className="flex items-center justify-between">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div 
                    key={step}
                    className={`flex items-center ${step < 5 ? 'flex-1' : ''}`}
                  >
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center
                      font-semibold text-sm transition-all
                      ${step < currentStep 
                        ? 'bg-green-600 text-white' 
                        : step === currentStep
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                      }
                    `}>
                      {step < currentStep ? '✓' : step}
                    </div>
                    {step < 5 && (
                      <div className={`
                        flex-1 h-1 mx-2
                        ${step < currentStep ? 'bg-green-600' : 'bg-gray-200'}
                      `} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step labels */}
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-600">Type</span>
                <span className="text-xs text-gray-600">Info</span>
                <span className="text-xs text-gray-600">Problem</span>
                <span className="text-xs text-gray-600">Details</span>
                <span className="text-xs text-gray-600">Review</span>
              </div>
            </Card.Body>
          </Card>

          {/* Form Steps */}
          <Card className="mb-8">
            <Card.Body>
              
              {/* STEP 1: Choose Project Type */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Step 1: Choose Project Type
                  </h2>

                  <p className="text-gray-700 mb-6">
                    Select the type of CBC project you want to create. Each type has different requirements and focuses.
                  </p>

                  {/* Action Research Option */}
                  <div 
                    onClick={() => updateField('projectType', 'action_research')}
                    className={`
                      border-2 rounded-lg p-6 cursor-pointer transition-all
                      ${formData.projectType === 'action_research'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                      }
                    `}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center
                        ${formData.projectType === 'action_research'
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                        }
                      `}>
                        {formData.projectType === 'action_research' && (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Action Research
                          </h3>
                          <Badge variant="blue" size="small">Strand 3.0</Badge>
                        </div>

                        <p className="text-gray-700 mb-3">
                          Investigate a community problem through systematic research, 
                          implement interventions, and reflect on outcomes.
                        </p>

                        <div className="bg-white rounded-lg p-4 space-y-2">
                          <p className="text-sm font-medium text-gray-900">Key Components:</p>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>✓ Problem identification and research questions</li>
                            <li>✓ Data collection and analysis</li>
                            <li>✓ Implementation of actions</li>
                            <li>✓ Reflection and evaluation</li>
                          </ul>
                        </div>

                        <p className="text-sm text-gray-600 mt-3">
                          <strong>Example:</strong> Water sanitation initiative, school nutrition program, 
                          literacy improvement project
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Enterprise Option */}
                  <div 
                    onClick={() => updateField('projectType', 'social_enterprise')}
                    className={`
                      border-2 rounded-lg p-6 cursor-pointer transition-all
                      ${formData.projectType === 'social_enterprise'
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                      }
                    `}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center
                        ${formData.projectType === 'social_enterprise'
                          ? 'border-green-600 bg-green-600'
                          : 'border-gray-300'
                        }
                      `}>
                        {formData.projectType === 'social_enterprise' && (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Social Enterprise
                          </h3>
                          <Badge variant="green" size="small">Strand 4.0</Badge>
                        </div>

                        <p className="text-gray-700 mb-3">
                          Develop a business solution that addresses a social or community problem 
                          while generating sustainable income.
                        </p>

                        <div className="bg-white rounded-lg p-4 space-y-2">
                          <p className="text-sm font-medium text-gray-900">Key Components:</p>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>✓ Business idea and market analysis</li>
                            <li>✓ Financial planning and budgeting</li>
                            <li>✓ Implementation and operations</li>
                            <li>✓ Social impact measurement</li>
                          </ul>
                        </div>

                        <p className="text-sm text-gray-600 mt-3">
                          <strong>Example:</strong> Youth employment training program, recycling business, 
                          digital literacy services
                        </p>
                      </div>
                    </div>
                  </div>

                  {errors.projectType && (
                    <p className="text-red-600 text-sm">{errors.projectType}</p>
                  )}
                </div>
              )}

              {/* STEP 2: Basic Information */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Step 2: Basic Information
                  </h2>

                  {/* Project Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      placeholder="e.g., Community Water Sanitation Initiative"
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.title ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    {errors.title && (
                      <p className="text-red-600 text-sm mt-1">{errors.title}</p>
                    )}
                    <p className="text-sm text-gray-600 mt-1">
                      Choose a clear, descriptive title for your project
                    </p>
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Category *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => updateField('category', cat.value)}
                          className={`
                            p-3 border-2 rounded-lg text-left transition-all
                            ${formData.category === cat.value
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300'
                            }
                          `}
                        >
                          <div className="text-2xl mb-1">{cat.icon}</div>
                          <div className="text-sm font-medium text-gray-900">
                            {cat.label}
                          </div>
                        </button>
                      ))}
                    </div>
                    {errors.category && (
                      <p className="text-red-600 text-sm mt-1">{errors.category}</p>
                    )}
                  </div>

                  {/* Abstract */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Abstract *
                    </label>
                    <textarea
                      value={formData.abstract}
                      onChange={(e) => updateField('abstract', e.target.value)}
                      rows={5}
                      placeholder="Provide a brief overview of your project (minimum 50 characters)..."
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.abstract ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    <div className="flex items-center justify-between mt-1">
                      <div>
                        {errors.abstract && (
                          <p className="text-red-600 text-sm">{errors.abstract}</p>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {formData.abstract.length} / 50 minimum characters
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Summarize what your project is about, the problem it addresses, and the expected impact
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 3: Problem Identification */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Step 3: Problem Identification
                  </h2>

                  {/* Problem Statement */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Problem Statement *
                    </label>
                    <textarea
                      value={formData.problemStatement}
                      onChange={(e) => updateField('problemStatement', e.target.value)}
                      rows={4}
                      placeholder="Clearly describe the problem or opportunity your project addresses..."
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.problemStatement ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    {errors.problemStatement && (
                      <p className="text-red-600 text-sm mt-1">{errors.problemStatement}</p>
                    )}
                  </div>

                  {/* Context */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Context of the Problem
                    </label>
                    <textarea
                      value={formData.contextOfProblem}
                      onChange={(e) => updateField('contextOfProblem', e.target.value)}
                      rows={3}
                      placeholder="Provide background information and context..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Research Question */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Overall Research Question *
                    </label>
                    <input
                      type="text"
                      value={formData.overallResearchQuestion}
                      onChange={(e) => updateField('overallResearchQuestion', e.target.value)}
                      placeholder="How can we...?"
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.overallResearchQuestion ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    {errors.overallResearchQuestion && (
                      <p className="text-red-600 text-sm mt-1">{errors.overallResearchQuestion}</p>
                    )}
                  </div>

                  {/* Sub-questions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sub-Questions
                    </label>
                    
                    <div className="space-y-3">
                      <div>
                        <input
                          type="text"
                          value={formData.subQuestion1}
                          onChange={(e) => updateField('subQuestion1', e.target.value)}
                          placeholder="Sub-question 1 *"
                          className={`
                            w-full px-4 py-2 border rounded-lg
                            focus:outline-none focus:ring-2 focus:ring-blue-500
                            ${errors.subQuestion1 ? 'border-red-500' : 'border-gray-300'}
                          `}
                        />
                        {errors.subQuestion1 && (
                          <p className="text-red-600 text-sm mt-1">{errors.subQuestion1}</p>
                        )}
                      </div>

                      <input
                        type="text"
                        value={formData.subQuestion2}
                        onChange={(e) => updateField('subQuestion2', e.target.value)}
                        placeholder="Sub-question 2 (optional)"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />

                      <input
                        type="text"
                        value={formData.subQuestion3}
                        onChange={(e) => updateField('subQuestion3', e.target.value)}
                        placeholder="Sub-question 3 (optional)"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Stakeholders */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stakeholders
                    </label>
                    <p className="text-sm text-gray-600 mb-3">
                      Who will be involved or affected by this project?
                    </p>

                    {formData.stakeholders.map((stakeholder, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={stakeholder}
                          onChange={(e) => updateStakeholder(index, e.target.value)}
                          placeholder={`Stakeholder ${index + 1}`}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {formData.stakeholders.length > 1 && (
                          <Button
                            variant="danger"
                            size="small"
                            onClick={() => removeStakeholder(index)}
                          >
                            ✕
                          </Button>
                        )}
                      </div>
                    ))}

                    <Button
                      variant="ghost"
                      size="small"
                      onClick={addStakeholder}
                    >
                      ➕ Add Stakeholder
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4: Additional Details */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Step 4: Additional Details
                  </h2>

                  {/* Literature Review */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Literature Review / Research *
                    </label>
                    <textarea
                      value={formData.literatureReview}
                      onChange={(e) => updateField('literatureReview', e.target.value)}
                      rows={5}
                      placeholder="What research or background information supports your project?"
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.literatureReview ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    {errors.literatureReview && (
                      <p className="text-red-600 text-sm mt-1">{errors.literatureReview}</p>
                    )}
                  </div>

                  {/* Planned Actions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Planned Actions *
                    </label>
                    <textarea
                      value={formData.plannedActions}
                      onChange={(e) => updateField('plannedActions', e.target.value)}
                      rows={5}
                      placeholder="What specific actions will you take to address the problem?"
                      className={`
                        w-full px-4 py-2 border rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${errors.plannedActions ? 'border-red-500' : 'border-gray-300'}
                      `}
                    />
                    {errors.plannedActions && (
                      <p className="text-red-600 text-sm mt-1">{errors.plannedActions}</p>
                    )}
                  </div>

                  {/* Proposed Duration */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Proposed Duration
                    </label>
                    <input
                      type="text"
                      value={formData.proposedDuration}
                      onChange={(e) => updateField('proposedDuration', e.target.value)}
                      placeholder="e.g., 6 months (September 2025 - February 2026)"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Supporting Documents (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <div className="text-4xl mb-2">📎</div>
                      <p className="text-gray-700 mb-2">
                        Drag and drop files here, or click to browse
                      </p>
                      <p className="text-sm text-gray-600 mb-4">
                        Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
                      </p>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button variant="secondary" size="small">
                          Choose Files
                        </Button>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: Review & Submit */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Step 5: Review & Submit
                  </h2>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-blue-900 font-medium mb-2">
                      📋 Review Your Project
                    </p>
                    <p className="text-blue-800 text-sm">
                      Please review all information before submitting. You can save as draft and return later if needed.
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="space-y-4">
                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Project Type</h3>
                      <p className="text-gray-700">
                        {formData.projectType === 'action_research' 
                          ? '🔵 Action Research (Strand 3.0)' 
                          : '🟢 Social Enterprise (Strand 4.0)'}
                      </p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Title</h3>
                      <p className="text-gray-700">{formData.title || 'Not provided'}</p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Category</h3>
                      <p className="text-gray-700">
                        {CATEGORIES.find(c => c.value === formData.category)?.label || 'Not selected'}
                      </p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Abstract</h3>
                      <p className="text-gray-700">{formData.abstract || 'Not provided'}</p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Research Question</h3>
                      <p className="text-gray-700">{formData.overallResearchQuestion || 'Not provided'}</p>
                    </div>

                    <div className="border-b pb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Stakeholders</h3>
                      <ul className="list-disc list-inside text-gray-700">
                        {formData.stakeholders.filter(s => s.trim()).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-900 font-medium mb-2">
                      ✓ Ready to Submit
                    </p>
                    <p className="text-green-800 text-sm">
                      Once submitted, your teacher will be notified and can begin evaluation. 
                      You can still edit the project until it's under review.
                    </p>
                  </div>
                </div>
              )}

            </Card.Body>

            {/* Form Actions */}
            <Card.Footer>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button variant="secondary" onClick={handleSaveDraft}>
                    💾 Save as Draft
                  </Button>
                </div>

                <div className="flex gap-2">
                  {currentStep > 1 && (
                    <Button variant="secondary" onClick={handlePrevious}>
                      ← Previous
                    </Button>
                  )}
                  
                  {currentStep < 5 ? (
                    <Button variant="primary" onClick={handleNext}>
                      Next →
                    </Button>
                  ) : (
                    <Button variant="success" onClick={handleSubmit}>
                      ✓ Submit Project
                    </Button>
                  )}
                </div>
              </div>
            </Card.Footer>
          </Card>

        </main>
      </div>
    </div>
  );
};

export default NewSubmission;