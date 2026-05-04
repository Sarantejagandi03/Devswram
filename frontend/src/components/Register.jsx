import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Loader } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Register() {
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuthStore();
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate('/');
    } catch (_error) {
      return;
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#111827_100%)] px-4 py-12 text-white">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.22em] text-cyan-300">Create Account</p>
          <h1 className="mt-4 text-4xl font-bold">Spin up your DevSwarm workspace.</h1>
          <p className="mt-4 max-w-xl text-slate-300">
            Register once, sign in, then create projects that run through frontend, backend, QA, and reviewer collaboration.
          </p>
          <div className="mt-8 space-y-4">
            <ChecklistLine text="JWT-backed session after sign up" />
            <ChecklistLine text="Protected project and workflow routes" />
            <ChecklistLine text="Persistent login across refreshes" />
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8 shadow-2xl">
          <h2 className="text-2xl font-semibold">Register</h2>
          <p className="mt-2 text-sm text-slate-400">Create your user account to access the swarm dashboard.</p>

          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Field
              label="Username"
              type="text"
              value={form.username}
              onChange={(value) => {
                clearError();
                setForm((state) => ({ ...state, username: value }));
              }}
            />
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
            >
              {loading ? <Loader size={18} className="animate-spin" /> : <ArrowRight size={18} />}
              Create Account
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-emerald-300 hover:text-emerald-200">
              Sign in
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
        className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-emerald-300"
        required
      />
    </label>
  );
}

function ChecklistLine({ text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-300">
      {text}
    </div>
  );
}
