// src/pages/moderator/PolicyReports.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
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
 * Compliance Data by County
 */
const complianceData = [
  { county: 'Nairobi', compliant: 240, partial: 4, nonCompliant: 1 },
  { county: 'Kiambu', compliant: 193, partial: 4, nonCompliant: 1 },
  { county: 'Mombasa', compliant: 148, partial: 6, nonCompliant: 2 },
  { county: 'Kisumu', compliant: 136, partial: 5, nonCompliant: 2 },
  { county: 'Nakuru', compliant: 127, partial: 5, nonCompliant: 2 },
  { county: 'Turkana', compliant: 58, partial: 12, nonCompliant: 8 },
];

/**
 * Rubric Strand Performance (System-wide)
 */
const rubricStrandData = [
  { strand: '3.1 Problem ID', avgScore: 3.4, maxScore: 4 },
  { strand: '3.2 Data Collection', avgScore: 3.1, maxScore: 4 },
  { strand: '3.3 Implementation', avgScore: 3.5, maxScore: 4 },
  { strand: '3.4 Reflection', avgScore: 3.2, maxScore: 4 },
];

/**
 * Quality Distribution
 */
const qualityDistribution = [
  { level: 'Exceeds', count: 4280, percentage: 27, color: '#10b981' },
  { level: 'Meets', count: 8640, percentage: 55, color: '#3b82f6' },
  { level: 'Approaches', count: 2376, percentage: 15, color: '#f59e0b' },
  { level: 'Below', count: 424, percentage: 3, color: '#ef4444' },
];

/**
 * System Health Metrics
 */
const systemHealthData = [
  { metric: 'System Uptime', value: 99.8, target: 99.5 },
  { metric: 'Data Integrity', value: 99.9, target: 99.0 },
  { metric: 'User Activity', value: 94.2, target: 90.0 },
  { metric: 'Response Time', value: 97.5, target: 95.0 },
  { metric: 'Error Rate', value: 99.2, target: 98.0 },
];

/**
 * CBC Values Radar Data
 */
const cbcValuesData = [
  { value: 'Citizenship', score: 3.4 },
  { value: 'Responsibility', score: 3.6 },
  { value: 'Integrity', score: 3.3 },
  { value: 'Respect', score: 3.5 },
  { value: 'Unity', score: 3.2 },
  { value: 'Peace', score: 3.4 },
];

/**
 * Policy Reports Page Component
 */
