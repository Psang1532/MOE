import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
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
 * School Rankings Data
 */
const schoolRankings = [
  { rank: 1, school: 'Alliance High School', county: 'Kiambu', projects: 142, avgScore: 3.8, trend: 'up' },
  { rank: 2, school: 'Kenya High School', county: 'Nairobi', projects: 138, avgScore: 3.7, trend: 'up' },
  { rank: 3, school: 'Starehe Boys Centre', county: 'Nairobi', projects: 135, avgScore: 3.7, trend: 'stable' },
  { rank: 4, school: 'Moi Girls Nairobi', county: 'Nairobi', projects: 131, avgScore: 3.6, trend: 'up' },
  { rank: 5, school: 'Mangu High School', county: 'Kiambu', projects: 128, avgScore: 3.6, trend: 'down' },
  { rank: 6, school: 'Alliance Girls High School', county: 'Kiambu', projects: 125, avgScore: 3.5, trend: 'up' },
  { rank: 7, school: 'Moi Forces Academy', county: 'Nairobi', projects: 122, avgScore: 3.5, trend: 'stable' },
  { rank: 8, school: 'Loreto High School Limuru', county: 'Kiambu', projects: 119, avgScore: 3.5, trend: 'up' },
  { rank: 9, school: 'Pangani Girls', county: 'Nairobi', projects: 116, avgScore: 3.4, trend: 'up' },
  { rank: 10, school: 'Nairobi School', county: 'Nairobi', projects: 114, avgScore: 3.4, trend: 'stable' },
  { rank: 11, school: 'Mombasa High School', county: 'Mombasa', projects: 112, avgScore: 3.4, trend: 'up' },
  { rank: 12, school: 'Kisumu Boys', county: 'Kisumu', projects: 109, avgScore: 3.3, trend: 'up' },
  { rank: 13, school: 'Nakuru High School', county: 'Nakuru', projects: 107, avgScore: 3.3, trend: 'stable' },
  { rank: 14, school: 'St. Mary\'s School Nairobi', county: 'Nairobi', projects: 105, avgScore: 3.3, trend: 'down' },
  { rank: 15, school: 'Kagumo High School', county: 'Nyeri', projects: 103, avgScore: 3.2, trend: 'up' },
];

/**
 * County Performance Data
 */
const countyPerformanceData = [
  { county: 'Nairobi', avgScore: 3.5, schools: 245, projects: 3421 },
  { county: 'Kiambu', avgScore: 3.4, schools: 198, projects: 2890 },
  { county: 'Mombasa', avgScore: 3.2, schools: 156, projects: 2105 },
  { county: 'Kisumu', avgScore: 3.1, schools: 143, projects: 1980 },
  { county: 'Nakuru', avgScore: 3.0, schools: 134, projects: 1750 },
  { county: 'Nyeri', avgScore: 2.9, schools: 112, projects: 1420 },
  { county: 'Machakos', avgScore: 2.8, schools: 98, projects: 1280 },
  { county: 'Uasin Gishu', avgScore: 2.7, schools: 87, projects: 1150 },
];

/**
 * Top Students Data
 */
const topStudents = [
  { rank: 1, name: 'Grace Wanjiru Kamau', school: 'Alliance Girls', county: 'Kiambu', avgScore: 3.9, projects: 4 },
  { rank: 2, name: 'David Ochieng Otieno', school: 'Alliance High', county: 'Kiambu', avgScore: 3.9, projects: 4 },
  { rank: 3, name: 'Amina Hassan Mohamed', school: 'Kenya High', county: 'Nairobi', avgScore: 3.8, projects: 5 },
  { rank: 4, name: 'Brian Kiplagat Ruto', school: 'Starehe Boys', county: 'Nairobi', avgScore: 3.8, projects: 4 },
  { rank: 5, name: 'Faith Njeri Mwangi', school: 'Moi Girls Nairobi', county: 'Nairobi', avgScore: 3.7, projects: 4 },
  { rank: 6, name: 'Ian Karanja Njoroge', school: 'Mangu High', county: 'Kiambu', avgScore: 3.7, projects: 5 },
  { rank: 7, name: 'Linda Akinyi Odhiambo', school: 'Alliance Girls', county: 'Kiambu', avgScore: 3.7, projects: 4 },
  { rank: 8, name: 'Michael Wafula Wekesa', school: 'Moi Forces', county: 'Nairobi', avgScore: 3.6, projects: 4 },
  { rank: 9, name: 'Sarah Chelangat Koech', school: 'Loreto Limuru', county: 'Kiambu', avgScore: 3.6, projects: 4 },
  { rank: 10, name: 'James Mwangi Githinji', school: 'Pangani Girls', county: 'Nairobi', avgScore: 3.6, projects: 5 },
];

/**
 * National Rankings Page Component
 */
