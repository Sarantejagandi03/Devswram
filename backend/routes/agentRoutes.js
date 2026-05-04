const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

// Agent Management
router.post('/initialize', agentController.initializeAgents);
router.get('/:agentId', agentController.getAgent);
router.get('/project/:projectId/agents', agentController.getProjectAgents);

// Task Management
router.post('/tasks/distribute', agentController.distributeTasks);
router.post('/tasks/assign', agentController.assignTask);
router.post('/tasks/execute', agentController.executeTask);
router.post('/tasks/:taskId/review', agentController.reviewTask);

// Workflow Management
router.post('/workflow/start', agentController.startWorkflow);
router.get('/workflow/:workflowId/progress', agentController.getWorkflowProgress);
router.get('/workflow/:workflowId/tasks', agentController.getWorkflowTasks);
router.post('/workflow/transition', agentController.transitionWorkflow);

// Communication
router.post('/messages/send', agentController.sendMessage);
router.get('/messages/:workflowId', agentController.getWorkflowMessages);

// Conflict Resolution
router.post('/conflicts/report', agentController.reportConflict);
router.post('/conflicts/resolve', agentController.resolveConflict);

// Project Summary
router.get('/project/:projectId/summary', agentController.getProjectSummary);

module.exports = router;
