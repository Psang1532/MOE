import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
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
 * Mock Student Data
 */
interface StudentForTemplate {
  id: string;
  name: string;
  admissionNumber: string;
  grade: number;
  schoolName: string;
  county: string;
}

const MOCK_STUDENTS: StudentForTemplate[] = [
  {
    id: 'student-001',
    name: 'Mary Wanjiku Kamau',
    admissionNumber: 'MOE/S/12345',
    grade: 11,
    schoolName: 'ABC Secondary School',
    county: 'Nairobi',
  },
  {
    id: 'student-002',
    name: 'James Ochieng',
    admissionNumber: 'MOE/S/67890',
    grade: 11,
    schoolName: 'ABC Secondary School',
    county: 'Nairobi',
  },
  {
    id: 'student-003',
    name: 'Grace Mwangi',
    admissionNumber: 'MOE/S/67891',
    grade: 12,
    schoolName: 'ABC Secondary School',
    county: 'Nairobi',
  },
  {
    id: 'student-004',
    name: 'Sarah Njeri',
    admissionNumber: 'MOE/S/67892',
    grade: 11,
    schoolName: 'ABC Secondary School',
    county: 'Nairobi',
  },
  {
    id: 'student-005',
    name: 'David Kipchoge',
    admissionNumber: 'MOE/S/67893',
    grade: 10,
    schoolName: 'ABC Secondary School',
    county: 'Nairobi',
  },
];

/**
 * Download Templates Page
 * Allows teachers to download submission templates for their students
 */
const DownloadTemplatesPage: React.FC = () => {
  const navigate = useNavigate();
  const [students] = useState<StudentForTemplate[]>(MOCK_STUDENTS);
  const [loadingStudent, setLoadingStudent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Download Social Enterprise template
   */
  const handleDownloadSETemplate = async (studentId: string, studentName: string, admissionNumber: string) => {
    try {
      setLoadingStudent(studentId);
      setError(null);

      // Call backend API
      const response = await fetch(
        `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/templates/social-enterprise/${studentId}?teacher_id=${mockTeacher.id}`,
        {
          method: 'GET',
          headers: {
            'Accept': 'application/pdf',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to download template: ${response.statusText}`);
      }

      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SE_Template_${admissionNumber}_${studentName.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download template');
      console.error('Template download error:', err);
    } finally {
      setLoadingStudent(null);
    }
  };

  /**
   * Download Action Research Phase 1 template
   */
  const handleDownloadARPhase1Template = async (studentId: string, studentName: string, admissionNumber: string) => {
    // TODO: Implement when Phase 1 template is ready
    alert('Action Research Phase 1 template coming soon!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockTeacher} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/teacher/templates"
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
              Download Submission Templates
            </h1>
            <p className="text-gray-600">
              Download printable submission templates for your students. 
              These templates can be filled manually and submitted later.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Info Box */}
          <Card className="mb-8 bg-blue-50 border border-blue-200">
            <Card.Body>
              <div className="flex gap-4">
                <div className="text-2xl">ℹ️</div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">
                    Template Information
                  </h3>
                  <p className="text-blue-800 text-sm">
                    Each template is personalized with the student's information and includes a unique reference number 
                    for tracking. Students can print these templates, fill them manually, and submit them to their teacher 
                    for scanning and record-keeping.
                  </p>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Students Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {students.length} Students
            </h2>

            {students.map((student) => (
              <Card key={student.id} hoverable={false}>
                <Card.Body>
                  <div className="flex items-center justify-between gap-6">
                    
                    {/* Student Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {student.name}
                        </h3>
                        <Badge variant="blue" size="small">
                          Grade {student.grade}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Admission Number:</span> {student.admissionNumber}
                        </div>
                        <div>
                          <span className="font-medium">School:</span> {student.schoolName}
                        </div>
                        <div>
                          <span className="font-medium">County:</span> {student.county}
                        </div>
                      </div>
                    </div>

                    {/* Download Buttons */}
                    <div className="flex gap-3">
                      {/* Social Enterprise */}
                      <button
                        onClick={() => handleDownloadSETemplate(student.id, student.name, student.admissionNumber)}
                        disabled={loadingStudent === student.id}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors flex items-center gap-2 text-sm font-medium"
                      >
                        {loadingStudent === student.id ? (
                          <>
                            <span className="animate-spin">⏳</span>
                            Generating...
                          </>
                        ) : (
                          <>
                            📥 SE Template
                          </>
                        )}
                      </button>

                      {/* Action Research Phase 1 */}
                      <button
                        onClick={() => handleDownloadARPhase1Template(student.id, student.name, student.admissionNumber)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center gap-2 text-sm font-medium opacity-50 cursor-not-allowed"
                        disabled
                        title="Coming soon"
                      >
                        📥 AR P1 (Coming)
                      </button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>

          {/* Footer Info */}
          <Card className="mt-12 bg-gray-100">
            <Card.Body>
              <h3 className="font-semibold text-gray-900 mb-2">📝 Template Details</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>✅ Each template is pre-filled with student information</li>
                <li>✅ Includes a unique reference number for tracking</li>
                <li>✅ A4 portrait format optimized for printing</li>
                <li>✅ Students can fill manually and return for OCR processing</li>
                <li>✅ Template version 1.0 - Latest format</li>
              </ul>
            </Card.Body>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default DownloadTemplatesPage;
