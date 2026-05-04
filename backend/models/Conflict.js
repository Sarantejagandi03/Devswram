const mongoose = require('mongoose');

const conflictSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  workflowId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workflow',
    required: true
  },
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  },
  agentsInvolved: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent'
  }],
  severity: {
    type: String,
    enum: ['minor', 'moderate', 'critical'],
    default: 'moderate'
  },
  type: {
    type: String,
    enum: ['design-conflict', 'implementation-conflict', 'test-failure', 'approval-issue'],
    default: 'implementation-conflict'
  },
  description: String,
  positions: [{
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    },
    agentName: String,
    position: String,
    reasoning: String
  }],
  resolution: {
    method: String,
    decidedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    },
    outcome: String,
    timestamp: Date
  },
  status: {
    type: String,
    enum: ['open', 'under-review', 'resolved', 'escalated'],
    default: 'open'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: Date
});

module.exports = mongoose.model('Conflict', conflictSchema);
