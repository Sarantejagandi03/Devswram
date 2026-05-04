const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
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
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    required: false
  },
  senderName: String,
  recipients: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent'
  }],
  messageType: {
    type: String,
    enum: ['update', 'request', 'feedback', 'approval', 'concern', 'suggestion'],
    default: 'update'
  },
  content: {
    type: String,
    required: true
  },
  relatedTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  }],
  attachments: [{
    type: String,
    url: String
  }],
  responses: [{
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent'
    },
    agentName: String,
    response: String,
    timestamp: Date
  }],
  importance: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  resolved: {
    type: Boolean,
    default: false
  },
  resolutionMethod: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Message', messageSchema);
