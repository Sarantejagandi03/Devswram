const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  name: {
    type: String,
    required: true,
    enum: ['Frontend Dev', 'Backend Dev', 'QA', 'Reviewer']
  },
  role: {
    type: String,
    required: true
  },
  expertise: [String],
  status: {
    type: String,
    enum: ['ready', 'idle', 'working', 'reviewing', 'blocked', 'completed'],
    default: 'ready'
  },
  capabilities: {
    canWrite: Boolean,
    canReview: Boolean,
    canTest: Boolean,
    canDeploy: Boolean
  },
  assignedTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  }],
  completedTasks: {
    type: Number,
    default: 0
  },
  model: {
    type: String,
    default: 'gpt-4'
  },
  systemPrompt: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Agent', agentSchema);
