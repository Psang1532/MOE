import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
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
 * County List
 */
const counties = [
  'Nairobi', 'Kiambu', 'Mombasa', 'Kisumu', 'Nakuru', 'Nyeri', 
  'Machakos', 'Uasin Gishu', 'Kakamega', 'Bungoma', 'Kilifi', 
  'Trans Nzoia', 'Meru', 'Embu', 'Kajiado', 'Turkana'
];

/**
 * County Data
 */
const countyData: Record<string, any> = {
  'Nairobi': {
    schools: 245,
    students: 12450,
    projects: 3421,
    avgScore: 3.5,
    submissionRate: 96.2,
    complianceRate: 98.5,
    trend: 'up',
    lastUpdated: '2 hours ago',
  },
  'Kiambu': {
    schools: 198,
    students: 9890,
    projects: 2890,
    avgScore: 3.4,
    submissionRate: 95.8,
    complianceRate: 97.2,
    trend: 'up',
    lastUpdated: '3 hours ago',
  },
  'Mombasa': {
    schools: 156,
    students: 7824,
    projects: 2105,
    avgScore: 3.2,
    submissionRate: 92.1,
    complianceRate: 94.8,
    trend: 'stable',
    lastUpdated: '1 hour ago',
  },
  'Kisumu': {
    schools: 143,
    students: 7150,
    projects: 1980,
    avgScore: 3.1,
    submissionRate: 91.5,
    complianceRate: 93.2,
    trend: 'up',
    lastUpdated: '4 hours ago',
  },
  'Turkana': {
    schools: 78,
    students: 3120,
    projects: 654,
    avgScore: 2.4,
    submissionRate: 67.2,
    complianceRate: 78.5,
    trend: 'down',
    lastUpdated: '12 hours ago',
  },
};

/**
 * School-Level Data (for selected county)
 */
const getSchoolData = (county: string) => {
  const schoolsByCounty: Record<string, any[]> = {
    'Nairobi': [
      { name: 'Kenya High School', students: 520, projects: 138, avgScore: 3.7, compliance: 100, status: 'excellent' },
      { name: 'Starehe Boys Centre', students: 480, projects: 135, avgScore: 3.7, compliance: 100, status: 'excellent' },
      { name: 'Moi Girls Nairobi', students: 450, projects: 131, avgScore: 3.6, compliance: 98, status: 'excellent' },
      { name: 'Moi Forces Academy', students: 420, projects: 122, avgScore: 3.5, compliance: 97, status: 'good' },
      { name: 'Pangani Girls', students: 410, projects: 116, avgScore: 3.4, compliance: 95, status: 'good' },
      { name: 'Nairobi School', students: 395, projects: 114, avgScore: 3.4, compliance: 96, status: 'good' },
      { name: 'Jamhuri High School', students: 380, projects: 98, avgScore: 3.2, compliance: 92, status: 'good' },
      { name: 'Highway Secondary', students: 350, projects: 87, avgScore: 3.0, compliance: 88, status: 'needs-attention' },
    ],
    'Kiambu': [
      { name: 'Alliance High School', students: 550, projects: 142, avgScore: 3.8, compliance: 100, status: 'excellent' },
      { name: 'Alliance Girls High School', students: 510, projects: 125, avgScore: 3.5, compliance: 98, status: 'excellent' },
      { name: 'Mangu High School', students: 490, projects: 128, avgScore: 3.6, compliance: 99, status: 'excellent' },
      { name: 'Loreto High School Limuru', students: 470, projects: 119, avgScore: 3.5, compliance: 97, status: 'good' },
      { name: 'Githunguri Girls', students: 420, projects: 102, avgScore: 3.3, compliance: 94, status: 'good' },
    ],
    'Turkana': [
      { name: 'Lodwar Boys High School', students: 280, projects: 45, avgScore: 2.6, compliance: 72, status: 'needs-attention' },
      { name: 'Kakuma Secondary', students: 240, projects: 38, avgScore: 2.4, compliance: 68, status: 'critical' },
      { name: 'Lokitaung High School', students: 195, projects: 29, avgScore: 2.3, compliance: 65, status: 'critical' },
    ],
  };
  
  return schoolsByCounty[county] || [];
};

/**
 * Submission Timeline Data
 */
const submissionTimelineData = [
  { month: 'JAN', submitted: 420, target: 450 },
  { month: 'FEB', submitted: 480, target: 500 },
  { month: 'MAR', submitted: 520, target: 550 },
  { month: 'APR', submitted: 580, target: 600 },
  { month: 'MAY', submitted: 640, target: 650 },
  { month: 'JUN', submitted: 590, target: 600 },
  { month: 'JUL', submitted: 510, target: 550 },
  { month: 'AUG', submitted: 480, target: 500 },
];

/**
 * County Audits Page Component
 */
