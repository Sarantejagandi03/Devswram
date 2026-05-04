import { create } from 'zustand';
import { api } from '../lib/api';

const normalizeError = (error) =>
  error?.response?.data?.error || error?.response?.data?.message || error.message || 'Something went wrong';

export const useProjectStore = create((set, get) => ({
  projects: [],
  currentProject: null,
  currentWorkflow: null,
  agents: [],
  tasks: [],
  messages: [],
  conflicts: [],
  loading: false,
  error: null,

  setError: (error) => set({ error }),

  createProject: async (projectData) => {
    set({ loading: true, error: null });
    try {
      const response = await api.post('/projects', projectData);
      const project = response.data.project;
      set((state) => ({
        projects: [project, ...state.projects],
        currentProject: { project },
        loading: false,
      }));
      return project;
    } catch (error) {
      set({ error: normalizeError(error), loading: false });
      throw error;
    }
  },

  fetchProjects: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/projects');
      set({ projects: response.data.projects || [], loading: false });
      return response.data.projects || [];
    } catch (error) {
      set({ error: normalizeError(error), loading: false });
      throw error;
    }
  },

  fetchProject: async (projectId) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/projects/${projectId}/details`);
      const payload = response.data;
      set({
        currentProject: payload,
        currentWorkflow: payload.project?.workflow ? { workflow: payload.project.workflow } : null,
        agents: payload.project?.agents || [],
        tasks: payload.project?.tasks || [],
        messages: payload.project?.messages || [],
        conflicts: payload.project?.conflicts || [],
        loading: false,
      });
      return payload.project;
    } catch (error) {
      set({ error: normalizeError(error), loading: false });
      throw error;
    }
  },

  startWorkflow: async (projectId) => {
    set({ loading: true, error: null });
    try {
      await api.post(`/projects/${projectId}/start-development`, { projectId });
      return await get().fetchProject(projectId);
    } catch (error) {
      set({ error: normalizeError(error), loading: false });
      throw error;
    }
  },

  fetchWorkflowProgress: async (workflowId) => {
    try {
      const response = await api.get(`/agents/workflow/${workflowId}/progress`);
      set({
        currentWorkflow: response.data,
        messages: response.data.messages || [],
        conflicts: response.data.conflicts || [],
      });
      return response.data;
    } catch (error) {
      set({ error: normalizeError(error) });
      throw error;
    }
  },

  sendMessage: async (workflowId, senderId, recipientIds, content, messageType = 'update') => {
    try {
      await api.post('/agents/messages/send', {
        workflowId,
        senderId,
        recipientIds,
        content,
        messageType,
      });
      return await get().fetchMessages(workflowId);
    } catch (error) {
      set({ error: normalizeError(error) });
      throw error;
    }
  },

  fetchMessages: async (workflowId) => {
    try {
      const response = await api.get(`/agents/messages/${workflowId}`);
      set({ messages: response.data.messages || [] });
      return response.data.messages || [];
    } catch (error) {
      set({ error: normalizeError(error) });
      throw error;
    }
  },

  reset: () =>
    set({
      projects: [],
      currentProject: null,
      currentWorkflow: null,
      agents: [],
      tasks: [],
      messages: [],
      conflicts: [],
      loading: false,
      error: null,
    }),
}));
