import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Edit, Calendar, Tag, Code } from 'lucide-react';
import CodeEditor from '../components/CodeEditor';
import { loadProblems, saveProblems } from '../utils/storage';
import { PLATFORMS, DIFFICULTIES, STATUSES } from '../utils/constants';

const ProblemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editedProblem, setEditedProblem] = useState(null);

  useEffect(() => {
    const problems = loadProblems();
    const foundProblem = problems.find(p => p.id === id);
    
    if (foundProblem) {
      setProblem(foundProblem);
      setEditedProblem(foundProblem);
    }
    setLoading(false);
  }, [id]);

  const getPlatformInfo = (platform) => {
    return PLATFORMS.find(p => p.value === platform) || PLATFORMS[6];
  };

  const getDifficultyInfo = (difficulty) => {
    return DIFFICULTIES.find(d => d.value === difficulty) || DIFFICULTIES[1];
  };

  const getStatusInfo = (status) => {
    return STATUSES.find(s => s.value === status) || STATUSES[1];
  };

  const handleSave = () => {
    if (!editedProblem) return;

    const problems = loadProblems();
    const updatedProblems = problems.map(p => 
      p.id === id ? editedProblem : p
    );
    
    if (saveProblems(updatedProblems)) {
      setProblem(editedProblem);
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedProblem(problem);
    setEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedProblem(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Problem Not Found</h2>
        <p className="text-gray-600 mb-6">The problem you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/problems')}
          className="btn-primary"
        >
          Back to Problems
        </button>
      </div>
    );
  }

  const platformInfo = getPlatformInfo(problem.platform);
  const difficultyInfo = getDifficultyInfo(problem.difficulty);
  const statusInfo = getStatusInfo(problem.status);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {editing ? 'Edit Problem' : problem.title}
            </h1>
            <p className="text-gray-600">
              {editing ? 'Modify problem details and solution' : 'Problem details and solution'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {!editing && (
            <>
              <button
                onClick={() => setEditing(true)}
                className="btn-secondary flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
              {problem.link && (
                <a
                  href={problem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Problem</span>
                </a>
              )}
            </>
          )}
          
          {editing && (
            <>
              <button
                onClick={handleCancel}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="btn-primary"
              >
                Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Problem Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Basic Information */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            
            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem Title
                  </label>
                  <input
                    type="text"
                    value={editedProblem.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="input-field"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Platform
                    </label>
                    <select
                      value={editedProblem.platform}
                      onChange={(e) => handleInputChange('platform', e.target.value)}
                      className="input-field"
                    >
                      {PLATFORMS.map((platform) => (
                        <option key={platform.value} value={platform.value}>
                          {platform.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Difficulty
                    </label>
                    <select
                      value={editedProblem.difficulty}
                      onChange={(e) => handleInputChange('difficulty', e.target.value)}
                      className="input-field"
                    >
                      {DIFFICULTIES.map((difficulty) => (
                        <option key={difficulty.value} value={difficulty.value}>
                          {difficulty.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={editedProblem.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="input-field"
                    >
                      {STATUSES.map((status) => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem Link
                  </label>
                  <input
                    type="url"
                    value={editedProblem.link}
                    onChange={(e) => handleInputChange('link', e.target.value)}
                    className="input-field"
                    placeholder="https://leetcode.com/problems/..."
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className={`badge ${platformInfo.color}`}>
                    {platformInfo.label}
                  </span>
                  <span className={`badge ${difficultyInfo.color}`}>
                    {difficultyInfo.label}
                  </span>
                  <span className={`badge ${statusInfo.color}`}>
                    {statusInfo.label}
                  </span>
                </div>

                {problem.link && (
                  <div className="flex items-center space-x-2">
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                    <a
                      href={problem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      View on {platformInfo.label}
                    </a>
                  </div>
                )}

                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>Added on {new Date(problem.dateAdded).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
            
            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editedProblem.tags ? editedProblem.tags.join(', ') : ''}
                    onChange={(e) => handleInputChange('tags', e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag))}
                    className="input-field"
                    placeholder="DP, Binary Search, Array"
                  />
                </div>
              </div>
            ) : (
              <div>
                {problem.tags && problem.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {problem.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No tags added</p>
                )}
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
            
            {editing ? (
              <textarea
                value={editedProblem.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="input-field"
                rows={6}
                placeholder="Add your thoughts, approach, or any notes about this problem..."
              />
            ) : (
              <div>
                {problem.notes ? (
                  <p className="text-gray-700 whitespace-pre-wrap">{problem.notes}</p>
                ) : (
                  <p className="text-gray-500 text-sm">No notes added</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Solution */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Code className="w-5 h-5 mr-2" />
                Solution
              </h3>
            </div>
            
            {editing ? (
              <CodeEditor
                value={editedProblem.solution || ''}
                onChange={(value) => handleInputChange('solution', value)}
                height="600px"
                placeholder="// Write your C++ solution here..."
              />
            ) : (
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <CodeEditor
                  value={problem.solution || ''}
                  onChange={() => {}} // Read-only
                  height="600px"
                  placeholder="// No solution added yet..."
                  readOnly={true}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetails; 