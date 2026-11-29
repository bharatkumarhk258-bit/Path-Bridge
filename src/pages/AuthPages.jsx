import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

function getPasswordStrength(password) {
  if (!password) return { label: '', score: 0, color: 'bg-[#343434]' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { label: 'Weak — add 8+ chars, numbers & mixed case', score: 1, color: 'bg-[#F87171]' };
  if (score === 2) return { label: 'Fair — add a number or symbol', score: 2, color: 'bg-[#FBBF24]' };
  if (score === 3) return { label: 'Good', score: 3, color: 'bg-[#3B82F6]' };
  return { label: 'Strong', score: 4, color: 'bg-[#34D399]' };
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
    <div className="min-h-screen bg-[#100F0F] text-[#F5F5F5] flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block mb-4">
            <Logo size="lg" dark />
          </Link>
          <h1 className="text-2xl font-bold text-[#F5F5F5]">Sign in to PathBridge</h1>
          <p className="text-sm text-[#A3A3A3] mt-1">
            Continue tracking your matched opportunities and roadmap.
          </p>
        </div>

        <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 shadow-2xl space-y-5">
          {error && (
            <div role="alert" className="rounded-lg border border-[#F87171]/40 bg-[#F87171]/15 px-3.5 py-2.5 text-xs text-[#F87171]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A3A3A3] hover:text-[#F5F5F5]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-sm font-semibold transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <span>Sign in</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative py-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#343434]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#242424] px-2 text-[#A3A3A3]">or explore immediately</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              loginDemo();
              navigate('/dashboard');
            }}
            className="w-full py-2.5 rounded-lg border border-[#56648C] bg-[#1D2951] text-[#C4CDE7] text-sm font-semibold hover:bg-[#313D68] hover:text-[#F5F5F5] transition-colors"
          >
            Continue as Demo Student (Aarav Sharma)
          </button>
        </div>

        <p className="text-center text-sm text-[#A3A3A3]">
          New to PathBridge?{' '}
          <Link to="/signup" className="font-semibold text-[#3B82F6] hover:text-[#C4CDE7] hover:underline">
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
    <div className="min-h-screen bg-[#100F0F] text-[#F5F5F5] flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block mb-4">
            <Logo size="lg" dark />
          </Link>
          <h1 className="text-2xl font-bold text-[#F5F5F5]">Create your PathBridge account</h1>
          <p className="text-sm text-[#A3A3A3] mt-1">
            Free, transparent opportunity navigation for students.
          </p>
        </div>

        <div className="rounded-xl border border-[#343434] bg-[#242424] p-6 shadow-2xl space-y-5">
          {error && (
            <div role="alert" className="rounded-lg border border-[#F87171]/40 bg-[#F87171]/15 px-3.5 py-2.5 text-xs text-[#F87171]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="signup-name" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-xs font-semibold text-[#F5F5F5] mb-1.5">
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
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-[#181818] border border-[#343434] text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A3A3A3] hover:text-[#F5F5F5]"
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
                          strength.score >= bar ? strength.color : 'bg-[#343434]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#A3A3A3]">{strength.label}</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-[#F5F5F5] text-sm font-semibold transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <span>Create account &amp; build profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-start gap-2 rounded-lg bg-[#181818] border border-[#343434] p-3 text-xs text-[#A3A3A3]">
            <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
            <span>
              In this frontend prototype, your profile is saved locally in your browser. Backend JWT + bcrypt endpoints are ready in <code className="text-[#F5F5F5]">/server</code>.
            </span>
          </div>
        </div>

        <p className="text-center text-sm text-[#A3A3A3]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#3B82F6] hover:text-[#C4CDE7] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
