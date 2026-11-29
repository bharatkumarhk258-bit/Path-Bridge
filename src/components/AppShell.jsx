import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  Compass,
  Bookmark,
  Route,
  ClipboardCheck,
  Sparkles,
  Users,
  User,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Globe,
} from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/discover', label: 'Discover Opportunities', icon: Compass },
  { to: '/saved', label: 'Saved Opportunities', icon: Bookmark },
  { to: '/tracker', label: 'Application Tracker', icon: ClipboardCheck },
  { to: '/roadmap', label: 'Gap-to-Opportunity Roadmap', icon: Route },
  { to: '/assistant', label: 'AI Assistant', icon: Sparkles, ai: true },
  { to: '/mentors', label: 'Mentor Connect', icon: Users },
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children, title, subtitle }) {
  const { profile, profileCompletion, opportunities, savedIds, settings, updateSettings, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const notifRef = useRef(null);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    if (!notifOpen) return;
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [notifOpen]);

  const upcomingDeadlines = opportunities
    .filter((o) => savedIds.includes(o.id))
    .slice(0, 3);

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/discover?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172B4D] flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E2E8F0] transition-all duration-200 ${
          collapsed ? 'lg:w-[72px]' : 'lg:w-64'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#E2E8F0]">
          <Link to="/" aria-label="PathBridge Home" className="overflow-hidden">
            {collapsed ? (
              <span className="w-8 h-8 rounded-lg bg-[#173B73] text-white flex items-center justify-center font-bold text-sm">
                PB
              </span>
            ) : (
              <Logo />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#14243A] hover:bg-[#F8FAFC] transition-colors"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                    collapsed ? 'justify-center px-2' : ''
                  } ${
                    isActive
                      ? 'bg-[#173B73]/8 text-[#173B73] font-semibold'
                      : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#14243A]'
                  }`
                }
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${item.ai ? 'text-violet-600' : ''}`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && item.ai && (
                  <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200">
                    Demo
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#E2E8F0] space-y-2.5">
          {!collapsed && (
            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="text-[#14243A]">Profile readiness</span>
                <span className="text-[#173B73] font-semibold">{profileCompletion.score}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-[#22C55E] rounded-full transition-all duration-300"
                  style={{ width: `${profileCompletion.score}%` }}
                />
              </div>
              <Link
                to="/onboarding"
                className="mt-2 inline-block text-xs font-medium text-[#2563EB] hover:underline"
              >
                Update onboarding
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            title={collapsed ? 'Sign out' : undefined}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#64748B] hover:text-[#14243A] hover:bg-[#F8FAFC] transition-colors ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#14243A]/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-xl flex flex-col z-10">
            <div className="h-16 flex items-center justify-between px-5 border-b border-[#E2E8F0]">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-md text-[#64748B] hover:bg-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-[#173B73]/8 text-[#173B73] font-semibold'
                          : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#14243A]'
                      }`
                    }
                  >
                    <Icon className={`w-4 h-4 ${item.ai ? 'text-violet-600' : ''}`} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
        }`}
      >
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#64748B] hover:text-[#14243A] hover:bg-[#F8FAFC] transition-colors shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <form onSubmit={handleGlobalSearch} className="relative hidden sm:block w-72 md:w-96">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search scholarships, internships, skills..."
                aria-label="Search opportunities"
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                updateSettings('language', 'language', settings.language === 'en' ? 'hi' : 'en')
              }
              title="Toggle language preview (English / Hindi placeholder)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#64748B] hover:text-[#14243A] hover:bg-[#F8FAFC]"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{settings.language === 'hi' ? 'हिन्दी (Preview)' : 'EN'}</span>
            </button>

            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="View deadline notifications"
                aria-expanded={notifOpen}
                className="relative p-2 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#14243A] hover:bg-[#F8FAFC]"
              >
                <Bell className="w-4 h-4" />
                {upcomingDeadlines.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#22C55E]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg border border-[#E2E8F0] bg-white shadow-lg p-3 z-40">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E2E8F0]">
                    <span className="text-xs font-semibold text-[#14243A]">Upcoming Saved Deadlines</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#64748B] hover:text-[#14243A]"
                    >
                      Close
                    </button>
                  </div>
                  {upcomingDeadlines.length === 0 ? (
                    <p className="text-xs text-[#64748B] py-3 text-center">
                      Save opportunities to see deadline reminders here.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {upcomingDeadlines.map((opp) => (
                        <li key={opp.id}>
                          <Link
                            to={`/opportunities/${opp.id}`}
                            onClick={() => setNotifOpen(false)}
                            className="block rounded-md p-2 hover:bg-[#F8FAFC] transition-colors"
                          >
                            <p className="text-xs font-medium text-[#14243A] truncate">{opp.title}</p>
                            <p className="text-[11px] text-[#64748B]">
                              {opp.organization} • Deadline: {opp.deadline}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/profile"
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors"
            >
              <span className="w-7 h-7 rounded-md bg-[#173B73] text-white text-xs font-semibold flex items-center justify-center">
                {(profile?.name || 'A').charAt(0).toUpperCase()}
              </span>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#14243A] leading-tight">
                  {profile?.name || 'Student'}
                </p>
                <p className="text-[11px] text-[#64748B] leading-tight">
                  {profile?.isDemo ? 'Demo Profile' : `${profile?.degree || 'Student'}`}
                </p>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {settings.language === 'hi' && (
            <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-2 text-xs text-[#173B73]">
              <strong>हिन्दी पूर्वावलोकन (Hindi Interface Placeholder):</strong> PathBridge supports simple English today; regional language UI localization is planned for upcoming releases.
            </div>
          )}
          {(title || subtitle) && (
            <div className="mb-6">
              {title && (
                <h1 className="text-2xl font-bold text-[#14243A] tracking-tight">{title}</h1>
              )}
              {subtitle && (
                <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
