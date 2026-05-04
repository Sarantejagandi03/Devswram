# DevSwarm API Documentation

Complete reference for all DevSwarm API endpoints.

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require authentication via JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Project Endpoints

### Create Project
```
POST /projects
Content-Type: application/json

{
  "title": "My Project",
  "description": "Project description",
  "features": ["Feature 1", "Feature 2"],
  "techStack": ["React", "Node.js", "MongoDB"],
  "constraints": ["Use MongoDB", "REST API"]
}

Response:
{
  "message": "Project created successfully",
  "project": {
    "id": "project-uuid",
    "title": "My Project",
    "status": "planning"
  }
}
```

### Get All Projects
```
GET /projects

Response:
{
  "count": 5,
  "projects": [
    {
      "_id": "...",
      "title": "Project 1",
      "status": "in-development",
      ...
    }
  ]
}
```

### Get Project by ID
```
GET /projects/:projectId

Response:
{
  "_id": "...",
  "title": "Project Name",
  "description": "...",
  "status": "planning",
  "agents": [...],
  "tasks": [...],
  ...
}
```

### Get Project Details
```
GET /projects/:projectId/details

Response:
{
  "project": {
    "id": "...",
    "title": "Project Name",
    "status": "in-development",
    "progress": {
      "total": 10,
      "completed": 5,
      "failed": 0,
      "percentage": 50
    },
    "agents": [
      {
        "id": "...",
        "name": "Frontend Dev",
        "status": "working",
        "completedTasks": 3
      }
    ],
    ...
  }
}
```

### Update Project
```
PUT /projects/:projectId
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-development"
}

Response:
{
  "message": "Project updated",
  "project": {...}
}
```

### Delete Project
```
DELETE /projects/:projectId

Response:
{
  "message": "Project deleted successfully"
}
```

### Complete Project
```
POST /projects/:projectId/complete

Response:
{
  "message": "Project completed",
  "project": {
    "id": "...",
    "status": "completed",
    "metrics": {...}
  }
}
```

---

## Agent Endpoints

### Initialize Agents
```
POST /agents/initialize
Content-Type: application/json

{
  "projectId": "project-uuid"
}

Response:
{
  "message": "Agents initialized successfully",
  "agents": [
    {
      "id": "agent-uuid",
      "name": "Frontend Dev",
      "role": "Frontend Developer",
      "expertise": ["React", "Tailwind CSS"]
    },
    ...
  ]
}
```

### Get Agent Details
```
GET /agents/:agentId

Response:
{
  "_id": "...",
  "id": "agent-uuid",
  "name": "Frontend Dev",
  "role": "Frontend Developer",
  "status": "working",
  "expertise": ["React", "Tailwind CSS"],
  "completedTasks": 5,
  "assignedTasks": [...]
}
```

### Get Project Agents
```
GET /agents/project/:projectId/agents

Response:
{
  "count": 4,
  "agents": [
    {
      "id": "...",
      "name": "Frontend Dev",
      "status": "idle",
      "completedTasks": 0
    },
    ...
  ]
}
```

---

## Task Endpoints

### Distribute Tasks
```
POST /agents/tasks/distribute
Content-Type: application/json

{
  "projectId": "project-uuid",
  "requirements": "Build a user authentication system with React frontend and Express backend"
}

Response:
{
  "message": "Tasks distributed successfully",
  "assignments": [
    {
      "taskId": "task-uuid",
      "taskTitle": "Frontend Implementation",
      "agentId": "agent-uuid",
      "agentName": "Frontend Dev",
      "type": "frontend"
    },
    ...
  ],
  "totalTasks": 4
}
```

### Execute Task
```
POST /agents/tasks/execute
Content-Type: application/json

{
  "taskId": "task-uuid",
  "agentId": "agent-uuid"
}

Response:
{
  "message": "Task executed successfully",
  "task": {
    "id": "task-uuid",
    "title": "Frontend Implementation",
    "status": "completed",
    "output": {
      "code": "// React component code...",
      "description": "Component implementation details",
      "tests": "// Test cases...",
      "feedback": "Code ready for review"
    }
  }
}
```

### Assign Task to Agent
```
POST /agents/tasks/assign
Content-Type: application/json

{
  "taskId": "task-uuid",
  "agentId": "agent-uuid"
}

Response:
{
  "message": "Task assigned",
  "task": "task-uuid",
  "agent": "agent-uuid"
}
```

### Review Task
```
POST /agents/tasks/:taskId/review
Content-Type: application/json

{
  "taskId": "task-uuid",
  "agentId": "reviewer-agent-uuid"
}

Response:
{
  "message": "Task reviewed",
  "review": {
    "taskId": "task-uuid",
    "status": "reviewed",
    "feedback": "Review feedback and suggestions..."
  }
}
```

---

## Workflow Endpoints

### Start Workflow
```
POST /agents/workflow/start
Content-Type: application/json

{
  "projectId": "project-uuid"
}

Response:
{
  "message": "Workflow started",
  "workflow": {
    "id": "workflow-uuid",
    "stage": "task-distribution",
    "status": "active",
    "totalTasks": 4
  }
}
```

