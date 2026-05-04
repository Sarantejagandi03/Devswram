import React from 'react';
import { CheckCircle2, CircleDot, GitBranch, ShieldAlert } from 'lucide-react';

const stages = ['task-distribution', 'implementation', 'testing', 'review', 'revision', 'completed'];

const labels = {
  'task-distribution': 'Task Distribution',
  implementation: 'Implementation',
  testing: 'Testing',
  review: 'Review',
  revision: 'Improve',
  completed: 'Final Output',
};

export default function WorkflowView({ project }) {
  const workflow = project.workflow;
  const currentIndex = stages.indexOf(workflow?.stage);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">Swarm Workflow</h2>
            <p className="mt-2 text-slate-300">User request -&gt; task split -&gt; agent collaboration -&gt; QA -&gt; review -&gt; final output.</p>
          </div>
          <div className="rounded-xl bg-slate-950/60 px-4 py-3 text-right">
            <p className="text-sm text-slate-400">Current stage</p>
            <p className="text-lg font-semibold capitalize">{workflow?.stage?.replace('-', ' ')}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
          {stages.map((stage, index) => {
            const active = index === currentIndex;
            const complete = index < currentIndex || workflow?.stage === 'completed';
            return (
              <div
                key={stage}
                className={`rounded-2xl border p-4 ${
                  active ? 'border-cyan-300 bg-cyan-400/10' : complete ? 'border-emerald-300/30 bg-emerald-400/10' : 'border-white/10 bg-slate-950/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  {complete ? <CheckCircle2 size={18} className="text-emerald-300" /> : <CircleDot size={18} className="text-cyan-300" />}
                  <p className="text-sm font-medium">{labels[stage]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2">
            <GitBranch size={18} className="text-cyan-300" />
            <h3 className="text-lg font-semibold">Task Breakdown</h3>
          </div>
          <div className="mt-5 space-y-4">
            {(project.tasks || []).map((task) => (
              <div key={task._id} className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{task.description}</p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="capitalize text-cyan-300">{task.type}</p>
                    <p className="text-slate-400">{task.assignedAgent?.name || 'Unassigned'}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(task.requirements || []).map((item) => (
                    <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">Final Handoff</h3>
            <p className="mt-3 text-sm text-slate-300">{project.deliverables?.summary?.overview || 'Run the swarm to generate the final output.'}</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              {(project.deliverables?.summary?.handoffNotes || []).map((note) => (
                <div key={note} className="rounded-lg bg-slate-950/40 px-3 py-2">
                  {note}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-6">
            <div className="flex items-center gap-2">
              <ShieldAlert size={18} className="text-amber-200" />
              <h3 className="text-lg font-semibold">Conflict Resolution</h3>
            </div>
            <div className="mt-4 space-y-3">
              {(project.conflicts || []).map((conflict) => (
                <div key={conflict._id} className="rounded-xl bg-slate-950/40 p-4">
                  <p className="font-medium">{conflict.description}</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Status: <span className="capitalize text-amber-200">{conflict.status}</span>
                  </p>
                  {conflict.resolution?.outcome && <p className="mt-2 text-sm text-slate-300">{conflict.resolution.outcome}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
