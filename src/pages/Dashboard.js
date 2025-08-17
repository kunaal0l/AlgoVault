import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  ExternalLink
} from 'lucide-react';
import { loadProblems, loadStats } from '../utils/storage';
import { DIFFICULTIES, STATUSES, CHART_COLORS } from '../utils/constants';

const Dashboard = () => {
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      const problemsData = loadProblems();
      const statsData = loadStats();
      
      setProblems(problemsData);
      setStats(statsData);
      setLoading(false);
    };

    loadData();
  }, []);

  const getDifficultyColor = (difficulty) => {
    const diff = DIFFICULTIES.find(d => d.value === difficulty);
    if (difficulty === 'easy') return '#10B981';
    if (difficulty === 'medium') return '#F59E0B';
    if (difficulty === 'hard') return '#EF4444';
    return '#6B7280';
  };

  const getStatusColor = (status) => {
    if (status === 'solved') return '#10B981';
    if (status === 'review') return '#F59E0B';
    if (status === 'unsolved') return '#6B7280';
    return '#6B7280';
  };

  // Prepare chart data
  const difficultyData = DIFFICULTIES.map(diff => ({
    name: diff.label,
    value: stats.problemsByDifficulty?.[diff.value] || 0,
    color: getDifficultyColor(diff.value)
  }));

  const statusData = STATUSES.map(status => ({
    name: status.label,
    value: status.value === 'solved' ? stats.solvedProblems || 0 :
           status.value === 'unsolved' ? stats.unsolvedProblems || 0 :
           stats.toReviewProblems || 0,
    color: getStatusColor(status.value)
  }));

  const platformData = Object.entries(stats.problemsByPlatform || {}).map(([platform, count]) => ({
    name: platform.charAt(0).toUpperCase() + platform.slice(1),
    value: count,
    color: CHART_COLORS[Math.floor(Math.random() * CHART_COLORS.length)]
  }));

  const recentProblems = problems
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    .slice(0, 5);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Track your competitive programming progress</p>
        </div>
        <Link
          to="/add-problem"
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Problem</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Problems</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProblems || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Solved</p>
              <p className="text-2xl font-bold text-gray-900">{stats.solvedProblems || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Clock className="w-6 h-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">To Review</p>
              <p className="text-2xl font-bold text-gray-900">{stats.toReviewProblems || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Unsolved</p>
              <p className="text-2xl font-bold text-gray-900">{stats.unsolvedProblems || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Difficulty Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={difficultyData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {difficultyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8">
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Distribution */}
      {platformData.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Problems by Platform</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8">
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Problems */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Problems</h3>
          <Link
            to="/problems"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            View All
          </Link>
        </div>
        
        {recentProblems.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No problems added yet</p>
            <Link to="/add-problem" className="btn-primary">
              Add Your First Problem
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentProblems.map((problem) => (
              <div
                key={problem.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{problem.title}</h4>
                  <p className="text-sm text-gray-600">
                    {problem.platform} • {problem.difficulty} • {problem.status}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/problems/${problem.id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm"
                  >
                    View
                  </Link>
                  {problem.link && (
                    <a
                      href={problem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 