const PolicyReports: React.FC = () => {
  const navigate = useNavigate();

  const [reportType, setReportType] = useState<'compliance' | 'quality' | 'system' | 'trends'>('compliance');

  /**
   * Calculate compliance summary
   */
  const totalSchools = complianceData.reduce((acc, c) => acc + c.compliant + c.partial + c.nonCompliant, 0);
  const compliant = complianceData.reduce((acc, c) => acc + c.compliant, 0);
  const partial = complianceData.reduce((acc, c) => acc + c.partial, 0);
  const nonCompliant = complianceData.reduce((acc, c) => acc + c.nonCompliant, 0);
  const compliantPercentage = ((compliant / totalSchools) * 100).toFixed(1);

  const complianceSummary = {
    totalSchools,
    compliant,
    partial,
    nonCompliant,
    compliantPercentage,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockModerator} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/moderator/reports"
          userGrade={0}
          userRole="moderator"
        />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          
          {/* Page Header */}
          <div className="mb-8">
            <Button 
              variant="ghost" 
              size="small" 
              onClick={() => navigate('/moderator/dashboard')}
              className="mb-4"
            >
              ← Back to Dashboard
            </Button>

            <div className="flex items-center justify-between">
              <div>
                <Badge variant="blue" size="small" className="mb-2">
                  POLICY & QUALITY ASSURANCE
                </Badge>
                <h1 className="text-4xl font-black text-gray-900 mb-2">
                  Policy Reports
                </h1>
                <p className="text-gray-600">
                  System-wide compliance, quality metrics, and trend analysis
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="secondary" size="small">
                  📊 Export Full Report
                </Button>
                <Button variant="primary" size="small">
                  📧 Email to Stakeholders
                </Button>
              </div>
            </div>
          </div>

          {/* Report Type Selector */}
          <div className="mb-6">
            <div className="inline-flex bg-white border border-gray-300 rounded-lg p-1">
              <button
                onClick={() => setReportType('compliance')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${reportType === 'compliance'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                ⚖️ Compliance Report
              </button>
              <button
                onClick={() => setReportType('quality')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${reportType === 'quality'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                ✓ Quality Assurance
              </button>
              <button
                onClick={() => setReportType('system')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${reportType === 'system'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                🖥️ System Health
              </button>
              <button
                onClick={() => setReportType('trends')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${reportType === 'trends'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                📈 Trend Analysis
              </button>
            </div>
          </div>

          {/* COMPLIANCE REPORT */}
          {reportType === 'compliance' && (
            <>
              {/* Compliance Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🏫</div>
                    <div className="text-3xl font-bold text-gray-900">{complianceSummary.totalSchools}</div>
                    <div className="text-sm text-gray-600">Total Schools</div>
                  </div>
                </Card>

                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">✓</div>
                    <div className="text-3xl font-bold text-green-600">{complianceSummary.compliant}</div>
                    <div className="text-sm text-gray-600">100% Compliant</div>
                    <Badge variant="green" size="small" className="mt-2">
                      {complianceSummary.compliantPercentage}%
                    </Badge>
                  </div>
                </Card>

                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">⚠️</div>
                    <div className="text-3xl font-bold text-orange-600">{complianceSummary.partial}</div>
                    <div className="text-sm text-gray-600">Partial Compliance</div>
                  </div>
                </Card>

                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">❌</div>
                    <div className="text-3xl font-bold text-red-600">{complianceSummary.nonCompliant}</div>
                    <div className="text-sm text-gray-600">Non-Compliant</div>
                  </div>
                </Card>
              </div>

              {/* Compliance by County */}
              <Card className="mb-8">
                <Card.Header>
                  <h2 className="text-xl font-bold text-gray-900">
                    Compliance Status by County
                  </h2>
                </Card.Header>
                <Card.Body>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={complianceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="county" 
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                      />
                      <YAxis 
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                      />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="compliant" stackId="a" fill="#10b981" name="Compliant" />
                      <Bar dataKey="partial" stackId="a" fill="#f59e0b" name="Partial" />
                      <Bar dataKey="nonCompliant" stackId="a" fill="#ef4444" name="Non-Compliant" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>

              {/* Non-Compliant Schools Alert */}
              {complianceSummary.nonCompliant > 0 && (
                <Card className="bg-red-50 border-2 border-red-200">
                  <Card.Header>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">⚠️</span>
                      <h3 className="text-lg font-bold text-red-900">
                        Action Required: Non-Compliant Schools
                      </h3>
                    </div>
                  </Card.Header>
                  <Card.Body>
                    <p className="text-sm text-red-800 mb-4">
                      {complianceSummary.nonCompliant} schools are currently non-compliant with MOE standards. 
                      Immediate intervention and support required.
                    </p>
                    <Button variant="danger" size="small">
                      View Non-Compliant Schools →
                    </Button>
                  </Card.Body>
                </Card>
              )}
            </>
          )}

          {/* QUALITY ASSURANCE REPORT */}
          {reportType === 'quality' && (
            <>
              {/* Quality Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                
                {/* Pie Chart */}
                <Card>
                  <Card.Header>
                    <h2 className="text-xl font-bold text-gray-900">
                      Quality Distribution
                    </h2>
                    <p className="text-sm text-gray-600">Performance levels across all projects</p>
                  </Card.Header>
                  <Card.Body>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={qualityDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry: any) => `${entry.level}: ${entry.percentage}%`}
                          outerRadius={100}
                          dataKey="count"
                        >
                          {qualityDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      {qualityDistribution.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-4 h-4 rounded" 
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-sm font-medium text-gray-700">{item.level}</span>
                          </div>
                          <span className="text-lg font-bold text-gray-900">{item.count.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </Card.Body>
                </Card>

                {/* CBC Values Radar */}
                <Card>
                  <Card.Header>
                    <h2 className="text-xl font-bold text-gray-900">
                      CBC Values Assessment
                    </h2>
                    <p className="text-sm text-gray-600">Average scores across core values</p>
                  </Card.Header>
                  <Card.Body>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={cbcValuesData}>
                        <PolarGrid stroke="#d1d5db" />
                        <PolarAngleAxis 
                          dataKey="value" 
                          tick={{ fill: '#6b7280', fontSize: 11 }}
                        />
                        <PolarRadiusAxis 
                          domain={[0, 4]} 
                          tick={{ fill: '#6b7280', fontSize: 10 }}
                        />
                        <Radar 
                          name="Score" 
                          dataKey="score" 
                          stroke="#1e40af" 
                          fill="#3b82f6" 
                          fillOpacity={0.6} 
                        />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </Card.Body>
                </Card>
              </div>

              {/* Rubric Strand Performance */}
              <Card>
                <Card.Header>
                  <h2 className="text-xl font-bold text-gray-900">
                    CBC Rubric Strand Performance
                  </h2>
                  <p className="text-sm text-gray-600">System-wide average scores by strand</p>
                </Card.Header>
                <Card.Body>
                  <div className="space-y-6">
                    {rubricStrandData.map((strand, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-900">{strand.strand}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-blue-600">{strand.avgScore}</span>
                            <span className="text-sm text-gray-600">/ {strand.maxScore}</span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                          <div 
                            className="bg-blue-600 h-4 rounded-full transition-all"
                            style={{ width: `${(strand.avgScore / strand.maxScore) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </>
          )}

          {/* SYSTEM HEALTH REPORT */}
          {reportType === 'system' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🟢</div>
                    <div className="text-3xl font-bold text-green-600">Operational</div>
                    <div className="text-sm text-gray-600 mt-2">All Systems Normal</div>
                  </div>
                </Card>

                <Card variant="elevated" padding="large">
                  <div className="text-center">
                    <div className="text-3xl mb-2">⏱️</div>
                    <div className="text-3xl font-bold text-gray-900">99.8%</div>
                    <div className="text-sm text-gray-600 mt-2">Uptime (Last 30 Days)</div>
                  </div>
                </Card>
              </div>

              <Card>
                <Card.Header>
                  <h2 className="text-xl font-bold text-gray-900">
                    System Performance Metrics
                  </h2>
                </Card.Header>
                <Card.Body>
                  <div className="space-y-6">
                    {systemHealthData.map((metric, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-900">{metric.metric}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-gray-600">Target: {metric.target}%</span>
                            <span className={`text-lg font-bold ${metric.value >= metric.target ? 'text-green-600' : 'text-orange-600'}`}>
                              {metric.value}%
                            </span>
                            {metric.value >= metric.target ? (
                              <Badge variant="green" size="small">✓ Met</Badge>
                            ) : (
                              <Badge variant="orange" size="small">⚠ Below</Badge>
                            )}
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 relative">
                          <div 
                            className={`h-3 rounded-full ${metric.value >= metric.target ? 'bg-green-600' : 'bg-orange-600'}`}
                            style={{ width: `${metric.value}%` }}
                          ></div>
                          <div 
                            className="absolute top-0 h-3 w-0.5 bg-gray-500"
                            style={{ left: `${metric.target}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </>
          )}

          {/* TREND ANALYSIS REPORT */}
          {reportType === 'trends' && (
            <Card>
              <Card.Header>
                <h2 className="text-xl font-bold text-gray-900">
                  Trend Analysis
                </h2>
                <p className="text-sm text-gray-600">Coming soon - Historical performance trends and predictions</p>
              </Card.Header>
              <Card.Body>
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📈</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Advanced Analytics Coming Soon
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Historical trend analysis, predictive modeling, and forecasting features will be available in the next release.
                  </p>
                  <Button variant="primary">
                    Request Early Access
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}

        </main>
      </div>
    </div>
  );
};

export default PolicyReports;