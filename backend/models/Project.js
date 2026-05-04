const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  requirements: {
    description: String,
    features: [String],
    techStack: [String],
    constraints: [String]
  },
  status: {
    type: String,
    enum: ['planning', 'in-development', 'testing', 'review', 'completed'],
    default: 'planning'
  },
  workflow: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workflow'
  },
  tasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  }],
  agents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent'
  }],
  deliverables: {
    frontend: {
      code: String,
      components: [String]
    },
    backend: {
      code: String,
      apis: [String]
    },
    tests: {
      unitTests: String,
      integrationTests: String
    },
    summary: {
      overview: String,
      handoffNotes: [String]
    }
  },
  metrics: {
    totalTasks: Number,
    completedTasks: Number,
    failedTasks: Number,
    conflicts: Number,
    timeSpent: Number,
    qualityScore: Number
  },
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

module.exports = mongoose.model('Project', projectSchema);
