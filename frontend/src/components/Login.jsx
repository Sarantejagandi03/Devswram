import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Loader } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate('/');
    } catch (_error) {
      return;
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.18),_transparent_32%),linear-gradient(180deg,_#020617_0%,_#111827_100%)] px-4 py-12 text-white">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">DevSwarm</p>
          <h1 className="mt-4 text-4xl font-bold">Sign in to your multi-agent developer team.</h1>
          <p className="mt-4 max-w-xl text-slate-300">
            Frontend, backend, QA, and reviewer agents collaborate in one workspace. Sign in to create projects and run the swarm.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <FeatureCard title="Task Split" text="Feature requests are broken into role-specific work items." />
            <FeatureCard title="Agent Chat" text="Messages between roles and the user stay visible in one thread." />
            <FeatureCard title="Review Loop" text="Build, test, improve, and approve in a tracked workflow." />
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl">
          <h2 className="text-2xl font-semibold">Login</h2>
          <p className="mt-2 text-sm text-slate-400">Use your email and password to continue.</p>

          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(value) => {
                clearError();
                setForm((state) => ({ ...state, email: value }));
              }}
            />
            <Field
              label="Password"
              type="password"
              value={form.password}
              onChange={(value) => {
                clearError();
                setForm((state) => ({ ...state, password: value }));
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-300 disabled:opacity-60"
            >
              {loading ? <Loader size={18} className="animate-spin" /> : <ArrowRight size={18} />}
              Sign In
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            New here?{' '}
            <Link to="/register" className="font-medium text-cyan-300 hover:text-cyan-200">
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
        required
      />
    </label>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
      <p className="font-medium">{title}</p>
      <p className="mt-2 text-sm text-slate-400">{text}</p>
    </div>
  );
}
