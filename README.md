# DevSwarm - Multi-Agent AI Developer Team 🤖👥

A comprehensive simulation of a collaborative AI development team with four specialized agents working together to design, implement, test, and review software features. This system demonstrates advanced multi-agent orchestration with conflict resolution, inter-agent communication, and iterative development cycles.

## 🎯 Project Overview

DevSwarm simulates a complete development workflow where AI agents with different roles collaborate to build features:

- **Frontend Developer Agent** - Creates React components and UI
- **Backend Developer Agent** - Designs APIs and database schemas  
- **QA Engineer Agent** - Writes tests and validates functionality
- **Code Reviewer Agent** - Reviews code quality and architecture

The agents communicate, resolve conflicts, and iterate until the feature meets quality standards.

## ✨ Key Features

### 1. Multi-Agent System
- **Four Specialized Agents**: Each with distinct roles and expertise
- **Agent Initialization**: Automatic setup with specific capabilities
- **Status Tracking**: Real-time monitoring of agent activities
- **Task Management**: Intelligent task assignment based on expertise

### 2. Task Distribution & Workflow
- **Intelligent Task Breaking**: Automatic decomposition of requirements
- **Dependency Management**: Tasks with prerequisite tracking
- **Iterative Cycles**: Build → Test → Review → Improve workflow
- **Stage Progression**: Task Distribution → Implementation → Testing → Review → Revision → Completion

### 3. Inter-Agent Communication
- **Message System**: Agents send updates, requests, feedback, and concerns
- **Message Types**:
  - `update` - Task progress updates
  - `request` - Requests for agent action
  - `feedback` - Comments and suggestions
  - `approval` - Approval or rejection
  - `concern` - Issues and problems
  - `suggestion` - Improvement ideas

### 4. Conflict Resolution
- **Detection**: Automatic identification of agent disagreements
- **Severity Assessment**: Minor, moderate, and critical conflicts
- **Resolution Methods**: Discussion, consensus, or reviewer decision
- **Timeline Tracking**: All conflicts logged with resolution

### 5. Real-time Monitoring
- **Workflow Progress**: Visual representation of development stages
- **Agent Board**: Real-time status of all agents
- **Chat Interface**: Inter-agent communication history
- **Metrics Dashboard**: Task completion, quality scores, time tracking

## 🏗️ Architecture

### Backend Structure
```
backend/
├── controllers/
│   ├── agentController.js      # Agent management & orchestration
│   └── projectController.js    # Project lifecycle management
├── models/
│   ├── Agent.js                # Agent definitions
│   ├── Task.js                 # Task management
│   ├── Project.js              # Project data
│   ├── Workflow.js             # Workflow state
│   ├── Message.js              # Inter-agent communication
│   └── Conflict.js             # Conflict tracking
├── routes/
│   ├── agentRoutes.js          # Agent endpoints
│   └── projectRoutes.js        # Project endpoints
└── utils/
    ├── agentOrchestrator.js    # Core orchestration engine
    └── llmIntegration.js       # OpenAI API integration
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main project dashboard
│   │   ├── ProjectDetail.jsx   # Project workflow view
│   │   ├── ProjectCard.jsx     # Project card component
│   │   ├── CreateProjectModal.jsx # Project creation
│   │   ├── WorkflowView.jsx    # Workflow visualization
│   │   ├── AgentBoard.jsx      # Agent status display
│   │   └── ChatInterface.jsx   # Inter-agent chat
│   ├── store/
│   │   └── projectStore.js     # Zustand state management
│   └── App.jsx                 # Main application
```

## 🚀 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **OpenAI API** - LLM for agent intelligence
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Socket.io** - Real-time communication

## 📋 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)
- OpenAI API key
- npm or yarn package manager

### 1. Clone Repository
```bash
cd devswarm
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/devswarm

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key-here

# CORS
CORS_ORIGIN=http://localhost:5173
```

Start MongoDB:
```bash
# On Windows
mongod

# On macOS (with Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

Start backend:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start frontend:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 💡 How to Use

### Creating a Project

1. **Open Dashboard**
   - Navigate to `http://localhost:5173`
   - Click "New Project" button

2. **Fill Project Details**
   - Project Title
   - Description
   - Features (comma-separated or add individually)
   - Tech Stack
   - Constraints

3. **Submit**
   - Click "Create Project"
   - Project appears in dashboard

### Starting Development Workflow

1. **Open Project**
   - Click on project card
   - View project details

2. **Start Workflow**
   - Click "Start Workflow" button
   - Agents are initialized
   - Tasks are distributed
   - Workflow begins

3. **Monitor Progress**
   - **Workflow Tab**: View development stages
   - **Agents Tab**: Monitor agent status and expertise
   - **Communications Tab**: See inter-agent messages

### Interacting with Agents

Send messages to agents through the Communications tab:

1. **Select Message Type**
   - Update, Request, Feedback, Approval, Concern, Suggestion

2. **Select Recipient**
   - Individual agent or All Agents

3. **Send Message**
   - Type message
   - Click Send

## 🔄 Development Flow

### 1. Task Distribution Phase
- Requirements are analyzed
- Tasks created for Frontend Dev, Backend Dev, QA, and Reviewer
- Each agent assigned appropriate tasks
- Dependencies identified

### 2. Implementation Phase
- Frontend Dev creates React components
- Backend Dev designs API endpoints
- Both follow best practices
- Code generated with LLM assistance

### 3. Testing Phase
- QA writes test cases
- Integration tests created
- Edge cases covered
- Performance validated

### 4. Review Phase
- Reviewer examines code quality
- Architecture validated
- Best practices checked
- Suggestions provided

