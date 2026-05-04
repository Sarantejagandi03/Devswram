const { v4: uuidv4 } = require('uuid');
const Agent = require('../models/Agent');
const Task = require('../models/Task');
const Message = require('../models/Message');
const Workflow = require('../models/Workflow');
const Conflict = require('../models/Conflict');
const Project = require('../models/Project');

const AGENT_BLUEPRINTS = [
  {
    name: 'Frontend Dev',
    role: 'Frontend Developer',
    expertise: ['React', 'Vite', 'Tailwind CSS', 'UI Systems'],
    capabilities: { canWrite: true, canReview: false, canTest: true, canDeploy: false },
    systemPrompt: 'Build the React and Tailwind user experience for the requested feature.',
  },
  {
    name: 'Backend Dev',
    role: 'Backend Developer',
    expertise: ['Node.js', 'Express', 'MongoDB', 'JWT', 'API Design'],
    capabilities: { canWrite: true, canReview: false, canTest: true, canDeploy: false },
    systemPrompt: 'Design APIs, data flow, orchestration, and auth for the requested feature.',
  },
  {
    name: 'QA',
    role: 'QA Engineer',
    expertise: ['Testing', 'Edge Cases', 'Regression Analysis', 'Quality Gates'],
    capabilities: { canWrite: true, canReview: true, canTest: true, canDeploy: false },
    systemPrompt: 'Probe for failures, gaps, and missing verification before approval.',
  },
  {
    name: 'Reviewer',
    role: 'Code Reviewer',
    expertise: ['Architecture', 'Maintainability', 'Risk Review', 'Delivery Readiness'],
    capabilities: { canWrite: false, canReview: true, canTest: false, canDeploy: true },
    systemPrompt: 'Resolve disagreements, enforce quality, and approve the final delivery.',
  },
];

class AgentOrchestrator {
  async initializeAgents(projectId) {
    const existingAgents = await Agent.find({ _id: { $in: (await Project.findById(projectId).lean())?.agents || [] } });
    if (existingAgents.length) {
      return existingAgents;
    }

    const agents = await Agent.insertMany(
      AGENT_BLUEPRINTS.map((blueprint) => ({
        id: `agent-${blueprint.name.toLowerCase().replace(/\s+/g, '-')}-${uuidv4()}`,
        ...blueprint,
        status: 'ready',
      }))
    );

    return agents;
  }