const NationalRankings: React.FC = () => {
  const navigate = useNavigate();

  const [countyFilter, setCountyFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'schools' | 'students'>('schools');

  /**
   * Filtered school rankings
   */
  const filteredSchools = useMemo(() => {
    let filtered = [...schoolRankings];

    // Filter by county
    if (countyFilter !== 'all') {
      filtered = filtered.filter(s => s.county === countyFilter);
    }

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(s =>
        s.school.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [countyFilter, searchQuery]);

  /**
   * Custom tooltip for county chart
   */
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-900">{payload[0].payload.county}</p>
          <p className="text-sm text-blue-600">Avg Score: <span className="font-bold">{payload[0].value}</span></p>
          <p className="text-xs text-gray-600">{payload[0].payload.schools} schools</p>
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
          activePath="/moderator/rankings"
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
                  PERFORMANCE ANALYTICS
                </Badge>
                <h1 className="text-4xl font-black text-gray-900 mb-2">
                  National Rankings
                </h1>
                <p className="text-gray-600">
                  School and student performance rankings across Kenya
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="secondary" size="small">
                  📊 Export Rankings
                </Button>
                <Button variant="primary" size="small">
                  📄 Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="mb-6">
            <div className="inline-flex bg-white border border-gray-300 rounded-lg p-1">
              <button
                onClick={() => setViewMode('schools')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${viewMode === 'schools'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                🏫 School Rankings
              </button>
              <button
                onClick={() => setViewMode('students')}
                className={`
                  px-6 py-2 rounded-md text-sm font-semibold transition-all
                  ${viewMode === 'students'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                🎓 Top Students
              </button>
            </div>
          </div>

          {/* SCHOOL RANKINGS VIEW */}
          {viewMode === 'schools' && (
            <>
              {/* Filters */}
              <Card className="mb-6">
                <Card.Body>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Search schools..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="w-64">
                      <select
                        value={countyFilter}
                        onChange={(e) => setCountyFilter(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="all">All Counties</option>
                        <option value="Nairobi">Nairobi</option>
                        <option value="Kiambu">Kiambu</option>
                        <option value="Mombasa">Mombasa</option>
                        <option value="Kisumu">Kisumu</option>
                        <option value="Nakuru">Nakuru</option>
                        <option value="Nyeri">Nyeri</option>
                      </select>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* School Rankings Table */}
              <Card className="mb-8">
                <Card.Header>
                  <h2 className="text-xl font-bold text-gray-900">
                    Top Schools by Performance
                  </h2>
                  <p className="text-sm text-gray-600">
                    Showing {filteredSchools.length} of {schoolRankings.length} schools
                  </p>
                </Card.Header>
                <Card.Body>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b-2 border-gray-200">
                        <tr>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase w-20">
                            Rank
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                            School Name
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                            County
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                            Projects
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                            Avg Score
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                            Trend
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredSchools.map((school) => (
                          <tr key={school.rank} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-4 text-center">
                              <div className={`
                                inline-flex items-center justify-center w-10 h-10 rounded-full font-bold
                                ${school.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                                  school.rank === 2 ? 'bg-gray-200 text-gray-700' :
                                  school.rank === 3 ? 'bg-orange-100 text-orange-700' :
                                  'bg-blue-50 text-blue-700'}
                              `}>
                                {school.rank <= 3 ? (
                                  school.rank === 1 ? '🥇' :
                                  school.rank === 2 ? '🥈' : '🥉'
                                ) : school.rank}
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="font-semibold text-gray-900">{school.school}</div>
                            </td>
                            <td className="px-4 py-4 text-center">
                              <Badge variant="blue" size="small">{school.county}</Badge>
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
                              {school.trend === 'up' && <span className="text-green-600 text-2xl">↗</span>}
                              {school.trend === 'down' && <span className="text-red-600 text-2xl">↘</span>}
                              {school.trend === 'stable' && <span className="text-gray-600 text-2xl">→</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card.Body>
              </Card>

              {/* County Performance Chart */}
              <Card>
                <Card.Header>
                  <h2 className="text-xl font-bold text-gray-900">
                    County Performance Comparison
                  </h2>
                </Card.Header>
                <Card.Body>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={countyPerformanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="county" 
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                      />
                      <YAxis 
                        domain={[0, 4]}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        label={{ value: 'Average Score', angle: -90, position: 'insideLeft', style: { fontSize: 12, fill: '#6b7280' } }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar 
                        dataKey="avgScore" 
                        fill="#1e40af"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>
            </>
          )}

          {/* TOP STUDENTS VIEW */}
          {viewMode === 'students' && (
            <Card>
              <Card.Header>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Top Performing Students Nationwide
                    </h2>
                    <p className="text-sm text-gray-600">
                      Based on average project scores across all submissions
                    </p>
                  </div>
                  <Badge variant="green" size="small">
                    🏆 National Leaderboard
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="space-y-4">
                  {topStudents.map((student) => (
                    <div 
                      key={student.rank}
                      className={`
                        flex items-center justify-between p-4 rounded-lg border-2 transition-all
                        ${student.rank <= 3 
                          ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300' 
                          : 'bg-white border-gray-200 hover:border-blue-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`
                          w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg
                          ${student.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                            student.rank === 2 ? 'bg-gray-300 text-gray-800' :
                            student.rank === 3 ? 'bg-orange-400 text-orange-900' :
                            'bg-blue-100 text-blue-700'}
                        `}>
                          {student.rank <= 3 ? (
                            student.rank === 1 ? '🥇' :
                            student.rank === 2 ? '🥈' : '🥉'
                          ) : student.rank}
                        </div>
                        
                        <div>
                          <div className="font-bold text-gray-900 text-lg">{student.name}</div>
                          <div className="flex gap-4 text-sm text-gray-600">
                            <span>🏫 {student.school}</span>
                            <span>📍 {student.county}</span>
                            <span>📝 {student.projects} projects</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-3xl font-black text-blue-600">{student.avgScore}</div>
                        <div className="text-xs text-gray-600">/ 4.0</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          )}

        </main>
      </div>
    </div>
  );
};

export default NationalRankings;