### Get Workflow Progress
```
GET /agents/workflow/:workflowId/progress

Response:
{
  "workflow": {
    "id": "workflow-uuid",
    "stage": "implementation",
    "status": "active"
  },
  "progress": {
    "totalTasks": 10,
    "completedTasks": 5,
    "failedTasks": 0,
    "inProgressTasks": 3,
    "progressPercentage": 50
  },
  "agents": [...],
  "stage": "implementation",
  "messages": [...],
  "conflicts": [...]
}
```

### Get Workflow Tasks
```
GET /agents/workflow/:workflowId/tasks

Response:
{
  "count": 10,
  "tasks": [
    {
      "_id": "...",
      "title": "Frontend Implementation",
      "status": "completed",
      "type": "frontend",
      ...
    },
    ...
  ]
}
```

### Transition Workflow
```
POST /agents/workflow/transition
Content-Type: application/json

{
  "workflowId": "workflow-uuid",
  "newStage": "testing"
}

Response:
{
  "message": "Workflow transitioned",
  "workflow": {
    "id": "workflow-uuid",
    "stage": "testing",
    "status": "active"
  }
}
```

---

## Communication Endpoints

### Send Message
```
POST /agents/messages/send
Content-Type: application/json

{
  "workflowId": "workflow-uuid",
  "senderId": "agent-uuid",
  "recipientIds": ["agent-uuid-1", "agent-uuid-2"],
  "content": "Task implementation complete, awaiting review",
  "messageType": "update"
}

// messageType options: "update", "request", "feedback", "approval", "concern", "suggestion"

Response:
{
  "message": "Message sent",
  "messageId": "msg-uuid"
}
```

### Get Workflow Messages
```
GET /agents/messages/:workflowId

Response:
{
  "count": 15,
  "messages": [
    {
      "id": "msg-uuid",
      "sender": "agent-uuid",
      "senderName": "Frontend Dev",
      "content": "Task implementation complete",
      "messageType": "update",
      "createdAt": "2024-01-01T12:00:00Z",
      "responses": [
        {
          "agentName": "Reviewer",
          "response": "Looks good, minor adjustments needed"
        }
      ]
    },
    ...
  ]
}
```

---

## Conflict Resolution Endpoints

### Report Conflict
```
POST /agents/conflicts/report
Content-Type: application/json

{
  "workflowId": "workflow-uuid",
  "taskId": "task-uuid",
  "agentsInvolved": ["agent-uuid-1", "agent-uuid-2"],
  "description": "Disagreement on API design approach",
  "type": "design-conflict"
}

// type options: "design-conflict", "implementation-conflict", "test-failure", "approval-issue"

Response:
{
  "message": "Conflict reported",
  "conflict": {
    "id": "conflict-uuid",
    "severity": "moderate",
    "status": "open"
  }
}
```

### Resolve Conflict
```
POST /agents/conflicts/resolve
Content-Type: application/json

{
  "conflictId": "conflict-uuid",
  "resolutionMethod": "consensus",
  "decidingAgentId": "reviewer-agent-uuid",
  "outcome": "Agreed on RESTful API design with JSON responses"
}

Response:
{
  "message": "Conflict resolved",
  "conflict": {
    "id": "conflict-uuid",
    "status": "resolved",
    "resolution": {
      "method": "consensus",
      "outcome": "Agreed on RESTful API design..."
    }
  }
}
```

---

## Project Summary Endpoint

### Get Project Summary
```
GET /agents/project/:projectId/summary

Response:
{
  "project": {
    "id": "project-uuid",
    "title": "My Project",
    "status": "in-development",
    "progress": {
      "totalTasks": 10,
      "completedTasks": 5,
      "failedTasks": 0,
      "percentage": 50
    },
    "agentCount": 4,
    "workflowStage": "implementation"
  }
}
```

---

## Error Responses

All errors follow this format:

```
{
  "error": "Error message describing what went wrong"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (invalid parameters)
- `401` - Unauthorized (missing/invalid token)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

---

## Rate Limiting

API requests are rate-limited to prevent abuse:
- Limit: 100 requests per 15 minutes
- Returns `429` Too Many Requests when exceeded

---

## Webhooks (Future Feature)

Coming soon: Webhook support for real-time notifications on:
- Task completion
- Workflow stage transitions
- Conflicts detected
- Project milestones

---

## Code Examples

### Python
```python
import requests

BASE_URL = "http://localhost:5000/api"
HEADERS = {"Authorization": "Bearer YOUR_TOKEN"}

# Create project
response = requests.post(
  f"{BASE_URL}/projects",
  json={
    "title": "New Project",
    "description": "Project description",
    "features": ["Feature 1"],
    "techStack": ["React"],
    "constraints": []
  },
  headers=HEADERS
)
print(response.json())
```

### JavaScript/Node.js
```javascript
const axios = require('axios');

const baseURL = 'http://localhost:5000/api';
const headers = { 'Authorization': `Bearer ${token}` };

// Create project
const response = await axios.post(
  `${baseURL}/projects`,
  {
    title: "New Project",
    description: "Project description",
    features: ["Feature 1"],
    techStack: ["React"],
    constraints: []
  },
  { headers }
);
console.log(response.data);
```

### cURL
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "New Project",
    "description": "Project description",
    "features": ["Feature 1"],
    "techStack": ["React"],
    "constraints": []
  }'
```

---

Last Updated: 2024
For issues or improvements, refer to the main README.md