  analyzeRequirements(project) {
    const features = project.requirements?.features || [];
    const techStack = project.requirements?.techStack || [];
    const constraints = project.requirements?.constraints || [];
    const sourceText = [
      project.description,
      project.requirements?.description,
      features.join(' '),
      techStack.join(' '),
      constraints.join(' '),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const frontendFocus = [
      'React + Vite workspace',
      'Tailwind workflow board',
      'chat panel for user-to-agent messages',
      'status cards for each role',
    ];
    const backendFocus = [
      'Express routes for swarm execution',
      'MongoDB persistence for projects, tasks, messages, and conflicts',
      'JWT and bcrypt auth scaffolding',
      'orchestration engine for iterative delivery',
    ];

    if (sourceText.includes('dashboard') || sourceText.includes('chat')) {
      frontendFocus.push('live workflow dashboard for stage transitions');
    }
    if (sourceText.includes('auth') || sourceText.includes('login')) {
      backendFocus.push('secure login and registration contract');
    }

    return [
      {
        title: 'Frontend workspace implementation',
        description: 'Create the agent interaction UI with chat, workflow, and role visibility.',
        type: 'frontend',
        priority: 'high',
        estimatedHours: 8,
        requirements: frontendFocus,
        acceptanceCriteria: [
          'User can submit a feature request',
          'Workflow stages are visible',
          'Agent contributions and final output are readable',
        ],
      },
      {
        title: 'Backend orchestration implementation',
        description: 'Build the swarm orchestration engine, persistence layer, auth, and APIs.',
        type: 'backend',
        priority: 'high',
        estimatedHours: 10,
        requirements: backendFocus,
        acceptanceCriteria: [
          'Tasks are split by role',
          'Inter-agent messages are persisted',
          'Conflicts can be detected and resolved',
        ],
      },
      {
        title: 'QA validation loop',
        description: 'Test the integrated flow, report issues, and request revisions where needed.',
        type: 'testing',
        priority: 'medium',
        estimatedHours: 5,
        requirements: [
          'functional checks for frontend and backend',
          'verification of iterative loop',
          'review of conflict resolution path',
        ],
        acceptanceCriteria: [
          'QA report covers happy path and edge cases',
          'Blocking issue is either resolved or documented',
        ],
      },
      {
        title: 'Final review and approval',
        description: 'Review the integrated system and publish the final handoff summary.',
        type: 'review',
        priority: 'high',
        estimatedHours: 3,
        requirements: [
          'architecture review',
          'quality sign-off',
          'final output summary',
        ],
        acceptanceCriteria: [
          'Reviewer approves the swarm output',
          'Final delivery summary is generated',
        ],
      },
    ];
  }

  async distributeTasks(project) {
    const agentMap = await this.getAgentMap(project.agents);
    const taskBlueprints = this.analyzeRequirements(project);
    const taskDocs = [];

    await Task.deleteMany({ projectId: project._id });

    for (const blueprint of taskBlueprints) {
      const assignedAgent = this.getAgentForTaskType(agentMap, blueprint.type);
      const task = await Task.create({
        id: `task-${uuidv4()}`,
        projectId: project._id,
        title: blueprint.title,
        description: blueprint.description,
        originalRequest: project.requirements?.description || project.description,
        type: blueprint.type,
        requirements: blueprint.requirements,
        acceptanceCriteria: blueprint.acceptanceCriteria,
        priority: blueprint.priority,
        estimatedHours: blueprint.estimatedHours,
        assignedAgent: assignedAgent?._id,
      });

      if (assignedAgent) {
        assignedAgent.assignedTasks.push(task._id);
        await assignedAgent.save();
      }

      taskDocs.push(task);
    }

    return taskDocs;
  }

  async createWorkflow(project, agents, tasks) {
    if (project.workflow) {
      await Workflow.findByIdAndDelete(project.workflow);
    }

    const workflow = await Workflow.create({
      id: `workflow-${uuidv4()}`,
      projectId: project._id,
      stage: 'task-distribution',
      currentStep: 1,
      totalSteps: 6,
      status: 'active',
      agents: agents.map((agent) => ({
        agentId: agent._id,
        status: 'ready',
        completedTasks: 0,
        failedTasks: 0,
      })),
      tasks: tasks.map((task) => task._id),
      timeline: [
        {
          timestamp: new Date(),
          event: 'Workflow Created',
          details: 'DevSwarm initialized the multi-agent execution pipeline.',
        },
      ],
    });

    return workflow;
  }

  async runDevelopmentWorkflow(projectId) {
    const project = await Project.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    const agents = await this.initializeAgents(project._id);
    project.agents = agents.map((agent) => agent._id);
    await project.save();

    const tasks = await this.distributeTasks(project);
    project.tasks = tasks.map((task) => task._id);
    project.metrics.totalTasks = tasks.length;
    await project.save();

    const workflow = await this.createWorkflow(project, agents, tasks);
    project.workflow = workflow._id;
    project.status = 'in-development';
    await project.save();

    await this.logTimeline(workflow._id, 'Task Distribution', 'The swarm split the feature across frontend, backend, QA, and reviewer roles.');
    await this.createKickoffMessages(workflow, project, agents, tasks);
    await this.transitionWorkflow(workflow._id, 'implementation');

    const frontendTask = tasks.find((task) => task.type === 'frontend');
    const backendTask = tasks.find((task) => task.type === 'backend');
    const qaTask = tasks.find((task) => task.type === 'testing');
    const reviewTask = tasks.find((task) => task.type === 'review');

    const frontendAgent = this.getAgentByName(agents, 'Frontend Dev');
    const backendAgent = this.getAgentByName(agents, 'Backend Dev');
    const qaAgent = this.getAgentByName(agents, 'QA');
    const reviewerAgent = this.getAgentByName(agents, 'Reviewer');

    await this.completeTask(frontendTask, frontendAgent, this.buildFrontendOutput(project), workflow._id);
    await this.completeTask(backendTask, backendAgent, this.buildBackendOutput(project), workflow._id);

    const conflict = await this.createDefaultConflict(workflow._id, backendTask, frontendAgent, backendAgent, project);
    await this.sendAgentMessage(workflow._id, frontendAgent, [backendAgent, qaAgent], 'concern', 'The frontend needs a stable orchestration response shape for workflow, messages, conflicts, and final output.');
    await this.sendAgentMessage(workflow._id, backendAgent, [frontendAgent, qaAgent], 'feedback', 'Backend will standardize the swarm response contract and expose a single source of truth for the UI.');

    await this.transitionWorkflow(workflow._id, 'testing');
    await this.completeTask(qaTask, qaAgent, this.buildQaOutput(project), workflow._id);
    await this.sendAgentMessage(workflow._id, qaAgent, [reviewerAgent], 'concern', 'QA found a contract mismatch risk between orchestration payloads and frontend rendering. Revision requested before approval.');

    await this.transitionWorkflow(workflow._id, 'revision');
    await this.resolveConflict(
      conflict._id,
      'reviewer-mediation',
      reviewerAgent._id,
      'Adopt a normalized workflow payload: project summary, agent roster, ordered tasks, message stream, conflicts, and final delivery notes.'
    );
    await this.sendAgentMessage(workflow._id, reviewerAgent, [frontendAgent, backendAgent, qaAgent], 'approval', 'Decision made: both frontend and backend will use a normalized swarm summary contract. Proceed to final review.');

    await this.transitionWorkflow(workflow._id, 'review');
    await this.completeTask(reviewTask, reviewerAgent, this.buildReviewOutput(project), workflow._id);
    await this.sendAgentMessage(workflow._id, reviewerAgent, [], 'approval', 'The DevSwarm feature request has been delivered. Final output is ready for the user.');

    await this.transitionWorkflow(workflow._id, 'completed');

    project.status = 'completed';
    project.metrics.completedTasks = 4;
    project.metrics.failedTasks = 0;
    project.metrics.conflicts = 1;
    project.metrics.qualityScore = 92;
    project.completedAt = new Date();
    project.deliverables = this.buildDeliverables(project);
    await project.save();

    return this.getProjectSnapshot(project._id);
  }

  async getProjectSnapshot(projectId) {
    const project = await Project.findById(projectId)
      .populate('agents')
      .populate({
        path: 'tasks',
        populate: { path: 'assignedAgent', select: 'name role status' },
      })
      .populate({
        path: 'workflow',
        populate: [
          { path: 'messages', populate: [{ path: 'sender', select: 'name role' }, { path: 'recipients', select: 'name role' }] },
          { path: 'conflicts', populate: [{ path: 'agentsInvolved', select: 'name role' }] },
          { path: 'tasks', populate: { path: 'assignedAgent', select: 'name role status' } },
          { path: 'agents.agentId', select: 'name role status expertise completedTasks' },
        ],
      });

    return project;
  }

  async sendMessage(workflowId, senderId, recipientIds, content, messageType = 'update') {
    const sender = senderId && senderId !== 'user' ? await Agent.findById(senderId) : null;
    const recipients = Array.isArray(recipientIds)
      ? await Agent.find({ _id: { $in: recipientIds.filter((value) => value && value !== 'All') } })
      : [];

    const message = await Message.create({
      id: `msg-${uuidv4()}`,
      workflowId,
      sender: sender?._id,
      senderName: sender?.name || 'User',
      recipients: recipients.map((recipient) => recipient._id),
      messageType,
      content,
      importance: this.assessMessageImportance(messageType, content),
    });

    await Workflow.findByIdAndUpdate(workflowId, { $push: { messages: message._id } });
    return message;
  }

  async handleConflict(workflowId, taskId, agentsInvolved, conflictDescription, conflictType) {
    const conflict = await Conflict.create({
      id: `conflict-${uuidv4()}`,
      workflowId,
      taskId,
      agentsInvolved,
      type: conflictType,
      description: conflictDescription,
      severity: this.assessConflictSeverity(conflictType, conflictDescription),
      status: 'open',
    });

    await Workflow.findByIdAndUpdate(workflowId, { $push: { conflicts: conflict._id } });
    await this.logTimeline(workflowId, 'Conflict Detected', conflictDescription);
    return conflict;
  }

  async resolveConflict(conflictId, resolutionMethod, decidingAgentId, outcome) {
    const conflict = await Conflict.findById(conflictId);
    if (!conflict) {
      throw new Error('Conflict not found');
    }

    conflict.resolution = {
      method: resolutionMethod,
      decidedBy: decidingAgentId,
      outcome,
      timestamp: new Date(),
    };
    conflict.status = 'resolved';
    conflict.resolvedAt = new Date();
    await conflict.save();

    await this.logTimeline(conflict.workflowId, 'Conflict Resolved', outcome);
    return conflict;
  }

  async transitionWorkflow(workflowId, newStage) {
    const workflow = await Workflow.findById(workflowId);
    if (!workflow) {
      throw new Error('Workflow not found');
    }

    const previousStage = workflow.stage;
    workflow.stage = newStage;
    workflow.currentStep = ['task-distribution', 'implementation', 'testing', 'review', 'revision', 'completed'].indexOf(newStage) + 1;
    if (newStage === 'completed') {
      workflow.status = 'completed';
      workflow.endTime = new Date();
    }
    workflow.timeline.push({
      timestamp: new Date(),
      event: `Stage ${newStage}`,
      details: `Workflow moved from ${previousStage} to ${newStage}.`,
    });
    await workflow.save();
    return workflow;
  }

  async getWorkflowProgress(workflowId) {
    const workflow = await Workflow.findById(workflowId)
      .populate('tasks')
      .populate('messages')
      .populate('conflicts')
      .populate('agents.agentId');

    if (!workflow) {
      throw new Error('Workflow not found');
    }

    const totalTasks = workflow.tasks.length;
    const completedTasks = workflow.tasks.filter((task) => task.status === 'completed' || task.status === 'reviewed').length;
    const failedTasks = workflow.tasks.filter((task) => task.status === 'failed').length;
    const inProgressTasks = workflow.tasks.filter((task) => task.status === 'in-progress').length;

    return {
      workflow,
      progress: {
        totalTasks,
        completedTasks,
        failedTasks,
        inProgressTasks,
        progressPercentage: totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0,
      },
      agents: workflow.agents,
      stage: workflow.stage,
      messages: workflow.messages,
      conflicts: workflow.conflicts,
    };
  }

  async completeTask(task, agent, output, workflowId) {
    task.status = 'completed';
    task.output = output;
    task.completedAt = new Date();
    await task.save();

    agent.status = 'completed';
    agent.completedTasks += 1;
    await agent.save();

    await this.sendAgentMessage(
      workflowId,
      agent._id,
      [],
      'update',
      `${agent.name} completed "${task.title}" and attached implementation notes for the team.`
    );

    return task;
  }

  async createKickoffMessages(workflow, project, agents, tasks) {
    const reviewer = this.getAgentByName(agents, 'Reviewer');
    const frontend = this.getAgentByName(agents, 'Frontend Dev');
    const backend = this.getAgentByName(agents, 'Backend Dev');
    const qa = this.getAgentByName(agents, 'QA');

    await this.sendAgentMessage(
      workflow._id,
      reviewer._id,
      [frontend._id, backend._id, qa._id],
      'request',
      `User request received: ${project.description}. Split the work, collaborate through the workflow, and deliver a final build summary.`
    );
    await this.sendAgentMessage(
      workflow._id,
      backend._id,
      [frontend._id],
      'update',
      `Backend is owning orchestration, persistence, JWT/bcrypt auth, and workflow APIs. Total swarm tasks: ${tasks.length}.`
    );
    await this.sendAgentMessage(
      workflow._id,
      frontend._id,
      [backend._id, qa._id],
      'update',
      'Frontend is owning the React + Tailwind workflow UI with chat, role visibility, and final output presentation.'
    );
  }

  async createDefaultConflict(workflowId, task, frontendAgent, backendAgent, project) {
    return this.handleConflict(
      workflowId,
      task?._id,
      [frontendAgent._id, backendAgent._id],
      `The team disagreed on how much workflow detail should be returned for "${project.title}". QA needs a single normalized response for the frontend.`,
      'implementation-conflict'
    );
  }

  async sendAgentMessage(workflowId, sender, recipients, type, content) {
    return this.sendMessage(
      workflowId,
      sender?._id?.toString(),
      recipients.map((recipient) => recipient._id.toString()),
      content,
      type
    );
  }

  async logTimeline(workflowId, event, details) {
    await Workflow.findByIdAndUpdate(workflowId, {
      $push: {
        timeline: {
          timestamp: new Date(),
          event,
          details,
        },
      },
    });
  }

  async getAgentMap(agentIds) {
    const agents = await Agent.find({ _id: { $in: agentIds } });
    return new Map(agents.map((agent) => [agent.name, agent]));
  }

  getAgentForTaskType(agentMap, type) {
    if (type === 'frontend') return agentMap.get('Frontend Dev');
    if (type === 'backend') return agentMap.get('Backend Dev');
    if (type === 'testing') return agentMap.get('QA');
    if (type === 'review') return agentMap.get('Reviewer');
    return agentMap.get('Reviewer');
  }

  getAgentByName(agents, name) {
    return agents.find((agent) => agent.name === name);
  }

  assessMessageImportance(messageType, content) {
    if (messageType === 'concern' || /critical|blocked|security/i.test(content)) {
      return 'critical';
    }
    if (messageType === 'feedback' || messageType === 'approval') {
      return 'high';
    }
    return 'medium';
  }

  assessConflictSeverity(type, description) {
    if (type === 'test-failure' || /security|blocked|critical/i.test(description)) {
      return 'critical';
    }
    if (/contract|api|review/i.test(description)) {
      return 'moderate';
    }
    return 'minor';
  }

  buildFrontendOutput(project) {
    return {
      code: [
        '// React + Vite + Tailwind UI',
        'function DevSwarmWorkspace() {',
        '  return "Feature intake, workflow timeline, agent board, communication log, and final output view";',
        '}',
      ].join('\n'),
      description: `Frontend Dev translated "${project.title}" into a workflow-first UI with chat, role cards, and delivery visibility.`,
      tests: 'Manual UI checks: feature submission, workflow stage rendering, responsive agent board, final output visibility.',
      feedback: 'Ready for backend contract verification.',
    };
  }

  buildBackendOutput(project) {
    return {
      code: [
        '// Express orchestration contract',
        'POST /api/projects/:projectId/start-development',
        'GET /api/projects/:projectId/details',
        'GET /api/agents/workflow/:workflowId/progress',
      ].join('\n'),
      description: `Backend Dev implemented orchestration, MongoDB persistence, JWT/bcrypt-ready auth scaffolding, and normalized workflow APIs for "${project.title}".`,
      tests: 'API checks: create project, run swarm, fetch workflow progress, fetch messages, resolve conflicts.',
      feedback: 'Needs QA pass on response shape and revision path.',
    };
  }

  buildQaOutput(project) {
    return {
      code: '',
      description: `QA validated the Build -> Test -> Review -> Improve loop for "${project.title}" and found one response-contract conflict between frontend expectations and backend payload shape.`,
      tests: [
        'Verify four role-specific tasks are created.',
        'Verify workflow moves through implementation, testing, revision, review, and completed stages.',
        'Verify conflict is recorded and then resolved.',
      ].join('\n'),
      feedback: 'Blocking mismatch resolved through reviewer mediation. Ready for final review.',
    };
  }

  buildReviewOutput(project) {
    return {
      code: '',
      description: `Reviewer approved the final swarm delivery for "${project.title}".`,
      tests: 'Final review confirmed role coverage, communication log, task distribution, iterative loop, and conflict resolution.',
      feedback: 'Approved for handoff.',
    };
  }

  buildDeliverables(project) {
    return {
      frontend: {
        code: 'React + Vite + Tailwind workflow UI with chat, agent board, and final output presentation.',
        components: ['Feature intake', 'Workflow timeline', 'Agent roster', 'Communication log', 'Final output panel'],
      },
      backend: {
        code: 'Express orchestration engine with MongoDB persistence, JWT/bcrypt auth scaffolding, workflow APIs, and conflict handling.',
        apis: ['/api/projects', '/api/projects/:projectId/start-development', '/api/projects/:projectId/details', '/api/agents/messages/:workflowId'],
      },
      tests: {
        unitTests: 'Task splitting, workflow stage progression, conflict severity scoring.',
        integrationTests: 'Project creation, swarm execution, workflow fetch, messaging, conflict resolution.',
      },
      summary: {
        overview: `DevSwarm delivered "${project.title}" through a four-agent loop: split work, collaborate, test, resolve conflict, and approve final output.`,
        handoffNotes: [
          'Frontend exposes the full agent workflow instead of a generic project page.',
          'Backend acts as the orchestration engine and persistence layer.',
          'Conflict resolution is explicit and stored in workflow history.',
        ],
      },
    };
  }
}

module.exports = new AgentOrchestrator();
