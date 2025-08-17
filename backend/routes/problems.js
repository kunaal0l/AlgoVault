const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
let problems = [];

// @route   GET /api/problems
// @desc    Get all problems for the authenticated user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // Filter problems by user ID (in a real app, this would be from database)
    const userProblems = problems.filter(problem => problem.userId === req.user.id);
    res.json(userProblems);
  } catch (error) {
    console.error('Get problems error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/problems/:id
// @desc    Get problem by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const problem = problems.find(p => p.id === req.params.id && p.userId === req.user.id);
    
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    
    res.json(problem);
  } catch (error) {
    console.error('Get problem error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/problems
// @desc    Create a new problem
// @access  Private
router.post('/', [
  auth,
  body('title', 'Title is required').not().isEmpty(),
  body('platform', 'Platform is required').not().isEmpty(),
  body('difficulty', 'Difficulty is required').isIn(['easy', 'medium', 'hard']),
  body('status', 'Status is required').isIn(['solved', 'unsolved', 'review'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const {
      title,
      platform,
      difficulty,
      status,
      link,
      tags,
      notes,
      solution
    } = req.body;

    const newProblem = {
      id: Date.now().toString(),
      userId: req.user.id,
      title,
      platform,
      difficulty,
      status,
      link: link || '',
      tags: tags || [],
      notes: notes || '',
      solution: solution || '',
      dateAdded: new Date().toISOString()
    };

    problems.push(newProblem);
    res.json(newProblem);
  } catch (error) {
    console.error('Create problem error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/problems/:id
// @desc    Update a problem
// @access  Private
router.put('/:id', [
  auth,
  body('title', 'Title is required').not().isEmpty(),
  body('platform', 'Platform is required').not().isEmpty(),
  body('difficulty', 'Difficulty is required').isIn(['easy', 'medium', 'hard']),
  body('status', 'Status is required').isIn(['solved', 'unsolved', 'review'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const problemIndex = problems.findIndex(p => p.id === req.params.id && p.userId === req.user.id);
    
    if (problemIndex === -1) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    const {
      title,
      platform,
      difficulty,
      status,
      link,
      tags,
      notes,
      solution
    } = req.body;

    problems[problemIndex] = {
      ...problems[problemIndex],
      title,
      platform,
      difficulty,
      status,
      link: link || '',
      tags: tags || [],
      notes: notes || '',
      solution: solution || ''
    };

    res.json(problems[problemIndex]);
  } catch (error) {
    console.error('Update problem error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/problems/:id
// @desc    Delete a problem
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const problemIndex = problems.findIndex(p => p.id === req.params.id && p.userId === req.user.id);
    
    if (problemIndex === -1) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    problems.splice(problemIndex, 1);
    res.json({ message: 'Problem removed' });
  } catch (error) {
    console.error('Delete problem error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/problems/stats
// @desc    Get problem statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const userProblems = problems.filter(problem => problem.userId === req.user.id);
    
    const stats = {
      totalProblems: userProblems.length,
      solvedProblems: userProblems.filter(p => p.status === 'solved').length,
      unsolvedProblems: userProblems.filter(p => p.status === 'unsolved').length,
      toReviewProblems: userProblems.filter(p => p.status === 'review').length,
      problemsByDifficulty: {
        easy: userProblems.filter(p => p.difficulty === 'easy').length,
        medium: userProblems.filter(p => p.difficulty === 'medium').length,
        hard: userProblems.filter(p => p.difficulty === 'hard').length
      },
      problemsByPlatform: {},
      problemsByTag: {},
      lastUpdated: new Date().toISOString()
    };

    // Calculate platform stats
    userProblems.forEach(problem => {
      if (problem.platform) {
        stats.problemsByPlatform[problem.platform] = (stats.problemsByPlatform[problem.platform] || 0) + 1;
      }
    });

    // Calculate tag stats
    userProblems.forEach(problem => {
      if (problem.tags && Array.isArray(problem.tags)) {
        problem.tags.forEach(tag => {
          stats.problemsByTag[tag] = (stats.problemsByTag[tag] || 0) + 1;
        });
      }
    });

    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 