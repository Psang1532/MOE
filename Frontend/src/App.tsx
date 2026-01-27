import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// ============================================================================
// PUBLIC PAGES
// ============================================================================
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import SignupPage from './pages/public/SignupPage';

// ============================================================================
// STUDENT PAGES
// ============================================================================
import StudentDashboard from './pages/student/Dashboard';
import ProjectDetail from './pages/student/ProjectDetail';
import MyProjects from './pages/student/MyProjects';
import NewSubmission from './pages/student/NewSubmission';
import MyProgress from './pages/student/MyProgress';

// ============================================================================
// TEACHER PAGES
// ============================================================================
import TeacherDashboard from './pages/teacher/Dashboard';
import PendingEvaluations from './pages/teacher/PendingEvaluations';
import EvaluationForm from './pages/teacher/EvaluationForm';
import MyEvaluations from './pages/teacher/MyEvaluations';
import StudentAnalytics from './pages/teacher/StudentAnalytics';

// ============================================================================
// MODERATOR PAGES
// ============================================================================
import ExecutiveDashboard from './pages/moderator/ExecutiveDashboard';
import NationalRankings from './pages/moderator/NationalRankings';
import CountyAudits from './pages/moderator/CountyAudits';
import PolicyReports from './pages/moderator/PolicyReports';

// ============================================================================
// DEMO/TESTING PAGES
// ============================================================================
import ComponentShowcase from './pages/ComponentShowcase';

/**
 * Main App Component with Complete Routing
 * 
 * ROUTE STRUCTURE:
 * - Public: Landing, Login, Signup (3)
 * - Student: Dashboard, Projects, Detail, Submit, Progress (5)
 * - Teacher: Dashboard, Pending, Evaluate, Evaluations, Analytics (5)
 * - Moderator: Dashboard, Rankings, Counties, Reports (4)
 * - Demo: Component Showcase (1)
 * 
 * TOTAL ROUTES: 18
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* ================================================================ */}
        {/* PUBLIC ROUTES - No authentication required                      */}
        {/* ================================================================ */}
        
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* ================================================================ */}
        {/* STUDENT ROUTES - Authenticated student users                    */}
        {/* ================================================================ */}
        
        {/* Student Dashboard - Overview with stats and quick actions */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        
        {/* My Projects - List view with filtering and search */}
        <Route path="/student/projects" element={<MyProjects />} />
        
        {/* Project Detail - Full 3-phase CBC project view */}
        <Route path="/student/projects/:projectId" element={<ProjectDetail />} />
        
        {/* New Submission - 5-step project submission wizard */}
        <Route path="/student/submit" element={<NewSubmission />} />
        
        {/* My Progress - Student analytics and performance tracking */}
        <Route path="/student/progress" element={<MyProgress />} />
        
        {/* ================================================================ */}
        {/* TEACHER ROUTES - Authenticated teacher users                    */}
        {/* ================================================================ */}
        
        {/* Teacher Dashboard - Overview with pending evaluations */}
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        
        {/* Pending Evaluations - Full list of projects awaiting review */}
        <Route path="/teacher/pending" element={<PendingEvaluations />} />
        
        {/* Evaluation Form - Rubric-based project scoring */}
        <Route path="/teacher/evaluate/:projectId" element={<EvaluationForm />} />
        
        {/* My Evaluations - History of completed evaluations */}
        <Route path="/teacher/evaluations" element={<MyEvaluations />} />
        
        {/* Student Analytics - Class performance overview */}
        <Route path="/teacher/students" element={<StudentAnalytics />} />
        
        {/* ================================================================ */}
        {/* MODERATOR ROUTES - KNEC/KICD/MOE Officials                      */}
        {/* ================================================================ */}
        
        {/* Executive Dashboard - National overview with charts */}
        <Route path="/moderator/dashboard" element={<ExecutiveDashboard />} />
        
        {/* National Rankings - School and student performance */}
        <Route path="/moderator/rankings" element={<NationalRankings />} />
        
        {/* County Audits - Regional drill-down analysis */}
        <Route path="/moderator/counties" element={<CountyAudits />} />
        
        {/* Policy Reports - Compliance and quality metrics */}
        <Route path="/moderator/reports" element={<PolicyReports />} />
        
        {/* ================================================================ */}
        {/* DEMO & TESTING ROUTES                                           */}
        {/* ================================================================ */}
        
        {/* Component Showcase - For testing and demonstrating components */}
        <Route path="/showcase" element={<ComponentShowcase />} />
        
        {/* ================================================================ */}
        {/* 404 - PAGE NOT FOUND                                            */}
        {/* ================================================================ */}
        
        <Route path="*" element={
          <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                404 - Page Not Found
              </h1>
              <p className="text-gray-600 mb-6">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <div className="flex gap-4 justify-center">
                <a 
                  href="/" 
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Go to Homepage
                </a>
                <a 
                  href="/login" 
                  className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Go to Login
                </a>
              </div>
            </div>
          </div>
        } />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
