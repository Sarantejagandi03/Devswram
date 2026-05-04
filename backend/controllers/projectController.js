const { v4: uuidv4 } = require('uuid');
const Project = require('../models/Project');
const Agent = require('../models/Agent');
const Task = require('../models/Task');
const Workflow = require('../models/Workflow');
const Message = require('../models/Message');
const Conflict = require('../models/Conflict');
const agentOrchestrator = require('../utils/agentOrchestrator');
const { getAgentFrameworkStatus } = require('../utils/agentFramework');

/**
 * Create new project
 */
exports.createProject = async (req, res) => {
  try {
    const { title, description, features, techStack, constraints } = req.body;

    const project = new Project({
      id: `project-${uuidv4()}`,
      title,
      description,
      owner: req.user._id,
      requirements: {
        description,
        features: features || [],
        techStack: techStack || [],
        constraints: constraints || []
      },
      status: 'planning',
      metrics: {
        totalTasks: 0,
        completedTasks: 0,
        failedTasks: 0,
        conflicts: 0,
        timeSpent: 0,
        qualityScore: 0
      }
    });

    await project.save();

    res.status(201).json({
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all projects
 */
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user._id }).populate('workflow').lean();

    res.status(200).json({
      count: projects.length,
      projects
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get single project
 */
exports.getProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findOne({ _id: projectId, owner: req.user._id })
      .populate('agents')
      .populate('tasks')
      .populate('workflow');

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Start development workflow for a project
 */
exports.startDevelopment = async (req, res) => {
  try {
    const { projectId } = req.body;

    const project = await Project.findOne({ _id: projectId, owner: req.user._id });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const snapshot = await agentOrchestrator.runDevelopmentWorkflow(projectId);

    res.status(200).json({
      message: 'Development workflow completed',
      project: snapshot
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get project with full details
 */
exports.getProjectDetails = async (req, res) => {
  try {
    const { projectId } = req.params;

    const ownedProject = await Project.findOne({ _id: projectId, owner: req.user._id }).select('_id');
    if (!ownedProject) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const project = await agentOrchestrator.getProjectSnapshot(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const completedTasks = project.tasks.filter((task) => task.status === 'completed' || task.status === 'reviewed').length;
    const failedTasks = project.tasks.filter((task) => task.status === 'failed').length;
    const progress = {
      total: project.tasks.length,
      completed: completedTasks,
      failed: failedTasks,
      percentage: project.tasks.length > 0 ? Math.round((completedTasks / project.tasks.length) * 100) : 0,
    };

    res.status(200).json({
      project: {
        _id: project._id,
        id: project.id,
        title: project.title,
        description: project.description,
        status: project.status,
        requirements: project.requirements,
        metrics: project.metrics,
        progress,
        deliverables: project.deliverables,
        agents: project.agents,
        tasks: project.tasks,
        workflow: project.workflow,
        messages: project.workflow?.messages || [],
        conflicts: project.workflow?.conflicts || [],
        framework: getAgentFrameworkStatus(),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update project
 */
exports.updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, status } = req.body;

    const project = await Project.findOneAndUpdate(
      { _id: projectId, owner: req.user._id },
      { 
        title, 
        description,
        status,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.status(200).json({
      message: 'Project updated',
      project
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete project
 */
exports.deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findOneAndDelete({ _id: projectId, owner: req.user._id });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Clean up associated agents, tasks, workflows
    await Agent.deleteMany({ _id: { $in: project.agents } });
    await Task.deleteMany({ _id: { $in: project.tasks } });
    await Message.deleteMany({ workflowId: project.workflow });
    await Conflict.deleteMany({ workflowId: project.workflow });
    if (project.workflow) {
      await Workflow.findByIdAndDelete(project.workflow);
    }

    res.status(200).json({
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Complete project
 */
exports.completeProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findOne({ _id: projectId, owner: req.user._id });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    project.status = 'completed';
    project.completedAt = new Date();
    
    // Calculate final metrics
    const tasks = await Task.find({ projectId });
    project.metrics.completedTasks = tasks.filter(t => t.status === 'completed').length;
    project.metrics.failedTasks = tasks.filter(t => t.status === 'failed').length;

    await project.save();

    res.status(200).json({
      message: 'Project completed',
      project: {
        id: project.id,
        status: project.status,
        metrics: project.metrics
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
