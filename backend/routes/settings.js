const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// In-memory storage for settings (replace with database in production)
let userSettings = [];

// @route   GET /api/settings
// @desc    Get user settings
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let settings = userSettings.find(setting => setting.user === req.user.id);
    
    if (!settings) {
      // Create default settings if not found
      settings = {
        user: req.user.id,
        theme: 'light',
        codeTheme: 'monokai',
        fontSize: 14,
        autoSave: true,
        showLineNumbers: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      userSettings.push(settings);
    }
    
    res.json({
      theme: settings.theme,
      codeTheme: settings.codeTheme,
      fontSize: settings.fontSize,
      autoSave: settings.autoSave,
      showLineNumbers: settings.showLineNumbers
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/settings
// @desc    Update user settings
// @access  Private
router.put('/', auth, async (req, res) => {
  try {
    const { theme, codeTheme, fontSize, autoSave, showLineNumbers } = req.body;
    
    let settingsIndex = userSettings.findIndex(setting => setting.user === req.user.id);
    let settings;
    
    if (settingsIndex === -1) {
      // Create settings if not found
      settings = {
        user: req.user.id,
        theme: theme || 'light',
        codeTheme: codeTheme || 'monokai',
        fontSize: fontSize || 14,
        autoSave: autoSave !== undefined ? autoSave : true,
        showLineNumbers: showLineNumbers !== undefined ? showLineNumbers : true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      userSettings.push(settings);
    } else {
      // Update settings
      settings = userSettings[settingsIndex];
      settings.theme = theme || 'light';
      settings.codeTheme = codeTheme || 'monokai';
      settings.fontSize = fontSize || 14;
      settings.autoSave = autoSave !== undefined ? autoSave : true;
      settings.showLineNumbers = showLineNumbers !== undefined ? showLineNumbers : true;
      settings.updatedAt = new Date().toISOString();
      userSettings[settingsIndex] = settings;
    }

    res.json({
      theme: settings.theme,
      codeTheme: settings.codeTheme,
      fontSize: settings.fontSize,
      autoSave: settings.autoSave,
      showLineNumbers: settings.showLineNumbers
    });}
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;