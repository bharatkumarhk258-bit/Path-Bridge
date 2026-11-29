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
    <div className="min-h-screen bg-[#100F0F] text-[#F5F5F5] flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 bg-[#181818] border-r border-[#343434] transition-all duration-200 ${
          collapsed ? 'lg:w-[72px]' : 'lg:w-64'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#343434]">
          <Link to="/" aria-label="PathBridge Home" className="overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg">
            {collapsed ? (
              <span className="w-8 h-8 rounded-lg bg-[#1D2951] border border-[#56648C] text-[#F5F5F5] flex items-center justify-center font-bold text-sm">
                PB
              </span>
            ) : (
              <Logo dark />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-md text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#242424] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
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
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    collapsed ? 'justify-center px-2' : ''
                  } ${
                    isActive
                      ? 'bg-[#1D2951] text-[#F5F5F5] border-[#56648C] font-semibold'
                      : 'border-transparent text-[#A3A3A3] hover:bg-[#242424] hover:text-[#F5F5F5]'
                  }`
                }
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${item.ai ? 'text-[#A78BFA]' : ''}`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && item.ai && (
                  <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[#A78BFA]/15 text-[#A78BFA] border border-[#A78BFA]/35">
                    Demo
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#343434] space-y-2.5">
          {!collapsed && (
            <div className="rounded-lg bg-[#1D2951] border border-[#56648C] p-3">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span className="text-[#C4CDE7]">Profile readiness</span>
                <span className="text-[#F5F5F5] font-semibold">{profileCompletion.score}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#313D68] overflow-hidden">
                <div
                  className="h-full bg-[#34D399] rounded-full transition-all duration-300"
                  style={{ width: `${profileCompletion.score}%` }}
                />
              </div>
              <Link
                to="/onboarding"
                className="mt-2 inline-block text-xs font-medium text-[#C4CDE7] hover:text-[#F5F5F5] hover:underline"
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
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#242424] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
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
            className="fixed inset-0 bg-[#100F0F]/80 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] bg-[#181818] border-r border-[#343434] h-full shadow-2xl flex flex-col z-10">
            <div className="h-16 flex items-center justify-between px-5 border-b border-[#343434]">
              <Logo dark />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-md text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#242424]"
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
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium border ${
                        isActive
                          ? 'bg-[#1D2951] text-[#F5F5F5] border-[#56648C] font-semibold'
                          : 'border-transparent text-[#A3A3A3] hover:bg-[#242424] hover:text-[#F5F5F5]'
                      }`
                    }
                  >
                    <Icon className={`w-4 h-4 ${item.ai ? 'text-[#A78BFA]' : ''}`} />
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
        <header className="sticky top-0 z-30 h-16 bg-[#181818]/95 backdrop-blur border-b border-[#343434] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#242424]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#343434] bg-[#242424] text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#2B2B2B] transition-colors shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <form onSubmit={handleGlobalSearch} className="relative hidden sm:block w-72 md:w-96">
              <Search className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search scholarships, internships, skills..."
                aria-label="Search opportunities"
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-[#242424] text-[#F5F5F5] placeholder:text-[#737373] border border-[#343434] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:border-[#3B82F6]"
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#343434] bg-[#242424] text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#2B2B2B] transition-colors"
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
                className="relative p-2 rounded-lg border border-[#343434] bg-[#242424] text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#2B2B2B] transition-colors"
              >
                <Bell className="w-4 h-4" />
                {upcomingDeadlines.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#34D399]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg border border-[#343434] bg-[#242424] shadow-2xl p-3 z-40">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#343434]">
                    <span className="text-xs font-semibold text-[#F5F5F5]">Upcoming Saved Deadlines</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#A3A3A3] hover:text-[#F5F5F5]"
                    >
                      Close
                    </button>
                  </div>
                  {upcomingDeadlines.length === 0 ? (
                    <p className="text-xs text-[#A3A3A3] py-3 text-center">
                      Save opportunities to see deadline reminders here.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {upcomingDeadlines.map((opp) => (
                        <li key={opp.id}>
                          <Link
                            to={`/opportunities/${opp.id}`}
                            onClick={() => setNotifOpen(false)}
                            className="block rounded-md p-2 hover:bg-[#2B2B2B] transition-colors"
                          >
                            <p className="text-xs font-medium text-[#F5F5F5] truncate">{opp.title}</p>
                            <p className="text-[11px] text-[#A3A3A3]">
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
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg border border-[#343434] bg-[#242424] hover:bg-[#2B2B2B] transition-colors"
            >
              <span className="w-7 h-7 rounded-md bg-[#313D68] border border-[#56648C] text-[#F5F5F5] text-xs font-semibold flex items-center justify-center">
                {(profile?.name || 'A').charAt(0).toUpperCase()}
              </span>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#F5F5F5] leading-tight">
                  {profile?.name || 'Student'}
                </p>
                <p className="text-[11px] text-[#A3A3A3] leading-tight">
                  {profile?.isDemo ? 'Demo Profile' : `${profile?.degree || 'Student'}`}
                </p>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {settings.language === 'hi' && (
            <div className="mb-4 rounded-lg border border-[#56648C] bg-[#1D2951] px-4 py-2 text-xs text-[#C4CDE7]">
              <strong className="text-[#F5F5F5]">हिन्दी पूर्वावलोकन (Hindi Interface Placeholder):</strong> PathBridge supports simple English today; regional language UI localization is planned for upcoming releases.
            </div>
          )}
          {(title || subtitle) && (
            <div className="mb-6">
              {title && (
                <h1 className="text-2xl font-bold text-[#F5F5F5] tracking-tight">{title}</h1>
              )}
              {subtitle && (
                <p className="mt-1 text-sm text-[#A3A3A3]">{subtitle}</p>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
