import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

/**
 * Landing Page Component
 * Public homepage for CBC Idea Bank platform
 */
const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-900 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">🏛️</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">MINISTRY OF EDUCATION</h1>
                <p className="text-xs text-yellow-600 font-semibold">IDEA BANK OVERSIGHT</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#rankings" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                NATIONAL RANKINGS
              </a>
              <a href="#analytics" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                ANALYTICS
              </a>
              <a href="#repository" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                REPOSITORY
              </a>
              <Button 
                variant="primary" 
                size="small"
                onClick={() => navigate('/login')}
              >
                PORTAL LOGIN
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div>
            <div className="mb-6">
              <Badge variant="gray" size="small">NATIONAL MONITORING FRAMEWORK</Badge>
            </div>

            <h1 className="text-5xl font-bold mb-4">
              <span className="text-gray-900">Innovation</span><br/>
              <span className="text-gray-900">Monitoring &</span><br/>
              <span className="text-yellow-600">National Oversight</span>
            </h1>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              The official Ministry of Education dashboard for monitoring educational research, 
              social enterprise development, and institutional performance across the CBC curriculum ecosystem.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-700 mb-8">
              <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">AUTHORIZED ACCESS ONLY</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary" 
                size="large"
                onClick={() => navigate('/signup')}
              >
                Student Registration →
              </Button>
              <Button 
                variant="secondary" 
                size="large"
                onClick={() => navigate('/login')}
              >
                Teacher Login
              </Button>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="flex items-center justify-center mb-6">
                <div className="text-6xl">👥</div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="flex-1 h-3 bg-gray-200 rounded"></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
                  <div className="flex-1 h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <div className="flex-1 h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Stat 1 */}
          <Card variant="elevated" padding="large">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 uppercase mb-2">
                National Submission Rate
              </h3>
              <div className="text-5xl font-bold text-gray-900 mb-2">
                94.2%
              </div>
              <Badge variant="green" size="small">
                ✓ ABOVE TARGET BASELINE
              </Badge>
            </div>
          </Card>

          {/* Stat 2 */}
          <Card variant="elevated" padding="large">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 uppercase mb-2">
                Enterprise Maturation
              </h3>
              <div className="text-5xl font-bold text-gray-900 mb-2">
                1,402
              </div>
              <Badge variant="blue" size="small">
                ↗ +8.4% YOY GROWTH
              </Badge>
            </div>
          </Card>

          {/* Stat 3 */}
          <Card variant="elevated" padding="large">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 uppercase mb-2">
                Research Compliance
              </h3>
              <div className="text-5xl font-bold text-gray-900 mb-2">
                100%
              </div>
              <Badge variant="amber" size="small">
                ⚠ QUALITY ASSURED
              </Badge>
            </div>
          </Card>
        </div>
      </section>

      {/* Strategic Pillars Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              STRATEGIC OVERSIGHT PILLARS
            </h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-4"></div>
            <p className="text-blue-100 text-lg max-w-3xl mx-auto">
              The Ministry framework for sustaining academic excellence and innovation 
              monitoring across all secondary institutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="bg-blue-800/50 backdrop-blur rounded-lg p-8 border border-blue-700">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-lg mb-6">
                <span className="text-3xl">🔗</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                DATA INTEGRATION
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Centralized repository for all student research data, enabling real-time 
                analytics and longitudinal study of educational outcomes.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-blue-800/50 backdrop-blur rounded-lg p-8 border border-blue-700">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-lg mb-6">
                <span className="text-3xl">⚙️</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                STANDARDIZATION
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Ensuring uniform evaluation standards and ethical research compliance 
                across all regions through automated monitoring tools.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-blue-800/50 backdrop-blur rounded-lg p-8 border border-blue-700">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-lg mb-6">
                <span className="text-3xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                PUBLIC SHOWCASE
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Vetted publication of national-scale innovations to stakeholders, 
                industry partners, and international education bodies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card variant="elevated">
          <Card.Body>
            <div className="text-center py-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready to Showcase Your Innovation?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of students across Kenya who are transforming communities 
                through Action Research and Social Enterprise projects.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  variant="primary" 
                  size="large"
                  onClick={() => navigate('/signup')}
                >
                  Register as Student →
                </Button>
                <Button 
                  variant="secondary" 
                  size="large"
                  onClick={() => navigate('/login')}
                >
                  Login to Portal
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            
            {/* Column 1 */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-blue-900">🏛️</span>
                </div>
                <div className="text-sm font-bold">
                  MINISTRY OF EDUCATION<br/>
                  <span className="text-yellow-500">IDEA BANK</span>
                </div>
              </div>
              <p className="text-sm text-gray-400">
                © 2024 National Oversight Commission. Institutional use only.
              </p>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="font-semibold mb-4">Regulatory</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Governance</a></li>
                <li><a href="#" className="hover:text-white">Ethics Policy</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="font-semibold mb-4">Admin</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Help Desk</a></li>
                <li><a href="#" className="hover:text-white">Reporting</a></li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Jogoo House, Harambee Ave</li>
                <li>Nairobi, Kenya</li>
                <li>support@ideabank.education.go.ke</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;