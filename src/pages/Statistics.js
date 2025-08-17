import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, TrendingUp, Target, Award, Clock, Activity } from 'lucide-react';
import { loadProblems, loadStats } from '../utils/storage';
import { getTopTags, getProblemsByDateRange, getWeeklyStreak, getDifficultyProgress, getPlatformStats, getRecentActivity } from '../utils/stats';
import { CHART_COLORS, DIFFICULTIES, PLATFORMS } from '../utils/constants';

const Statistics = () => {
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState(null);
  const [dateRange, setDateRange] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      try {
        const problemsData = loadProblems();
        const statsData = loadStats();
        setProblems(problemsData || []);
        setStats(statsData || {});
      } catch (error) {
        console.error('Error loading statistics data:', error);
        setProblems([]);
        setStats({});
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getFilteredProblems = () => {
    if (dateRange === 'all') return problems;
    
    const now = new Date();
    let startDate = new Date();
    
    switch (dateRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return problems;
    }
    
    return getProblemsByDateRange(problems, startDate, now);
  };

  const filteredProblems = getFilteredProblems();
  const topTags = getTopTags(filteredProblems, 10) || [];
  const weeklyStreak = getWeeklyStreak(filteredProblems) || 0;
  const difficultyProgress = getDifficultyProgress(filteredProblems) || {};
  const platformStats = getPlatformStats(filteredProblems) || {};
  const recentActivity = getRecentActivity(filteredProblems, 30) || [];

  const difficultyData = DIFFICULTIES.map(difficulty => ({
    name: difficulty.label,
    solved: difficultyProgress[difficulty.value]?.solved || 0,
    total: difficultyProgress[difficulty.value]?.total || 0,
    percentage: difficultyProgress[difficulty.value]?.percentage || 0
  }));

  const platformData = PLATFORMS.map(platform => ({
    name: platform.label,
    problems: platformStats[platform.value] || 0
  })).filter(item => item.problems > 0);

  const tagData = (topTags || []).map((tag, index) => ({
    name: tag.tag,
    problems: tag.count,
    color: CHART_COLORS[index % CHART_COLORS.length]
  }));

  const activityData = (recentActivity || []).map(day => ({
    date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    solved: day.solved || 0,
    total: day.total || 0
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Statistics</h1>
          <p className="text-gray-600">Track your competitive programming progress</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input-field"
          >
            <option value="all">All Time</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <Target className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Problems</p>
              <p className="text-2xl font-bold text-gray-900">{filteredProblems.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-success-100 rounded-lg">
              <Award className="w-6 h-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Solved</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredProblems.filter(p => p.status === 'solved').length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-warning-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredProblems.length > 0 
                  ? Math.round((filteredProblems.filter(p => p.status === 'solved').length / filteredProblems.length) * 100)
                  : 0}%
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-info-100 rounded-lg">
              <Activity className="w-6 h-6 text-info-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Weekly Streak</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStreak}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Difficulty Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={difficultyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="solved" fill="#3B82F6" name="Solved" />
              <Bar dataKey="total" fill="#E5E7EB" name="Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="problems"
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Tags */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Problem Tags</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={tagData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="problems" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity (30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="solved" stroke="#3B82F6" name="Solved" />
              <Line type="monotone" dataKey="total" stroke="#E5E7EB" name="Total" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Progress */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Difficulty Progress</h3>
          <div className="space-y-4">
            {difficultyData.map((difficulty) => (
              <div key={difficulty.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{difficulty.name}</span>
                  <span className="text-sm text-gray-500">
                    {difficulty.solved}/{difficulty.total} ({difficulty.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${difficulty.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Problems */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Problems</h3>
          <div className="space-y-3">
            {filteredProblems
              .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
              .slice(0, 5)
              .map((problem) => (
                <div key={problem.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{problem.title}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(problem.dateAdded).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`badge ${problem.status === 'solved' ? 'badge-solved' : 'badge-unsolved'}`}>
                    {problem.status === 'solved' ? 'Solved' : 'Unsolved'}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics; 