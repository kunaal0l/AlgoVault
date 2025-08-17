// Statistics calculation utility for AlgoVault

export const calculateStats = (problems) => {
  const stats = {
    totalProblems: problems.length,
    solvedProblems: 0,
    unsolvedProblems: 0,
    toReviewProblems: 0,
    problemsByDifficulty: {
      easy: 0,
      medium: 0,
      hard: 0
    },
    problemsByPlatform: {},
    problemsByTag: {},
    lastUpdated: new Date().toISOString()
  };

  problems.forEach(problem => {
    // Count by status
    if (problem.status === 'solved') {
      stats.solvedProblems++;
    } else if (problem.status === 'unsolved') {
      stats.unsolvedProblems++;
    } else if (problem.status === 'review') {
      stats.toReviewProblems++;
    }

    // Count by difficulty
    if (problem.difficulty && stats.problemsByDifficulty[problem.difficulty] !== undefined) {
      stats.problemsByDifficulty[problem.difficulty]++;
    }

    // Count by platform
    if (problem.platform) {
      stats.problemsByPlatform[problem.platform] = (stats.problemsByPlatform[problem.platform] || 0) + 1;
    }

    // Count by tags
    if (problem.tags && Array.isArray(problem.tags)) {
      problem.tags.forEach(tag => {
        stats.problemsByTag[tag] = (stats.problemsByTag[tag] || 0) + 1;
      });
    }
  });

  return stats;
};

export const getTopTags = (problems, limit = 10) => {
  const tagCounts = {};
  
  problems.forEach(problem => {
    if (problem.tags && Array.isArray(problem.tags)) {
      problem.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });

  return Object.entries(tagCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, limit)
    .map(([tag, count]) => ({ tag, count }));
};

export const getProblemsByDateRange = (problems, startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return problems.filter(problem => {
    const problemDate = new Date(problem.dateAdded);
    return problemDate >= start && problemDate <= end;
  });
};

export const getWeeklyStreak = (problems) => {
  if (problems.length === 0) return 0;

  const solvedProblems = problems.filter(p => p.status === 'solved');
  if (solvedProblems.length === 0) return 0;

  // Sort by date added
  solvedProblems.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

  let currentStreak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  // Check if today has a solved problem
  const todayProblems = solvedProblems.filter(p => {
    const problemDate = new Date(p.dateAdded);
    problemDate.setHours(0, 0, 0, 0);
    return problemDate.getTime() === currentDate.getTime();
  });

  if (todayProblems.length > 0) {
    currentStreak = 1;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  // Check consecutive days
  while (true) {
    const dayProblems = solvedProblems.filter(p => {
      const problemDate = new Date(p.dateAdded);
      problemDate.setHours(0, 0, 0, 0);
      return problemDate.getTime() === currentDate.getTime();
    });

    if (dayProblems.length > 0) {
      currentStreak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return currentStreak;
};

export const getDifficultyProgress = (problems) => {
  const progress = {
    easy: { solved: 0, total: 0, percentage: 0 },
    medium: { solved: 0, total: 0, percentage: 0 },
    hard: { solved: 0, total: 0, percentage: 0 }
  };

  problems.forEach(problem => {
    if (progress[problem.difficulty]) {
      progress[problem.difficulty].total++;
      if (problem.status === 'solved') {
        progress[problem.difficulty].solved++;
      }
    }
  });

  // Calculate percentages
  Object.keys(progress).forEach(difficulty => {
    if (progress[difficulty].total > 0) {
      progress[difficulty].percentage = Math.round(
        (progress[difficulty].solved / progress[difficulty].total) * 100
      );
    }
  });

  return progress;
};

export const getPlatformStats = (problems) => {
  const platformStats = {};

  problems.forEach(problem => {
    if (problem.platform) {
      platformStats[problem.platform] = (platformStats[problem.platform] || 0) + 1;
    }
  });

  return platformStats;
};

export const getRecentActivity = (problems, days = 7) => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const recentProblems = getProblemsByDateRange(problems, startDate, endDate);
  
  // Group by date
  const activityByDate = {};
  recentProblems.forEach(problem => {
    const date = new Date(problem.dateAdded).toLocaleDateString();
    if (!activityByDate[date]) {
      activityByDate[date] = [];
    }
    activityByDate[date].push(problem);
  });

  // Convert to array format expected by the chart
  const activityArray = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateString = date.toLocaleDateString();
    
    const dayProblems = activityByDate[dateString] || [];
    const solved = dayProblems.filter(p => p.status === 'solved').length;
    const total = dayProblems.length;
    
    activityArray.push({
      date: date.toISOString().split('T')[0],
      solved,
      total
    });
  }

  return activityArray;
}; 