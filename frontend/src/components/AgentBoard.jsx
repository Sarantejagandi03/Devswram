import React from 'react';
import { Bot, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

const roleColors = {
  'Frontend Dev': 'from-cyan-400/20 to-sky-500/10 border-cyan-300/30',
  'Backend Dev': 'from-emerald-400/20 to-lime-500/10 border-emerald-300/30',
  QA: 'from-amber-400/20 to-orange-500/10 border-amber-300/30',
  Reviewer: 'from-rose-400/20 to-fuchsia-500/10 border-rose-300/30',
};

export default function AgentBoard({ agents = [], tasks = [], conflicts = [] }) {
  const taskCounts = tasks.reduce((acc, task) => {
    const agentName = task.assignedAgent?.name;
    if (agentName) {
      acc[agentName] = (acc[agentName] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {agents.map((agent) => (
          <div
            key={agent._id}
            className={`rounded-2xl border bg-gradient-to-br p-5 ${roleColors[agent.name] || 'border-white/10 bg-white/5'}`}
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-slate-950/60 p-3">
                <Bot size={20} className="text-white" />
              </div>
              <span className="rounded-full bg-slate-950/50 px-3 py-1 text-xs capitalize text-slate-200">{agent.status}</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold">{agent.name}</h3>
            <p className="mt-1 text-sm text-slate-300">{agent.role}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <MiniStat icon={Sparkles} label="Tasks" value={`${taskCounts[agent.name] || 0}`} />
              <MiniStat icon={CheckCircle2} label="Done" value={`${agent.completedTasks || 0}`} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(agent.expertise || []).map((skill) => (
                <span key={skill} className="rounded-full bg-slate-950/40 px-3 py-1 text-xs text-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold">Role Responsibilities</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <RoleLine title="Frontend Dev" text="Builds the React + Tailwind chat and workflow UI." />
            <RoleLine title="Backend Dev" text="Owns Express routes, MongoDB persistence, auth, and orchestration." />
            <RoleLine title="QA" text="Tests the flow, spots regressions, and requests improvements." />
            <RoleLine title="Reviewer" text="Settles disagreements, reviews architecture, and approves the outcome." />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2">
            <MessageSquare size={18} className="text-cyan-300" />
            <h3 className="text-lg font-semibold">Conflict Summary</h3>
          </div>
          <div className="mt-5 space-y-4">
            {conflicts.length === 0 && <p className="text-sm text-slate-300">No conflicts recorded for this run.</p>}
            {conflicts.map((conflict) => (
              <div key={conflict._id} className="rounded-xl bg-slate-950/40 p-4">
                <p className="font-medium">{conflict.description}</p>
                <p className="mt-2 text-sm text-slate-300">Severity: <span className="capitalize">{conflict.severity}</span></p>
                <p className="mt-1 text-sm text-slate-300">Resolved by reviewer: {conflict.resolution?.outcome || 'Pending'}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-slate-950/40 p-3">
      <div className="flex items-center gap-2 text-slate-300">
        <Icon size={14} />
        <span>{label}</span>
      </div>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

function RoleLine({ title, text }) {
  return (
    <div className="rounded-xl bg-slate-950/40 p-4">
      <p className="font-medium text-white">{title}</p>
      <p className="mt-1">{text}</p>
    </div>
  );
}
