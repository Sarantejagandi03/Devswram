const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  originalRequest: String,
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  assignedAgent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed', 'reviewed', 'failed'],
    default: 'pending'
  },
  type: {
    type: String,
    enum: ['frontend', 'backend', 'testing', 'review'],
    required: true
  },
  requirements: [String],
  acceptanceCriteria: [String],
  output: {
    code: String,
    description: String,
    tests: String,
    feedback: String
  },
  subtasks: [{
    title: String,
    completed: Boolean,
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    }
  }],
  dependencies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  }],
  estimatedHours: Number,
  actualHours: Number,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date
});

module.exports = mongoose.model('Task', taskSchema);
