import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MessagesSquare, Play, ShieldCheck, Users, Workflow as WorkflowIcon } from 'lucide-react';
import { useProjectStore } from '../store/projectStore';
import WorkflowView from './WorkflowView';
import ChatInterface from './ChatInterface';
import AgentBoard from './AgentBoard';

const tabs = [
  { id: 'workflow', label: 'Workflow', icon: WorkflowIcon },
  { id: 'agents', label: 'Agents', icon: Users },
  { id: 'chat', label: 'Communication', icon: MessagesSquare },
];

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { currentProject, loading, fetchProject, startWorkflow } = useProjectStore();
  const [activeTab, setActiveTab] = useState('workflow');

  useEffect(() => {
    if (projectId) {
      fetchProject(projectId);
    }
  }, [fetchProject, projectId]);

  const project = currentProject?.project;

  if (loading && !project) {
    return <div className="min-h-screen bg-[#0f172a] text-slate-200 flex items-center justify-center">Loading workspace...</div>;
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-slate-200 flex items-center justify-center">
        <button onClick={() => navigate('/')} className="text-cyan-300 hover:text-cyan-200">
          Back to dashboard
        </button>
      </div>
    );
  }

  const workflowStarted = Boolean(project.workflow);
  const finalOverview = project.deliverables?.summary?.overview;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.15),_transparent_35%),linear-gradient(180deg,_#0f172a_0%,_#111827_100%)] text-white">
      <div className="border-b border-white/10 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
              <ArrowLeft size={18} />
              Back
            </button>
            <button
              onClick={() => startWorkflow(projectId)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
            >
              <Play size={16} />
              {workflowStarted ? 'Run Swarm Again' : 'Start DevSwarm'}
            </button>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Task 04 · DevSwarm</p>
              <h1 className="mt-2 text-3xl font-bold">{project.title}</h1>
              <p className="mt-3 max-w-3xl text-slate-300">{project.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Status" value={project.status} />
              <StatCard label="Progress" value={`${project.progress?.percentage || 0}%`} />
              <StatCard label="Agents" value={`${project.agents?.length || 0}`} />
              <StatCard label="Conflicts" value={`${project.conflicts?.length || 0}`} />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!workflowStarted ? (
          <div className="rounded-2xl border border-dashed border-emerald-400/30 bg-white/5 p-10">
            <h2 className="text-2xl font-semibold">This project is ready for the swarm.</h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Starting the workflow will create the four AI roles, split the work, simulate their communication,
              run QA and review, resolve one tracked conflict, and generate the final output.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {finalOverview && (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-emerald-300" size={20} />
                  <p className="font-medium text-emerald-100">{finalOverview}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                      active ? 'bg-cyan-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'workflow' && <WorkflowView project={project} />}
            {activeTab === 'agents' && <AgentBoard agents={project.agents} tasks={project.tasks} conflicts={project.conflicts} />}
            {activeTab === 'chat' && <ChatInterface workflowId={project.workflow?._id} agents={project.agents} />}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold capitalize">{value}</p>
    </div>
  );
}
