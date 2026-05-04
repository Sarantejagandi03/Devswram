const { v4: uuidv4 } = require('uuid');
const Agent = require('../models/Agent');
const Task = require('../models/Task');
const Project = require('../models/Project');
const Workflow = require('../models/Workflow');
const Message = require('../models/Message');
const Conflict = require('../models/Conflict');
const agentOrchestrator = require('../utils/agentOrchestrator');
/**
 * Initialize agents for a new project
 */
exports.initializeAgents = async (req, res) => {
  try {
    const { projectId } = req.body;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Initialize agents
    const agents = await agentOrchestrator.initializeAgents(projectId);
    
    // Add agents to project
    project.agents = agents.map(a => a._id);
    await project.save();

    res.status(200).json({
      message: 'Agents initialized successfully',
      agents: agents.map(a => ({
        id: a.id,
        name: a.name,
        role: a.role,
        expertise: a.expertise
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Distribute tasks to agents based on requirements
 */
exports.distributeTasks = async (req, res) => {
  try {
    const { projectId, requirements } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Distribute tasks
    const taskAssignments = await agentOrchestrator.distributeTasks(projectId, requirements);

    // Update project
    const tasks = await Task.find({ projectId });
    project.tasks = tasks.map(t => t._id);
    project.requirements.description = requirements;
    await project.save();

    res.status(200).json({
      message: 'Tasks distributed successfully',
      assignments: taskAssignments,
      totalTasks: taskAssignments.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create and start workflow for a project
 */
exports.startWorkflow = async (req, res) => {
  try {
    const { projectId } = req.body;

    const project = await Project.findById(projectId).populate('agents').populate('tasks');
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Create workflow
    const workflow = await agentOrchestrator.createWorkflow(
      projectId,
      project.agents,
      project.tasks
    );

    // Update project
    project.workflow = workflow._id;
    project.status = 'in-development';
    await project.save();

    res.status(200).json({
      message: 'Workflow started',
      workflow: {
        id: workflow.id,
        stage: workflow.stage,
        status: workflow.status,
        totalTasks: workflow.totalSteps
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get agent details
 */
exports.getAgent = async (req, res) => {
  try {
    const { agentId } = req.params;

    const agent = await Agent.findById(agentId)
      .populate('assignedTasks')
      .lean();

    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    res.status(200).json(agent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all agents for a project
 */
exports.getProjectAgents = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId).populate('agents');
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const agents = project.agents || [];

    res.status(200).json({
      count: agents.length,
      agents: agents.map(a => ({
        id: a.id,
        name: a.name,
        role: a.role,
        status: a.status,
        completedTasks: a.completedTasks,
        expertise: a.expertise
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Assign task to agent
 */
exports.assignTask = async (req, res) => {
  try {
    const { taskId, agentId } = req.body;

    const task = await Task.findById(taskId);
    const agent = await Agent.findById(agentId);

    if (!task || !agent) {
      return res.status(404).json({ error: 'Task or Agent not found' });
    }

    task.assignedAgent = agent._id;
    agent.assignedTasks.push(task._id);

    await task.save();
    await agent.save();

    res.status(200).json({
      message: 'Task assigned',
      task: task._id,
      agent: agent._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Execute task - simulate agent work
 */
exports.executeTask = async (req, res) => {
  try {
    const { taskId, agentId } = req.body;

    const task = await Task.findById(taskId);
    const agent = await Agent.findById(agentId);

    if (!task || !agent) {
      return res.status(404).json({ error: 'Task or Agent not found' });
    }

    const output = {
      code: `// ${agent.name}\n// ${task.title}\n// Placeholder execution result for swarm simulation.`,
      description: `${agent.name} completed the task "${task.title}" during manual execution.`,
      tests: task.type === 'testing' ? 'QA checks completed for task execution.' : '',
      feedback: task.type === 'review' ? 'Reviewer approved the manually executed task.' : 'Execution complete.',
    };

    // Update task
    task.status = 'completed';
    task.output = output;
    task.completedAt = new Date();
    agent.completedTasks += 1;

    await task.save();
    await agent.save();

    res.status(200).json({
      message: 'Task executed successfully',
      task: {
        id: task.id,
        title: task.title,
        status: task.status,
        output
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Send message between agents
 */
exports.sendMessage = async (req, res) => {
  try {
    const { workflowId, senderId, recipientIds, content, messageType } = req.body;

    const message = await agentOrchestrator.sendMessage(
      workflowId,
      senderId,
      recipientIds,
      content,
      messageType
    );

    // Update workflow
    const workflow = await Workflow.findById(workflowId);
    if (workflow) {
      workflow.messages.push(message._id);
      await workflow.save();
    }

    res.status(200).json({
      message: 'Message sent',
      messageId: message.id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get workflow messages
 */
exports.getWorkflowMessages = async (req, res) => {
  try {
    const { workflowId } = req.params;

    const messages = await Message.find({ workflowId })
      .populate('sender', 'name')
      .populate('recipients', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: messages.length,
      messages
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Report conflict between agents
 */
exports.reportConflict = async (req, res) => {
  try {
    const { workflowId, taskId, agentsInvolved, description, type } = req.body;

    const conflict = await agentOrchestrator.handleConflict(
      workflowId,
      taskId,
      agentsInvolved,
      description,
      type
    );

    res.status(201).json({
      message: 'Conflict reported',
      conflict: {
        id: conflict.id,
        severity: conflict.severity,
        status: conflict.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Resolve conflict
 */
exports.resolveConflict = async (req, res) => {
  try {
    const { conflictId, resolutionMethod, decidingAgentId, outcome } = req.body;

    const conflict = await agentOrchestrator.resolveConflict(
      conflictId,
      resolutionMethod,
      decidingAgentId,
      outcome
    );

    res.status(200).json({
      message: 'Conflict resolved',
      conflict: {
        id: conflict.id,
        status: conflict.status,
        resolution: conflict.resolution
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get workflow progress
 */
exports.getWorkflowProgress = async (req, res) => {
  try {
    const { workflowId } = req.params;

    const progress = await agentOrchestrator.getWorkflowProgress(workflowId);

    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Transition workflow stage
 */
exports.transitionWorkflow = async (req, res) => {
  try {
    const { workflowId, newStage } = req.body;

    const workflow = await agentOrchestrator.transitionWorkflow(workflowId, newStage);

    res.status(200).json({
      message: 'Workflow transitioned',
      workflow: {
        id: workflow.id,
        stage: workflow.stage,
        status: workflow.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all tasks for a workflow
 */
exports.getWorkflowTasks = async (req, res) => {
  try {
    const { workflowId } = req.params;

    const workflow = await Workflow.findById(workflowId).populate('tasks');
    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    res.status(200).json({
      count: workflow.tasks.length,
      tasks: workflow.tasks
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Review task output
 */
exports.reviewTask = async (req, res) => {
  try {
    const { taskId, agentId } = req.body;

    const task = await Task.findById(taskId);
    const agent = await Agent.findById(agentId);

    if (!task || !agent) {
      return res.status(404).json({ error: 'Task or Agent not found' });
    }

    if (agent.name !== 'Reviewer') {
      return res.status(400).json({ error: 'Only Reviewer agent can review tasks' });
    }

    const review = `Reviewer checked "${task.title}" for architecture, clarity, and release readiness.`;
    
    task.status = 'reviewed';
    if (!task.output) task.output = {};
    task.output.review = review;

    await task.save();

    res.status(200).json({
      message: 'Task reviewed',
      review: {
        taskId: task.id,
        status: task.status,
        feedback: review
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get project summary
 */
exports.getProjectSummary = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId)
      .populate('agents')
      .populate('tasks')
      .populate('workflow');

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const completedTasks = project.tasks.filter(t => t.status === 'completed').length;
    const failedTasks = project.tasks.filter(t => t.status === 'failed').length;

    res.status(200).json({
      project: {
        id: project.id,
        title: project.title,
        status: project.status,
        progress: {
          totalTasks: project.tasks.length,
          completedTasks,
          failedTasks,
          percentage: (completedTasks / project.tasks.length) * 100
        },
        agentCount: project.agents.length,
        workflowStage: project.workflow?.stage || 'not-started'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
