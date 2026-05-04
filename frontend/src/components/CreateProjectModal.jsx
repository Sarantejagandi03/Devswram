import React, { useState } from 'react';
import { useProjectStore } from '../store/projectStore';
import { X, Loader } from 'lucide-react';

export default function CreateProjectModal({ onClose, onSuccess }) {
  const { createProject, loading } = useProjectStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    features: [],
    techStack: [],
    constraints: []
  });

  const [inputValues, setInputValues] = useState({
    feature: '',
    tech: '',
    constraint: ''
  });

  const handleAddFeature = () => {
    if (inputValues.feature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, inputValues.feature]
      }));
      setInputValues(prev => ({ ...prev, feature: '' }));
    }
  };

  const handleAddTech = () => {
    if (inputValues.tech.trim()) {
      setFormData(prev => ({
        ...prev,
        techStack: [...prev.techStack, inputValues.tech]
      }));
      setInputValues(prev => ({ ...prev, tech: '' }));
    }
  };

  const handleAddConstraint = () => {
    if (inputValues.constraint.trim()) {
      setFormData(prev => ({
        ...prev,
        constraints: [...prev.constraints, inputValues.constraint]
      }));
      setInputValues(prev => ({ ...prev, constraint: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProject(formData);
      onSuccess();
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">Create New Project</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              placeholder="e.g., E-commerce Platform"
            />
          </div>

          {/* Project Description */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none"
              placeholder="Describe what you want to build..."
              rows="4"
            />
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Features
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={inputValues.feature}
                onChange={(e) => setInputValues(prev => ({ ...prev, feature: e.target.value }))}
                className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                placeholder="Add a feature..."
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.features.map((feature, idx) => (
                <span
                  key={idx}
                  className="bg-blue-500/20 border border-blue-500 text-blue-300 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {feature}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        features: prev.features.filter((_, i) => i !== idx)
                      }))
                    }
                    className="hover:text-blue-200"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Tech Stack
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={inputValues.tech}
                onChange={(e) => setInputValues(prev => ({ ...prev, tech: e.target.value }))}
                className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                placeholder="Add technology..."
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="bg-purple-500/20 border border-purple-500 text-purple-300 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        techStack: prev.techStack.filter((_, i) => i !== idx)
                      }))
                    }
                    className="hover:text-purple-200"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Constraints */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Constraints
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={inputValues.constraint}
                onChange={(e) => setInputValues(prev => ({ ...prev, constraint: e.target.value }))}
                className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                placeholder="Add a constraint..."
              />
              <button
                type="button"
                onClick={handleAddConstraint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.constraints.map((constraint, idx) => (
                <span
                  key={idx}
                  className="bg-red-500/20 border border-red-500 text-red-300 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {constraint}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        constraints: prev.constraints.filter((_, i) => i !== idx)
                      }))
                    }
                    className="hover:text-red-200"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition disabled:opacity-50"
            >
              {loading && <Loader size={16} className="animate-spin" />}
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