const CountyAudits: React.FC = () => {
  const navigate = useNavigate();

  const [selectedCounty, setSelectedCounty] = useState('Nairobi');
  const [searchQuery, setSearchQuery] = useState('');

  const currentCountyData = countyData[selectedCounty] || countyData['Nairobi'];
  const schoolData = getSchoolData(selectedCounty);

  /**
   * Filtered school data
   */
  const filteredSchools = useMemo(() => {
    if (!searchQuery) return schoolData;
    return schoolData.filter(school =>
      school.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [schoolData, searchQuery]);

  /**
   * Get status badge variant
   */
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'excellent': return <Badge variant="green">✓ Excellent</Badge>;
      case 'good': return <Badge variant="blue">Good</Badge>;
      case 'needs-attention': return <Badge variant="orange">⚠ Needs Attention</Badge>;
      case 'critical': return <Badge variant="red">⚠ Critical</Badge>;
      default: return <Badge variant="gray">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header user={mockModerator} />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar
          activePath="/moderator/counties"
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
                  REGIONAL MONITORING
                </Badge>
                <h1 className="text-4xl font-black text-gray-900 mb-2">
                  County Audits
                </h1>
                <p className="text-gray-600">
                  Drill-down analysis of county and school-level performance
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="secondary" size="small">
                  📊 Export County Report
                </Button>
              </div>
            </div>
          </div>

          {/* County Selector */}
          <Card className="mb-6">
            <Card.Body>
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold text-gray-700">
                  Select County:
                </label>
                <select
                  value={selectedCounty}
                  onChange={(e) => setSelectedCounty(e.target.value)}
                  className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                >
                  {counties.map(county => (
                    <option key={county} value={county}>{county} County</option>
                  ))}
                </select>
                <Badge variant="gray" size="small">
                  Last updated: {currentCountyData.lastUpdated}
                </Badge>
              </div>
            </Card.Body>
          </Card>

          {/* County Overview Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            
            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">🏫</div>
                <div className="text-2xl font-bold text-gray-900">{currentCountyData.schools}</div>
                <div className="text-xs text-gray-600">Schools</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">👥</div>
                <div className="text-2xl font-bold text-gray-900">{currentCountyData.students.toLocaleString()}</div>
                <div className="text-xs text-gray-600">Students</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">📝</div>
                <div className="text-2xl font-bold text-gray-900">{currentCountyData.projects.toLocaleString()}</div>
                <div className="text-xs text-gray-600">Projects</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">📊</div>
                <div className="text-2xl font-bold text-blue-600">{currentCountyData.avgScore}</div>
                <div className="text-xs text-gray-600">Avg Score</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">✓</div>
                <div className="text-2xl font-bold text-green-600">{currentCountyData.submissionRate}%</div>
                <div className="text-xs text-gray-600">Submission</div>
              </div>
            </Card>

            <Card variant="elevated" padding="medium">
              <div className="text-center">
                <div className="text-2xl mb-1">⚖️</div>
                <div className="text-2xl font-bold text-purple-600">{currentCountyData.complianceRate}%</div>
                <div className="text-xs text-gray-600">Compliance</div>
              </div>
            </Card>
          </div>

          {/* Status Alert */}
          {currentCountyData.submissionRate < 80 && (
            <Card className="mb-6 bg-red-50 border-2 border-red-200">
              <Card.Body>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">⚠️</span>
                  <div>
                    <h3 className="font-bold text-red-900 mb-1">Critical Alert: Low Submission Rate</h3>
                    <p className="text-sm text-red-800">
                      {selectedCounty} County is currently at {currentCountyData.submissionRate}% submission rate, 
                      which is below the 85% threshold. Immediate intervention required.
                    </p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          )}

          {/* Submission Timeline */}
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-gray-900">
                Submission Timeline - {selectedCounty} County
              </h2>
              <p className="text-sm text-gray-600">Monthly submission progress vs target</p>
            </Card.Header>
            <Card.Body>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={submissionTimelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                  />
                  <YAxis 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                  />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="submitted" 
                    stroke="#1e40af" 
                    strokeWidth={3}
                    name="Actual Submissions"
                    dot={{ fill: '#1e40af', r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Target"
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>

          {/* School-Level Breakdown */}
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    School-Level Performance
                  </h2>
                  <p className="text-sm text-gray-600">
                    {filteredSchools.length} schools in {selectedCounty} County
                  </p>
                </div>
                <input
                  type="text"
                  placeholder="Search schools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </Card.Header>
            <Card.Body>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b-2 border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        School Name
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Students
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Projects
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Avg Score
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Compliance
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredSchools.map((school, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-semibold text-gray-900">{school.name}</div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="text-gray-700">{school.students}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-semibold text-gray-900">{school.projects}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-lg font-bold text-blue-600">{school.avgScore}</span>
                            <span className="text-xs text-gray-500">/ 4.0</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex flex-col items-center">
                            <span className="font-semibold text-gray-900">{school.compliance}%</span>
                            <div className="w-20 bg-gray-200 rounded-full h-1.5 mt-1">
                              <div 
                                className={`h-1.5 rounded-full ${
                                  school.compliance >= 95 ? 'bg-green-600' :
                                  school.compliance >= 85 ? 'bg-blue-600' :
                                  school.compliance >= 75 ? 'bg-orange-600' : 'bg-red-600'
                                }`}
                                style={{ width: `${school.compliance}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          {getStatusBadge(school.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredSchools.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-4xl mb-2">🔍</div>
                  <p className="text-gray-600">No schools found matching your search</p>
                </div>
              )}
            </Card.Body>
          </Card>

        </main>
      </div>
    </div>
  );
};

export default CountyAudits;