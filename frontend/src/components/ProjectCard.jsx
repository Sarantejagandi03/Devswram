import React from 'react';
import { ArrowRight, Clock, Users } from 'lucide-react';

export default function ProjectCard({ project, onClick }) {
  const getStatusColor = (status) => {
    const colors = {
      'planning': 'bg-slate-500',
      'in-development': 'bg-blue-500',
      'testing': 'bg-yellow-500',
      'review': 'bg-purple-500',
      'completed': 'bg-green-500'
    };
    return colors[status] || 'bg-slate-500';
  };

  const getProgressPercentage = () => {
    if (!project.metrics) return 0;
    const total = project.metrics.totalTasks || 1;
    const completed = project.metrics.completedTasks || 0;
    return Math.round((completed / total) * 100);
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-blue-500 rounded-lg p-6 transition-all duration-300 transform hover:scale-105"
    >
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm mt-1 line-clamp-2">
          {project.description}
        </p>
      </div>

      {/* Status Badge */}
      <div className="mb-4">
        <span className={`${getStatusColor(project.status)} text-white text-xs font-medium px-3 py-1 rounded-full`}>
          {project.status.replace('-', ' ')}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-slate-400">Progress</span>
          <span className="text-xs text-slate-300 font-medium">{getProgressPercentage()}%</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <Users size={16} className="text-blue-400" />
          <span>{project.agents?.length || 0} agents</span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <Clock size={16} className="text-blue-400" />
          <span>{project.metrics?.totalTasks || 0} tasks</span>
        </div>
      </div>

      {/* Footer */}
      <button className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-2 rounded-lg font-medium transition-all group-hover:gap-3">
        View Project
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
