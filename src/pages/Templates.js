import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Copy, Check } from 'lucide-react';
import CodeEditor from '../components/CodeEditor';
import { loadTemplates, saveTemplates } from '../utils/storage';
import { TEMPLATE_CATEGORIES } from '../utils/constants';

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    code: ''
  });

  useEffect(() => {
    const loadData = () => {
      const templatesData = loadTemplates();
      setTemplates(templatesData);
    };

    loadData();
  }, []);

  const handleSaveTemplate = () => {
    if (!formData.name.trim() || !formData.code.trim()) {
      alert('Name and code are required');
      return;
    }

    const newTemplate = {
      id: selectedTemplate?.id || Date.now().toString(),
      ...formData,
      dateCreated: selectedTemplate?.dateCreated || new Date().toISOString(),
      dateModified: new Date().toISOString()
    };

    let updatedTemplates;
    if (isEditing) {
      updatedTemplates = templates.map(t => 
        t.id === selectedTemplate.id ? newTemplate : t
      );
    } else {
      updatedTemplates = [...templates, newTemplate];
    }

    setTemplates(updatedTemplates);
    saveTemplates(updatedTemplates);
    
    // Reset form
    setFormData({ name: '', category: '', description: '', code: '' });
    setSelectedTemplate(null);
    setIsEditing(false);
    setShowForm(false);
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate(template);
    setFormData({
      name: template.name,
      category: template.category,
      description: template.description,
      code: template.code
    });
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDeleteTemplate = (templateId) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      const updatedTemplates = templates.filter(t => t.id !== templateId);
      setTemplates(updatedTemplates);
      saveTemplates(updatedTemplates);
      
      if (selectedTemplate?.id === templateId) {
        setSelectedTemplate(null);
        setShowForm(false);
      }
    }
  };

  const handleCopyCode = async (template) => {
    try {
      await navigator.clipboard.writeText(template.code);
      setCopiedId(template.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleNewTemplate = () => {
    setFormData({ name: '', category: '', description: '', code: '' });
    setSelectedTemplate(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const getTemplatesByCategory = () => {
    const grouped = {};
    TEMPLATE_CATEGORIES.forEach(category => {
      grouped[category] = templates.filter(t => t.category === category);
    });
    return grouped;
  };

  const groupedTemplates = getTemplatesByCategory();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Code Templates</h1>
          <p className="text-gray-600">Manage your C++ competitive programming templates</p>
        </div>
        <button
          onClick={handleNewTemplate}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Template</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates List */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Templates</h3>
            
            {templates.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No templates yet</p>
                <button onClick={handleNewTemplate} className="btn-primary">
                  Create First Template
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {TEMPLATE_CATEGORIES.map(category => {
                  const categoryTemplates = groupedTemplates[category];
                  if (categoryTemplates.length === 0) return null;

                  return (
                    <div key={category} className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">{category}</h4>
                      <div className="space-y-1">
                        {categoryTemplates.map(template => (
                          <div
                            key={template.id}
                            className={`p-3 rounded-lg border cursor-pointer transition-colors duration-200 ${
                              selectedTemplate?.id === template.id
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                            onClick={() => setSelectedTemplate(template)}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h5 className="font-medium text-gray-900 text-sm">
                                  {template.name}
                                </h5>
                                {template.description && (
                                  <p className="text-xs text-gray-600 mt-1">
                                    {template.description}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center space-x-1 ml-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCopyCode(template);
                                  }}
                                  className="p-1 text-gray-400 hover:text-gray-600"
                                  title="Copy Code"
                                >
                                  {copiedId === template.id ? (
                                    <Check className="w-3 h-3 text-green-600" />
                                  ) : (
                                    <Copy className="w-3 h-3" />
                                  )}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditTemplate(template);
                                  }}
                                  className="p-1 text-gray-400 hover:text-primary-600"
                                  title="Edit Template"
                                >
                                  <Edit className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteTemplate(template.id);
                                  }}
                                  className="p-1 text-gray-400 hover:text-red-600"
                                  title="Delete Template"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Template Editor/Viewer */}
        <div className="lg:col-span-2">
          {showForm ? (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {isEditing ? 'Edit Template' : 'New Template'}
              </h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Template Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                      placeholder="e.g., Binary Search Template"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Select Category</option>
                      {TEMPLATE_CATEGORIES.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-field"
                    rows={2}
                    placeholder="Brief description of the template..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Code *
                  </label>
                  <CodeEditor
                    value={formData.code}
                    onChange={(value) => setFormData({ ...formData, code: value })}
                    height="400px"
                    placeholder="// Write your C++ template code here..."
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setSelectedTemplate(null);
                      setFormData({ name: '', category: '', description: '', code: '' });
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveTemplate}
                    className="btn-primary"
                  >
                    {isEditing ? 'Update Template' : 'Save Template'}
                  </button>
                </div>
              </div>
            </div>
          ) : selectedTemplate ? (
            <div className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedTemplate.name}
                  </h3>
                  {selectedTemplate.description && (
                    <p className="text-gray-600 mt-1">{selectedTemplate.description}</p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>Category: {selectedTemplate.category}</span>
                    <span>Modified: {new Date(selectedTemplate.dateModified).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopyCode(selectedTemplate)}
                    className="btn-secondary flex items-center space-x-1"
                  >
                    {copiedId === selectedTemplate.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleEditTemplate(selectedTemplate)}
                    className="btn-primary"
                  >
                    Edit
                  </button>
                </div>
              </div>
              
              <CodeEditor
                value={selectedTemplate.code}
                onChange={() => {}} // Read-only in view mode
                height="500px"
                readOnly={true}
              />
            </div>
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a Template
                </h3>
                <p className="text-gray-600 mb-6">
                  Choose a template from the list to view or edit its code
                </p>
                <button onClick={handleNewTemplate} className="btn-primary">
                  Create New Template
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Templates; 