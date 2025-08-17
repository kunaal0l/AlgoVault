import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Grid, List } from 'lucide-react';
import ProblemCard from '../components/ProblemCard';
import FilterBar from '../components/FilterBar';
import { loadProblems, saveProblems } from '../utils/storage';

const ProblemsList = () => {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [filters, setFilters] = useState({});
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      const problemsData = loadProblems();
      setProblems(problemsData);
      setFilteredProblems(problemsData);
      setLoading(false);
    };

    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [problems, filters]);

  const applyFilters = () => {
    let filtered = [...problems];

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(problem =>
        problem.title.toLowerCase().includes(searchTerm) ||
        problem.notes?.toLowerCase().includes(searchTerm) ||
        problem.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Platform filter
    if (filters.platform) {
      filtered = filtered.filter(problem => problem.platform === filters.platform);
    }

    // Difficulty filter
    if (filters.difficulty) {
      filtered = filtered.filter(problem => problem.difficulty === filters.difficulty);
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(problem => problem.status === filters.status);
    }

    // Tag filter
    if (filters.tag) {
      const tagTerm = filters.tag.toLowerCase();
      filtered = filtered.filter(problem =>
        problem.tags?.some(tag => tag.toLowerCase().includes(tagTerm))
      );
    }

    setFilteredProblems(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleEditProblem = (problem) => {
    // Navigate to edit page or open edit modal
    console.log('Edit problem:', problem);
  };

  const handleDeleteProblem = (problemId) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      const updatedProblems = problems.filter(problem => problem.id !== problemId);
      setProblems(updatedProblems);
      saveProblems(updatedProblems);
    }
  };

  const getStats = () => {
    const total = problems.length;
    const solved = problems.filter(p => p.status === 'solved').length;
    const unsolved = problems.filter(p => p.status === 'unsolved').length;
    const review = problems.filter(p => p.status === 'review').length;

    return { total, solved, unsolved, review };
  };

  const stats = getStats();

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
          <h1 className="text-2xl font-bold text-gray-900">Problems</h1>
          <p className="text-gray-600">
            {stats.total} total • {stats.solved} solved • {stats.unsolved} unsolved • {stats.review} to review
          </p>
        </div>
        <Link
          to="/add-problem"
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Problem</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* View Toggle and Results */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            {filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''} found
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewMode === 'grid'
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title="Grid View"
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              viewMode === 'list'
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Problems Grid/List */}
      {filteredProblems.length === 0 ? (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {problems.length === 0 ? 'No problems yet' : 'No problems found'}
            </h3>
            <p className="text-gray-600 mb-6">
              {problems.length === 0
                ? 'Start your competitive programming journey by adding your first problem.'
                : 'Try adjusting your filters to find what you\'re looking for.'
              }
            </p>
            {problems.length === 0 && (
              <Link to="/add-problem" className="btn-primary">
                Add Your First Problem
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }>
          {filteredProblems.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              onEdit={handleEditProblem}
              onDelete={handleDeleteProblem}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProblemsList; 