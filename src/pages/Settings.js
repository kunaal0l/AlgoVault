import React, { useState, useEffect } from 'react';
import { Save, Download, Upload, Trash2 } from 'lucide-react';
import { loadSettings, saveSettings, loadProblems, loadTemplates } from '../utils/storage';
import { CODE_THEMES, FONT_SIZES } from '../utils/constants';
import { useTheme } from '../contexts/ThemeContext';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    theme: 'light',
    codeTheme: 'monokai',
    fontSize: 14,
    autoSave: true,
    showLineNumbers: true
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadUserSettings = () => {
      const userSettings = loadSettings();
      setSettings(userSettings);
    };

    loadUserSettings();
  }, []);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      saveSettings(settings);
      // Add a small delay to show the saving state
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleExportData = () => {
    try {
      const data = {
        problems: loadProblems(),
        templates: loadTemplates(),
        settings: settings,
        exportDate: new Date().toISOString()
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `algovault-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting data:', error);
      alert('Failed to export data. Please try again.');
    }
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (data.problems) {
          localStorage.setItem('algovault_problems', JSON.stringify(data.problems));
        }
        if (data.templates) {
          localStorage.setItem('algovault_templates', JSON.stringify(data.templates));
        }
        if (data.settings) {
          saveSettings(data.settings);
          setSettings(data.settings);
        }
        
        alert('Data imported successfully! Please refresh the page.');
      } catch (error) {
        console.error('Error importing data:', error);
        alert('Failed to import data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      try {
        localStorage.removeItem('algovault_problems');
        localStorage.removeItem('algovault_templates');
        localStorage.removeItem('algovault_settings');
        localStorage.removeItem('algovault_stats');
        alert('All data has been cleared. Please refresh the page.');
      } catch (error) {
        console.error('Error clearing data:', error);
        alert('Failed to clear data. Please try again.');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Customize your AlgoVault experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Appearance</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Theme Mode
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => !isDarkMode && toggleTheme()}
                  className={`px-4 py-2 rounded-lg border transition-colors duration-200 ${
                    !isDarkMode
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  Light Mode
                </button>
                <button
                  onClick={() => isDarkMode && toggleTheme()}
                  className={`px-4 py-2 rounded-lg border transition-colors duration-200 ${
                    isDarkMode
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  Dark Mode
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Editor Settings */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Code Editor</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Code Theme
              </label>
              <select
                value={settings.codeTheme}
                onChange={(e) => handleSettingChange('codeTheme', e.target.value)}
                className="input-field"
              >
                {CODE_THEMES.map(theme => (
                  <option key={theme} value={theme}>
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Font Size
              </label>
              <select
                value={settings.fontSize}
                onChange={(e) => handleSettingChange('fontSize', parseInt(e.target.value))}
                className="input-field"
              >
                {FONT_SIZES.map(size => (
                  <option key={size} value={size}>
                    {size}px
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="showLineNumbers"
                checked={settings.showLineNumbers}
                onChange={(e) => handleSettingChange('showLineNumbers', e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="showLineNumbers" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">
                Show line numbers
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="autoSave"
                checked={settings.autoSave}
                onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="autoSave" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">
                Auto-save changes
              </label>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Export Data
              </label>
              <p className="text-sm text-gray-600 mb-3">
                Download all your problems, templates, and settings as a backup file.
              </p>
              <button
                onClick={handleExportData}
                className="btn-secondary flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export Backup</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Import Data
              </label>
              <p className="text-sm text-gray-600 mb-3">
                Restore your data from a previously exported backup file.
              </p>
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
                id="import-file"
              />
              <label
                htmlFor="import-file"
                className="btn-secondary flex items-center space-x-2 cursor-pointer inline-block"
              >
                <Upload className="w-4 h-4" />
                <span>Import Backup</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Clear All Data
              </label>
              <p className="text-sm text-gray-600 mb-3">
                Permanently delete all problems, templates, and settings.
              </p>
              <button
                onClick={handleClearData}
                className="btn-secondary flex items-center space-x-2 text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="btn-primary flex items-center space-x-2"
        >
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </>
          )}
        </button>
      </div>

      {/* Info Section */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">About AlgoVault</h3>
        <p className="text-blue-800 text-sm">
          AlgoVault is a competitive programming tracker that helps you organize your problem-solving journey. 
          All data is stored locally in your browser for privacy and offline access.
        </p>
        <div className="mt-3 text-xs text-blue-700">
          <p>Version: 1.0.0</p>
          <p>Built with React, TailwindCSS, and ❤️ for the CP community</p>
        </div>
      </div>
    </div>
  );
};

export default Settings; 