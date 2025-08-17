import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Calendar, Tag } from 'lucide-react';
import { PLATFORMS, DIFFICULTIES, STATUSES } from '../utils/constants';

const ProblemCard = ({ problem, onEdit, onDelete }) => {
  const getPlatformInfo = (platform) => {
    return PLATFORMS.find(p => p.value === platform) || PLATFORMS[6]; // default to 'other'
  };

  const getDifficultyInfo = (difficulty) => {
    return DIFFICULTIES.find(d => d.value === difficulty) || DIFFICULTIES[1]; // default to 'medium'
  };

  const getStatusInfo = (status) => {
    return STATUSES.find(s => s.value === status) || STATUSES[1]; // default to 'unsolved'
  };

  const platformInfo = getPlatformInfo(problem.platform);
  const difficultyInfo = getDifficultyInfo(problem.difficulty);
  const statusInfo = getStatusInfo(problem.status);

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {problem.title}
          </h3>
          
          <div className="flex items-center space-x-2 mb-3">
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

          {problem.tags && problem.tags.length > 0 && (
            <div className="flex items-center space-x-2 mb-3">
              <Tag className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {problem.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {problem.tags.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-md">
                    +{problem.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}

          {problem.notes && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {problem.notes}
            </p>
          )}

          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Calendar className="w-4 h-4 mr-1" />
            <span>
              {new Date(problem.dateAdded).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(problem)}
            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-200"
            title="Edit Problem"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(problem.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
            title="Delete Problem"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <Link
          to={`/problems/${problem.id}`}
          className="btn-primary text-sm"
        >
          View Details
        </Link>
        
        {problem.link && (
          <a
            href={problem.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Problem</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProblemCard; 