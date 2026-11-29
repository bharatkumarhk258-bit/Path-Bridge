import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

function getPasswordStrength(password) {
  if (!password) return { label: '', score: 0, color: 'bg-[var(--color-border)]' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { label: 'Weak — add 8+ chars, numbers & mixed case', score: 1, color: 'bg-[var(--color-error)]' };
  if (score === 2) return { label: 'Fair — add a number or symbol', score: 2, color: 'bg-[var(--color-warning)]' };
  if (score === 3) return { label: 'Good', score: 3, color: 'bg-[var(--color-accent)]' };
  return { label: 'Strong', score: 4, color: 'bg-[var(--color-success)]' };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const { loginWithCredentials, loginDemo } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    loginWithCredentials(email.trim());
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)] flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block mb-4">
            <Logo size="lg" />
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Sign in to PathBridge</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Continue tracking your matched opportunities and roadmap.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl space-y-5">
          {error && (
            <div role="alert" className="rounded-lg border border-[var(--color-error)]/40 bg-[var(--color-error-bg)] px-3.5 py-2.5 text-xs text-[var(--color-error)]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
                required
                className="input py-2.5"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="input py-2.5 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-2.5"
            >
              <span>Sign in</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative py-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--color-border)]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[var(--color-surface)] px-2 text-[var(--color-text-secondary)]">or explore immediately</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              loginDemo();
              navigate('/dashboard');
            }}
            className="w-full py-2.5 rounded-lg border border-[var(--color-secondary-border)] bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] text-sm font-semibold hover:opacity-90 transition-colors"
          >
            Continue as Demo Student (Aarav Sharma)
          </button>
        </div>

        <p className="text-center text-sm text-[var(--color-text-secondary)]">
          New to PathBridge?{' '}
          <Link to="/signup" className="font-semibold text-[var(--color-accent)] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export function SignUpPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const strength = getPasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    registerUser({ name: name.trim(), email: email.trim() });
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)] flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block mb-4">
            <Logo size="lg" />
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Create your PathBridge account</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Free, transparent opportunity navigation for students.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl space-y-5">
          {error && (
            <div role="alert" className="rounded-lg border border-[var(--color-error)]/40 bg-[var(--color-error-bg)] px-3.5 py-2.5 text-xs text-[var(--color-error)]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="signup-name" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                autoComplete="name"
                required
                className="input py-2.5"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Email address
              </label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
                required
                className="input py-2.5"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  required
                  className="input py-2.5 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <div
                        key={bar}
                        className={`h-1 rounded-full ${
                          strength.score >= bar ? strength.color : 'bg-[var(--color-border)]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">{strength.label}</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-2.5"
            >
              <span>Create account &amp; build profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-start gap-2 rounded-lg bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-3 text-xs text-[var(--color-text-secondary)]">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] shrink-0 mt-0.5" />
            <span>
              In this frontend prototype, your profile is saved locally in your browser. Backend JWT + bcrypt endpoints are ready in <code className="text-[var(--color-text-primary)]">/server</code>.
            </span>
          </div>
        </div>

        <p className="text-center text-sm text-[var(--color-text-secondary)]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[var(--color-accent)] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
