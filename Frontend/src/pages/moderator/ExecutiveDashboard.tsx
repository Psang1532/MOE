import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Moderator } from '../../types/user.types';

/**
 * Mock Moderator Data
 */
const mockModerator: Moderator = {
  id: 'moderator-001',
  email: 'james.odhiambo@education.go.ke',
  role: 'moderator',
  name: 'Dr. James Odhiambo',
  employeeNumber: 'MOE/MOD/001',
  schoolId: 'national',
  schoolName: 'Ministry of Education',
  county: 'National',
  level: 'national',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2026-01-20'),
};

/**
 * National Submission Trends Data (Monthly)
 */
const submissionTrendsData = [
  { month: 'JAN', projects: 1250 },
  { month: 'FEB', projects: 1420 },
  { month: 'MAR', projects: 1680 },
  { month: 'APR', projects: 2150 },
  { month: 'MAY', projects: 2890 },
  { month: 'JUN', projects: 2560 },
  { month: 'JUL', projects: 2180 },
  { month: 'AUG', projects: 1590 },
];

/**
 * Project Type Distribution Data
 */
const projectTypeData = [
  { name: 'Action Research', value: 10690, percentage: 68, color: '#1e40af' },
  { name: 'Social Enterprise', value: 5030, percentage: 32, color: '#10b981' },
];

/**
 * Regional Breakdown Data
 */
const regionalData = [
  { county: 'Nairobi', projects: 3421, percentage: 21.7 },
  { county: 'Kiambu', projects: 2890, percentage: 18.4 },
  { county: 'Mombasa', projects: 2105, percentage: 13.4 },
  { county: 'Kisumu', projects: 1980, percentage: 12.6 },
  { county: 'Nakuru', projects: 1750, percentage: 11.1 },
];

/**
 * Critical Action Items
 */
const criticalItems = [
  {
    id: 1,
    type: 'warning',
    title: 'Turkana County Reporting Delay',
    description: 'Review completion currently at 67.2%',
    priority: 'high',
  },
  {
    id: 2,
    type: 'success',
    title: 'National Ranking Audit',
    description: 'Top 100 students is now 100% verified',
    priority: 'medium',
  },
];

/**
 * Executive Dashboard Component
 */
const ExecutiveDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('2024');

  /**
   * Custom tooltip for charts
   */
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-900">
            {payload[0].payload.month}
          </p>
          <p className="text-sm text-blue-600">
            Projects: <span className="font-bold">{payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockModerator} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/moderator/dashboard"
          userGrade={0}
          userRole="moderator"
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <Badge variant="blue" size="small" className="mb-2">
                  SYSTEM OVERVIEW
                </Badge>
                <h1 className="text-4xl font-black text-gray-900 mb-2">
                  Executive Data Dashboard
                </h1>
                <p className="text-gray-600">
                  Real-time performance indicators for CBC student innovation projects nationwide
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Updated: {new Date().toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>

              <div className="flex gap-3">
                <div className="px-4 py-2 bg-white border border-gray-300 rounded-lg">
                  <span className="text-sm text-gray-600">📅 Academic Year</span>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="ml-2 text-sm font-semibold text-gray-900 bg-transparent border-none focus:outline-none"
                  >
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                  </select>
                </div>
                <Button variant="primary" size="small">
                  📄 Full Audit Report
                </Button>
              </div>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Total Students */}
            <Card variant="elevated" padding="large">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Total Students Registered
                  </p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-black text-gray-900">48,295</h2>
                    <Badge variant="green" size="small">↑ 8.4%</Badge>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Across 12,400+ schools</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-2xl">👥</span>
                </div>
              </div>
            </Card>

            {/* Total Projects */}
            <Card variant="elevated" padding="large">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Total Projects Submitted
                  </p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-black text-gray-900">15,720</h2>
                    <Badge variant="green" size="small">↑ 12.1%</Badge>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Target: 20,000 by year-end</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-2xl">📝</span>
                </div>
              </div>
            </Card>

            {/* Review Completion */}
            <Card variant="elevated" padding="large">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Review Completion Rate
                  </p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-black text-gray-900">94.8%</h2>
                    <Badge variant="blue" size="small">Stable</Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '94.8%' }}></div>
                  </div>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
              </div>
            </Card>

            {/* Top County */}
            <Card variant="elevated" padding="large">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Top Performing County
                  </p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-4xl font-black text-gray-900">Nairobi</h2>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    92.4 Avg • Kiambu following at 91.8
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            
            {/* National Submission Trends */}
            <Card className="lg:col-span-2">
              <Card.Header>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      National Submission Trends
                    </h3>
                    <p className="text-sm text-gray-600">
                      Project growth over the academic year 2024
                    </p>
                  </div>
                  <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Monthly View</option>
                    <option>Weekly View</option>
                    <option>Quarterly View</option>
                  </select>
                </div>
              </Card.Header>
              <Card.Body>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={submissionTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#d1d5db' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#d1d5db' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="projects" 
                      fill="#1e40af"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>

            {/* Project Type Distribution */}
            <Card>
              <Card.Header>
                <h3 className="text-xl font-bold text-gray-900">
                  Project Type Distribution
                </h3>
              </Card.Header>
              <Card.Body>
                <div className="flex flex-col items-center">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={projectTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {projectTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-gray-900">15.7k</div>
                    <div className="text-sm text-gray-600">TOTAL</div>
                  </div>

                  <div className="w-full space-y-2">
                    {projectTypeData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="text-sm text-gray-700">{item.name}</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>

          {/* Regional Breakdown & Critical Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Regional Breakdown */}
            <Card className="lg:col-span-2">
              <Card.Header>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    Regional Breakdown
                  </h3>
                  <Button 
                    variant="ghost" 
                    size="small"
                    onClick={() => navigate('/moderator/counties')}
                  >
                    View All Counties →
                  </Button>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="space-y-4">
                  {regionalData.map((region, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-gray-900 w-24">
                            {region.county.toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-gray-600">
                          {region.projects.toLocaleString()} PROJECTS
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-blue-900 h-3 rounded-full transition-all"
                          style={{ width: `${region.percentage * 4.5}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>

            {/* Critical Action Items */}
            <Card className="bg-blue-900 text-white">
              <Card.Header>
                <h3 className="text-xl font-bold text-white">
                  Critical Action Items
                </h3>
              </Card.Header>
              <Card.Body>
                <div className="space-y-4 mb-6">
                  {criticalItems.map((item) => (
                    <div 
                      key={item.id}
                      className="p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 ${
                          item.type === 'warning' ? 'text-yellow-400' : 'text-green-400'
                        }`}>
                          {item.type === 'warning' ? '⚠️' : '✓'}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white mb-1">
                            {item.title}
                          </h4>
                          <p className="text-sm text-blue-100">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="secondary" 
                  fullWidth
                  onClick={() => alert('System audit logs - Coming soon!')}
                >
                  System Audit Logs
                </Button>
              </Card.Body>
            </Card>
          </div>

        </main>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;