const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
let templates = [];

// @route   GET /api/templates
// @desc    Get all templates for the authenticated user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const userTemplates = templates.filter(template => template.userId === req.user.id);
    res.json(userTemplates);
  } catch (error) {
    console.error('Get templates error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/templates/:id
// @desc    Get template by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const template = templates.find(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }
    
    res.json(template);
  } catch (error) {
    console.error('Get template error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/templates
// @desc    Create a new template
// @access  Private
router.post('/', [
  auth,
  body('name', 'Name is required').not().isEmpty(),
  body('category', 'Category is required').not().isEmpty(),
  body('code', 'Code is required').not().isEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { name, category, description, code } = req.body;

    const newTemplate = {
      id: Date.now().toString(),
      userId: req.user.id,
      name,
      category,
      description: description || '',
      code,
      createdAt: new Date().toISOString()
    };

    templates.push(newTemplate);
    res.json(newTemplate);
  } catch (error) {
    console.error('Create template error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/templates/:id
// @desc    Update a template
// @access  Private
router.put('/:id', [
  auth,
  body('name', 'Name is required').not().isEmpty(),
  body('category', 'Category is required').not().isEmpty(),
  body('code', 'Code is required').not().isEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const templateIndex = templates.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (templateIndex === -1) {
      return res.status(404).json({ message: 'Template not found' });
    }

    const { name, category, description, code } = req.body;

    templates[templateIndex] = {
      ...templates[templateIndex],
      name,
      category,
      description: description || '',
      code
    };

    res.json(templates[templateIndex]);
  } catch (error) {
    console.error('Update template error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/templates/:id
// @desc    Delete a template
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const templateIndex = templates.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (templateIndex === -1) {
      return res.status(404).json({ message: 'Template not found' });
    }

    templates.splice(templateIndex, 1);
    res.json({ message: 'Template removed' });
  } catch (error) {
    console.error('Delete template error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 