### 5. Revision Phase (if needed)
- Issues addressed
- Improvements implemented
- Tests updated
- Final review performed

### 6. Completion
- All tasks marked complete
- Metrics calculated
- Quality score determined
- Deliverables packaged

## 🤝 Agent Roles & Capabilities

### Frontend Developer
- **Role**: UI/UX Implementation
- **Expertise**: React, Tailwind CSS, JavaScript, HTML
- **Tasks**: Component creation, styling, responsive design
- **Capabilities**: Code writing, Testing, Reviews (limited)

### Backend Developer  
- **Role**: API & Database Design
- **Expertise**: Node.js, Express, MongoDB, API Design
- **Tasks**: API endpoints, data models, business logic
- **Capabilities**: Code writing, Testing, API design

### QA Engineer
- **Role**: Quality Assurance
- **Expertise**: Testing, Bug Detection, Test Design
- **Tasks**: Test case creation, validation, bug reports
- **Capabilities**: Code writing (tests), Testing, Code review

### Code Reviewer
- **Role**: Quality & Architecture Review
- **Expertise**: Code review, Best practices, Architecture
- **Tasks**: Code review, feedback, approval
- **Capabilities**: Code review, Deployment decisions

## 📊 Workflow Stages

```
Task Distribution → Implementation → Testing → Review → Revision → Completed
     (Stage 1)        (Stage 2)      (Stage 3)   (Stage 4)  (Stage 5)   (Stage 6)
```

Each stage has:
- Entry criteria
- Activity execution
- Quality checks
- Exit criteria
- Transition trigger

## 🔌 API Endpoints

### Agent Management
- `POST /api/agents/initialize` - Initialize agents
- `POST /api/agents/tasks/distribute` - Distribute tasks
- `POST /api/agents/tasks/execute` - Execute a task
- `POST /api/agents/tasks/:taskId/review` - Review task

### Workflow
- `POST /api/agents/workflow/start` - Start workflow
- `GET /api/agents/workflow/:id/progress` - Get workflow progress
- `POST /api/agents/workflow/transition` - Transition to next stage

### Communication
- `POST /api/agents/messages/send` - Send inter-agent message
- `GET /api/agents/messages/:workflowId` - Get workflow messages

### Conflict Resolution
- `POST /api/agents/conflicts/report` - Report conflict
- `POST /api/agents/conflicts/resolve` - Resolve conflict

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - List projects
- `GET /api/projects/:id` - Get project details
- `POST /api/projects/:id/start-development` - Start development

## ⚙️ Configuration

### Agent Configuration
Edit `backend/utils/agentOrchestrator.js` to customize:
- Agent capabilities
- System prompts
- Expertise areas
- Default settings

### LLM Configuration  
Edit `backend/utils/llmIntegration.js` to:
- Change model (default: gpt-4)
- Adjust temperature and tokens
- Customize prompts
- Add fallback responses

### Workflow Configuration
Modify `backend/utils/agentOrchestrator.js` for:
- Stage definitions
- Stage transitions
- Quality criteria
- Timeout settings

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# Or restart MongoDB service
sudo systemctl restart mongod
```

### OpenAI API Errors
- Verify API key in `.env`
- Check API key has sufficient credits
- Ensure correct model name specified

### Frontend Not Loading
- Clear browser cache: Ctrl+Shift+Delete
- Restart dev server: `npm run dev`
- Check console for errors: F12

### Agent Not Responding
- Check backend logs
- Verify agent was initialized
- Check workflow status
- Restart backend service

## 📈 Metrics & Monitoring

Track project metrics:
- **Task Completion**: % of tasks done
- **Quality Score**: Code review ratings
- **Time Spent**: Total hours
- **Conflict Resolution**: Disputes handled
- **Agent Efficiency**: Tasks per agent

## 🎓 Example Workflow

1. **Project Creation**
   ```
   "Build a user authentication system with React frontend and Express backend"
   ```

2. **Task Distribution**
   ```
   Frontend Dev → Create login/register forms
   Backend Dev → Create auth APIs and JWT
   QA → Write auth flow tests
   Reviewer → Review security and architecture
   ```

3. **Implementation**
   ```
   Agents work in parallel
   Frontend creates React forms
   Backend creates Express endpoints
   Both implement security measures
   ```

4. **Communication**
   ```
   Frontend: "Created login form, waiting for API"
   Backend: "API ready at /api/auth/login"
   QA: "Tests passing, all endpoints work"
   Reviewer: "Code looks good, approve deployment"
   ```

5. **Completion**
   ```
   ✅ Authentication system ready
   📊 All tests pass
   👍 Code reviewed
   🚀 Ready for deployment
   ```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Contributing

To extend DevSwarm:

1. Add new agent types in `models/Agent.js`
2. Extend orchestrator in `utils/agentOrchestrator.js`
3. Add controllers for new features
4. Create corresponding frontend components
5. Update routes and API endpoints

## 📝 License

MIT License - feel free to use for learning and projects

## 🙋 Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check backend/frontend logs
4. Verify environment configuration

---

**Created with ❤️ for Multi-Agent AI Development**

Last Updated: 2024

4. View the final output and agent communications

## Agent Roles

- **Frontend Dev**: Handles UI/UX implementation
- **Backend Dev**: Manages server-side logic and APIs
- **QA**: Tests functionality and identifies issues
- **Reviewer**: Reviews code quality and suggests improvements

## Workflow

1. User submits feature request
2. System distributes tasks to agents
3. Agents work in parallel on their assigned tasks
4. Agents communicate and collaborate
5. Iterative review and improvement cycle
6. Conflict resolution if disagreements occur
7. Final output generation