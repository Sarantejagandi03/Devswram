const mongoose = require('mongoose');

const workflowSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  stage: {
    type: String,
    enum: ['task-distribution', 'implementation', 'testing', 'review', 'revision', 'completed'],
    default: 'task-distribution'
  },
  currentStep: Number,
  totalSteps: Number,
  agents: [{
    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    },
    status: String,
    completedTasks: Number,
    failedTasks: Number
  }],
  tasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  }],
  messages: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message'
  }],
  conflicts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conflict'
  }],
  timeline: [{
    timestamp: Date,
    event: String,
    agent: String,
    details: String
  }],
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date,
  status: {
    type: String,
    enum: ['active', 'paused', 'completed', 'failed'],
    default: 'active'
  }
});

module.exports = mongoose.model('Workflow', workflowSchema);
