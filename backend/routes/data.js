const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
let problems = [];
let templates = [];
let settings = {};

// @route   GET /api/data/export
// @desc    Export all user data
// @access  Private
router.get('/export', auth, async (req, res) => {
  try {
    const userProblems = problems.filter(problem => problem.userId === req.user.id);
    const userTemplates = templates.filter(template => template.userId === req.user.id);
    const userSettings = settings[req.user.id] || {};

    const exportData = {
      problems: userProblems,
      templates: userTemplates,
      settings: userSettings,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };

    res.json(exportData);
  } catch (error) {
    console.error('Export data error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/data/import
// @desc    Import user data
// @access  Private
router.post('/import', auth, async (req, res) => {
  try {
    const { problems: importedProblems, templates: importedTemplates, settings: importedSettings } = req.body;

    // Validate imported data
    if (!Array.isArray(importedProblems) || !Array.isArray(importedTemplates)) {
      return res.status(400).json({ message: 'Invalid data format' });
    }

    // Remove existing user data
    problems = problems.filter(problem => problem.userId !== req.user.id);
    templates = templates.filter(template => template.userId !== req.user.id);

    // Add imported data with user ID
    const userProblems = importedProblems.map(problem => ({
      ...problem,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      userId: req.user.id
    }));

    const userTemplates = importedTemplates.map(template => ({
      ...template,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      userId: req.user.id
    }));

    problems.push(...userProblems);
    templates.push(...userTemplates);
    settings[req.user.id] = importedSettings || {};

    res.json({ 
      message: 'Data imported successfully',
      importedProblems: userProblems.length,
      importedTemplates: userTemplates.length
    });
  } catch (error) {
    console.error('Import data error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 