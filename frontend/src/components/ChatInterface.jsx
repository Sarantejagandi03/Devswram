import React, { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { useProjectStore } from '../store/projectStore';

export default function ChatInterface({ workflowId, agents = [] }) {
  const { messages, fetchMessages, sendMessage, loading } = useProjectStore();
  const [content, setContent] = useState('');
  const [messageType, setMessageType] = useState('request');
  const [recipient, setRecipient] = useState('All');

  useEffect(() => {
    if (workflowId) {
      fetchMessages(workflowId);
    }
  }, [fetchMessages, workflowId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!content.trim() || !workflowId) return;

    const recipientIds = recipient === 'All' ? [] : [recipient];
    await sendMessage(workflowId, 'user', recipientIds, content, messageType);
    setContent('');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-2xl border border-white/10 bg-white/5">
        <div className="border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-semibold">Inter-Agent Communication</h2>
          <p className="mt-1 text-sm text-slate-300">This is the shared thread between the user and the four AI roles.</p>
        </div>

        <div className="max-h-[620px] space-y-4 overflow-y-auto p-5">
          {messages.map((message) => (
            <div key={message._id} className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">{message.senderName || message.sender?.name || 'Agent'}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{message.messageType}</p>
                </div>
                <p className="text-xs text-slate-400">{new Date(message.createdAt).toLocaleString()}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-200">{message.content}</p>
            </div>
          ))}
          {messages.length === 0 && <p className="p-5 text-sm text-slate-300">Run the swarm to populate the communication history.</p>}
        </div>
      </div>

      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">Message the swarm</h3>
          <div className="mt-4 grid gap-3">
            <select
              value={messageType}
              onChange={(event) => setMessageType(event.target.value)}
              className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm"
            >
              <option value="request">Request</option>
              <option value="feedback">Feedback</option>
              <option value="suggestion">Suggestion</option>
              <option value="concern">Concern</option>
            </select>
            <select
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm"
            >
              <option value="All">All agents</option>
              {agents.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.name}
                </option>
              ))}
            </select>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={5}
              placeholder="Ask for a change, flag a concern, or request another iteration."
              className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-3 text-sm text-white placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={loading || !content.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
            >
              <Send size={16} />
              Send
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
          <p className="font-medium text-white">Expected flow</p>
          <p className="mt-3">User gives feature -&gt; AI team splits work -&gt; each agent contributes -&gt; reviewer approves final output.</p>
        </div>
      </div>
    </div>
  );
}
