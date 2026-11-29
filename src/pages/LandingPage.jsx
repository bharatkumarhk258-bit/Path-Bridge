import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Route,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Briefcase,
  Code2,
  BookOpen,
  Award,
  Microscope,
  Target,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  { name: 'Internships', count: '7 demo listings', icon: Briefcase },
  { name: 'Scholarships', count: '4 demo listings', icon: GraduationCap },
  { name: 'Hackathons', count: '3 demo listings', icon: Code2 },
  { name: 'Fellowships', count: '3 demo listings', icon: Award },
  { name: 'Research', count: '2 demo listings', icon: Microscope },
  { name: 'Courses', count: '3 demo listings', icon: BookOpen },
];

export function LandingPage() {
  const { loginDemo } = useApp();
  const navigate = useNavigate();

  const handleDemoLaunch = () => {
    loginDemo();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172B4D]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" aria-label="PathBridge Home">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#64748B]" aria-label="Landing navigation">
            <a href="#top" className="hover:text-[#173B73] transition-colors">Home</a>
            <Link to="/discover" className="hover:text-[#173B73] transition-colors">Explore opportunities</Link>
            <a href="#how-it-works" className="hover:text-[#173B73] transition-colors">How it works</a>
            <a href="#about" className="hover:text-[#173B73] transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#173B73] hover:bg-[#F8FAFC] transition-colors"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#173B73] text-white hover:bg-[#14243A] transition-colors shadow-sm"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="pt-14 pb-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#173B73]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Built for students from every town &amp; campus</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14243A] leading-[1.12]">
              Your potential deserves every opportunity.
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl">
              Discover scholarships, internships and programs that match your skills, goals and potential. Know where you stand and what to do next.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#173B73] text-white text-sm font-semibold hover:bg-[#14243A] transition-colors shadow-sm"
              >
                <span>Discover Opportunities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/onboarding"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#E2E8F0] text-[#14243A] text-sm font-semibold hover:bg-[#F8FAFC] transition-colors"
              >
                <span>Build My Profile</span>
              </Link>
              <button
                type="button"
                onClick={handleDemoLaunch}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#2563EB] hover:underline"
              >
                Try Aarav’s Demo Dashboard
              </button>
            </div>

            <p className="text-xs text-[#64748B] pt-1">
              PathBridge doesn&apos;t just find opportunities. It helps students understand, prepare and take their next step.
            </p>
          </div>

          {/* Tasteful Dashboard Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-lg p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Opportunity DNA Preview
                  </span>
                  <h2 className="text-base font-bold text-[#14243A]">
                    Data Science &amp; Analytics Summer Intern
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-green-50 border border-green-200 text-xs font-bold text-green-700">
                  84% Match
                </span>
              </div>

              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-xs text-[#172B4D] leading-relaxed">
                <strong className="text-[#173B73]">Why it fits:</strong> Recommended because you have{' '}
                <span className="font-semibold">Python</span> and <span className="font-semibold">SQL</span> skills, are studying{' '}
                <span className="font-semibold">Computer Science</span>, and are interested in Internships.
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-[#E2E8F0] p-3">
                  <p className="text-[#64748B] mb-1">Skills you have</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 font-medium">Python</span>
                    <span className="px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 font-medium">SQL</span>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] p-3">
                  <p className="text-[#64748B] mb-1">Next gap to bridge</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">Pandas</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">Data Viz</span>
                  </div>
                </div>
              </div>

              <div className="pt-1 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#14243A]">Gap-to-Opportunity Roadmap</span>
                  <span className="text-[#64748B]">2 of 5 steps completed</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-[#172B4D]">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span>Tailor resume &amp; review eligibility (Year 2 BTech CS)</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <span className="w-4 h-4 rounded-full border border-[#CBD5E1] shrink-0" />
                    <span>Learn Pandas basics &amp; build 1 district-data project</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunity Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#14243A]">Explore by category</h2>
            <p className="text-sm text-[#64748B] mt-1">
              Structured demo listings across scholarships, internships, and skill programs.
            </p>
          </div>
          <Link to="/discover" className="text-sm font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1">
            Browse all 26 opportunities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/discover?category=${encodeURIComponent(cat.name)}`}
                className="rounded-xl border border-[#E2E8F0] bg-white p-4 hover:border-[#2563EB]/50 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#173B73] group-hover:bg-[#173B73] group-hover:text-white transition-colors mb-3">
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-[#14243A]">{cat.name}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How PathBridge Works */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl font-bold text-[#14243A]">How PathBridge works</h2>
            <p className="text-sm text-[#64748B] mt-1">
              Clear rules, plain English, and actionable preparation—no hidden algorithms.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Build your student profile',
                desc: 'Share your degree, year, current skills, and remote or location preferences in under 2 minutes.',
                icon: Target,
              },
              {
                step: '02',
                title: 'See your Opportunity DNA',
                desc: 'Understand why each opportunity matches you across skills, course, interests, and academic criteria.',
                icon: Compass,
              },
              {
                step: '03',
                title: 'Bridge gaps with a roadmap',
                desc: 'Get a step-by-step Gap-to-Opportunity Roadmap distinguishing official requirements from suggested prep.',
                icon: Route,
              },
              {
                step: '04',
                title: 'Track & apply with confidence',
                desc: 'Use checklists, eligibility checks, and the application tracker so you never miss a deadline.',
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-[#2563EB]">{item.step}</span>
                    <Icon className="w-5 h-5 text-[#173B73]" />
                  </div>
                  <h3 className="text-base font-bold text-[#14243A] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact & Features Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#14243A]">
              Designed for students without insider networks
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Students in smaller towns and state colleges often miss scholarships and internships—not because they lack talent, but because eligibility rules are confusing and preparation steps are unclear.
            </p>
            <ul className="space-y-2.5 text-sm text-[#172B4D]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] mt-0.5 shrink-0" />
                <span><strong>Transparent matching:</strong> Every score is backed by rule-based reasons you can inspect.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] mt-0.5 shrink-0" />
                <span><strong>Honest eligibility checks:</strong> Clearly separates met criteria, unmet criteria, and unconfirmed items.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
                <span><strong>AI Application Assistant (Demo):</strong> Simplifies requirements and helps draft resumes and cover letters.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#14243A] text-white p-7 space-y-5">
            <h3 className="text-xl font-bold">Ready to see where you stand?</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore the interactive platform as our demo student <strong>Aarav Sharma</strong> (BTech CS, Year 2) or create your own profile to test personalized matching.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDemoLaunch}
                className="px-5 py-2.5 rounded-lg bg-[#22C55E] text-[#14243A] text-sm font-bold hover:bg-green-400 transition-colors"
              >
                Open Demo Dashboard
              </button>
              <Link
                to="/signup"
                className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                Create Student Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <Logo size="sm" />
          <p>PathBridge Demo Platform • Listings are sample/demo data for demonstration purposes.</p>
          <div className="flex items-center gap-4">
            <Link to="/discover" className="hover:text-[#173B73]">Discover</Link>
            <Link to="/dashboard" className="hover:text-[#173B73]">Dashboard</Link>
            <Link to="/assistant" className="hover:text-[#173B73]">AI Assistant</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

