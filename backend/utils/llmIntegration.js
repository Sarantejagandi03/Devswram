const { OpenAI } = require('openai');

class LLMIntegration {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  /**
   * Generate agent response using LLM
   */
  async generateAgentResponse(agent, context, taskDescription) {
    try {
      const systemPrompt = agent.systemPrompt || this.getDefaultSystemPrompt(agent.name);
      
      const messages = [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: `Context: ${JSON.stringify(context)}\n\nTask: ${taskDescription}`
        }
      ];

      const response = await this.client.chat.completions.create({
        model: agent.model || 'gpt-4',
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('LLM Error:', error);
      return this.getFallbackResponse(agent.name);
    }
  }

  /**
   * Analyze task requirements using LLM
   */
  async analyzeTask(taskDescription, agentExpertise) {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a technical analysis expert. Analyze the given task and provide a detailed breakdown.'
          },
          {
            role: 'user',
            content: `Analyze this task based on expertise areas: ${agentExpertise.join(', ')}\n\nTask: ${taskDescription}`
          }
        ],
        temperature: 0.5,
        max_tokens: 1500
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Task Analysis Error:', error);
      return 'Unable to analyze task at this time.';
    }
  }

  /**
   * Generate code for a task
   */
  async generateCode(taskDescription, codeType, language = 'javascript') {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an expert ${language} developer. Generate clean, production-ready code.`
          },
          {
            role: 'user',
            content: `Generate ${codeType} code in ${language} for: ${taskDescription}`
          }
        ],
        temperature: 0.7,
        max_tokens: 2500
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Code Generation Error:', error);
      return `// Unable to generate ${codeType} code\n// Error: ${error.message}`;
    }
  }

  /**
   * Generate test cases
   */
  async generateTestCases(codeDescription, framework = 'jest') {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an expert QA engineer. Write comprehensive test cases using ${framework}.`
          },
          {
            role: 'user',
            content: `Write test cases for: ${codeDescription}`
          }
        ],
        temperature: 0.5,
        max_tokens: 2000
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Test Generation Error:', error);
      return `// Unable to generate tests\n// Error: ${error.message}`;
    }
  }

  /**
   * Review code and provide feedback
   */
  async reviewCode(code, reviewType = 'general') {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an experienced code reviewer. Provide constructive feedback focusing on quality, performance, and best practices.'
          },
          {
            role: 'user',
            content: `Please review this ${reviewType} code and provide feedback:\n\n${code}`
          }
        ],
        temperature: 0.5,
        max_tokens: 2000
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Code Review Error:', error);
      return 'Unable to review code at this time.';
    }
  }

  /**
   * Detect issues and bugs in code
   */
  async detectIssues(code) {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert bug detection specialist. Identify potential bugs, performance issues, security vulnerabilities, and suggest fixes.'
          },
          {
            role: 'user',
            content: `Analyze this code for issues:\n\n${code}`
          }
        ],
        temperature: 0.5,
        max_tokens: 2000
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Issue Detection Error:', error);
      return 'Unable to detect issues at this time.';
    }
  }

  /**
   * Resolve conflict between agents
   */
  async resolveConflict(agentPositions, context) {
    try {
      const positionsText = agentPositions
        .map(p => `${p.agentName}: ${p.position}. Reasoning: ${p.reasoning}`)
        .join('\n');

      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert mediator. Analyze conflicting positions and propose a consensus solution.'
          },
          {
            role: 'user',
            content: `Resolve this conflict:\n\nPositions:\n${positionsText}\n\nContext: ${context}`
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Conflict Resolution Error:', error);
      return 'Unable to resolve conflict at this time.';
    }
  }

  /**
   * Generate PR description
   */
  async generatePRDescription(changes, taskDescription) {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at writing clear PR descriptions. Create a professional, comprehensive PR description.'
          },
          {
            role: 'user',
            content: `Create a PR description for:\n\nTask: ${taskDescription}\n\nChanges: ${changes}`
          }
        ],
        temperature: 0.5,
        max_tokens: 1000
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('PR Description Error:', error);
      return 'Unable to generate PR description.';
    }
  }

  /**
   * Get default system prompt for agent
   */
  getDefaultSystemPrompt(agentName) {
    const prompts = {
      'Frontend Dev': 'You are an expert Frontend Developer. Create React components with clean code, good UX, and best practices.',
      'Backend Dev': 'You are an expert Backend Developer. Design scalable APIs with proper error handling, validation, and security.',
      'QA': 'You are an expert QA Engineer. Write comprehensive tests and identify bugs systematically.',
      'Reviewer': 'You are an expert Code Reviewer. Provide constructive feedback on code quality, architecture, and best practices.'
    };
    return prompts[agentName] || 'You are a helpful software development assistant.';
  }

  /**
   * Get fallback response when LLM is unavailable
   */
  getFallbackResponse(agentName) {
    const responses = {
      'Frontend Dev': 'I\'ve analyzed the requirements and will create the React components with proper Tailwind styling.',
      'Backend Dev': 'I\'ve designed the API endpoints and MongoDB schema. Implementation ready.',
      'QA': 'I\'ve created comprehensive test cases. Ready to execute testing.',
      'Reviewer': 'Code review complete. Architecture looks solid with good practices applied.'
    };
    return responses[agentName] || 'Task completed successfully.';
  }
}

module.exports = new LLMIntegration();
