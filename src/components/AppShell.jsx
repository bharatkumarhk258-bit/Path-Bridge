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
  Sun,
  Moon,
} from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';
import { useTheme } from '../hooks/useTheme';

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
  const { theme, toggleTheme, isDark } = useTheme();

  // ── UI state ──────────────────────────────────────────
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [collapsed, setCollapsed]     = useState(false);
  const [notifOpen, setNotifOpen]     = useState(false);
  const [searchTerm, setSearchTerm]   = useState('');

  const navigate  = useNavigate();
  const notifRef  = useRef(null);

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

  // ── Shared nav link style helper ────────────────────
  const navLinkClass = ({ isActive }) =>
    [
      'flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium border',
      'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]',
      collapsed ? 'justify-center' : '',
      isActive
        ? 'bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] border-[var(--color-secondary-border)] font-semibold'
        : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]',
    ].join(' ');

  const mobileNavLinkClass = ({ isActive }) =>
    [
      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium border',
      'transition-colors',
      isActive
        ? 'bg-[var(--color-secondary-bg)] text-[var(--color-secondary-text)] border-[var(--color-secondary-border)] font-semibold'
        : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]',
    ].join(' ');

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text-primary)' }}
    >
      {/* ── Desktop Collapsible Sidebar ─────────────────── */}
      <aside
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 border-r transition-all duration-200 ${
          collapsed ? 'lg:w-[72px]' : 'lg:w-64'
        }`}
      >
        {/* Sidebar Header */}
        <div
          style={{ borderColor: 'var(--color-border)' }}
          className="h-16 flex items-center justify-between px-4 border-b"
        >
          <Link
            to="/"
            aria-label="PathBridge Home"
            className="overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]"
          >
            {collapsed ? (
              <span
                style={{
                  backgroundColor: 'var(--color-secondary-bg)',
                  borderColor: 'var(--color-secondary-border)',
                  color: 'var(--color-secondary-text)',
                }}
                className="w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm"
              >
                PB
              </span>
            ) : (
              <Logo />
            )}
          </Link>

          <div className="flex items-center gap-1">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              style={{ color: 'var(--color-text-muted)' }}
              className="p-1.5 rounded-md hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]"
            >
              {isDark
                ? <Sun className="w-4 h-4" />
                : <Moon className="w-4 h-4" />}
            </button>

            {/* Collapse sidebar */}
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              style={{ color: 'var(--color-text-muted)' }}
              className="p-1.5 rounded-md hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)]"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={navLinkClass}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${item.ai ? 'text-[var(--color-ai)]' : ''}`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && item.ai && (
                  <span className="ml-auto badge badge-violet text-[10px]">Demo</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div style={{ borderColor: 'var(--color-border)' }} className="p-3 border-t space-y-2.5">
          {!collapsed && (
            <div className="callout-secondary rounded-lg p-3">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                <span style={{ color: 'var(--color-secondary-text)' }}>Profile readiness</span>
                <span style={{ color: 'var(--color-text-primary)' }} className="font-semibold">
                  {profileCompletion.score}%
                </span>
              </div>
              <div
                style={{ backgroundColor: 'var(--color-surface-elevated)' }}
                className="w-full h-1.5 rounded-full overflow-hidden"
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${profileCompletion.score}%`, backgroundColor: 'var(--color-success)' }}
                />
              </div>
              <Link
                to="/onboarding"
                style={{ color: 'var(--color-secondary-text)' }}
                className="mt-2 inline-block text-xs font-medium hover:underline"
              >
                Update onboarding
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => { logout(); navigate('/login'); }}
            title={collapsed ? 'Sign out' : undefined}
            style={{ color: 'var(--color-text-secondary)' }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-ring)] ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* ── Mobile Drawer ───────────────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
            className="relative w-72 max-w-[85vw] border-r h-full shadow-2xl flex flex-col z-10"
          >
            <div
              style={{ borderColor: 'var(--color-border)' }}
              className="h-16 flex items-center justify-between px-5 border-b"
            >
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                style={{ color: 'var(--color-text-muted)' }}
                className="p-1.5 rounded-md hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]"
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
                    className={mobileNavLinkClass}
                  >
                    <Icon className={`w-4 h-4 ${item.ai ? 'text-[var(--color-ai)]' : ''}`} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Mobile theme toggle */}
            <div style={{ borderColor: 'var(--color-border)' }} className="p-4 border-t">
              <button
                type="button"
                onClick={() => { toggleTheme(); setMobileOpen(false); }}
                style={{ color: 'var(--color-text-secondary)' }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Content Column ─────────────────────────── */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
        }`}
      >
        {/* Top Navigation Bar */}
        <header
          style={{
            backgroundColor: isDark ? 'rgba(24,24,24,0.95)' : 'rgba(237,235,232,0.95)',
            borderColor: 'var(--color-border)',
          }}
          className="sticky top-0 z-30 h-16 backdrop-blur border-b px-4 sm:px-6 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              style={{ color: 'var(--color-text-muted)' }}
              className="lg:hidden p-2 rounded-lg hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              to="/"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface-elevated)',
                color: 'var(--color-text-secondary)',
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>

            <form onSubmit={handleGlobalSearch} className="relative hidden sm:block w-72 md:w-96">
              <Search
                style={{ color: 'var(--color-text-muted)' }}
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search scholarships, internships, skills..."
                aria-label="Search opportunities"
                className="input pl-9"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle – topbar pill (desktop) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface-elevated)',
                color: 'var(--color-text-secondary)',
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>

            {/* Language toggle */}
            <button
              type="button"
              onClick={() =>
                updateSettings('language', 'language', settings.language === 'en' ? 'hi' : 'en')
              }
              title="Toggle language preview (English / Hindi placeholder)"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface-elevated)',
                color: 'var(--color-text-secondary)',
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{settings.language === 'hi' ? 'हिन्दी' : 'EN'}</span>
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="View deadline notifications"
                aria-expanded={notifOpen}
                style={{
                  borderColor: 'var(--color-border)',
                  backgroundColor: 'var(--color-surface-elevated)',
                  color: 'var(--color-text-secondary)',
                }}
                className="relative p-2 rounded-lg border hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors"
              >
                <Bell className="w-4 h-4" />
                {upcomingDeadlines.length > 0 && (
                  <span
                    style={{ backgroundColor: 'var(--color-success)' }}
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                  />
                )}
              </button>

              {notifOpen && (
                <div
                  style={{
                    backgroundColor: 'var(--color-surface-elevated)',
                    borderColor: 'var(--color-border)',
                    boxShadow: 'var(--shadow-elevated)',
                  }}
                  className="absolute right-0 mt-2 w-80 rounded-lg border p-3 z-40"
                >
                  <div
                    style={{ borderColor: 'var(--color-border)' }}
                    className="flex items-center justify-between pb-2 mb-2 border-b"
                  >
                    <span style={{ color: 'var(--color-text-primary)' }} className="text-xs font-semibold">
                      Upcoming Saved Deadlines
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      style={{ color: 'var(--color-text-muted)' }}
                      className="text-xs hover:text-[var(--color-text-primary)]"
                    >
                      Close
                    </button>
                  </div>
                  {upcomingDeadlines.length === 0 ? (
                    <p style={{ color: 'var(--color-text-secondary)' }} className="text-xs py-3 text-center">
                      Save opportunities to see deadline reminders here.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {upcomingDeadlines.map((opp) => (
                        <li key={opp.id}>
                          <Link
                            to={`/opportunities/${opp.id}`}
                            onClick={() => setNotifOpen(false)}
                            className="block rounded-md p-2 hover:bg-[var(--color-surface-hover)] transition-colors"
                          >
                            <p style={{ color: 'var(--color-text-primary)' }} className="text-xs font-medium truncate">
                              {opp.title}
                            </p>
                            <p style={{ color: 'var(--color-text-muted)' }} className="text-[11px]">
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

            {/* Profile link */}
            <Link
              to="/profile"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface-elevated)',
              }}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg border hover:bg-[var(--color-surface-hover)] transition-colors"
            >
              <span
                style={{
                  backgroundColor: 'var(--color-secondary-bg)',
                  borderColor: 'var(--color-secondary-border)',
                  color: 'var(--color-secondary-text)',
                }}
                className="w-7 h-7 rounded-md border text-xs font-semibold flex items-center justify-center"
              >
                {(profile?.name || 'A').charAt(0).toUpperCase()}
              </span>
              <div className="hidden md:block text-left">
                <p style={{ color: 'var(--color-text-primary)' }} className="text-xs font-semibold leading-tight">
                  {profile?.name || 'Student'}
                </p>
                <p style={{ color: 'var(--color-text-muted)' }} className="text-[11px] leading-tight">
                  {profile?.isDemo ? 'Demo Profile' : `${profile?.degree || 'Student'}`}
                </p>
              </div>
            </Link>
          </div>
        </header>

        {/* ── Page Content ─────────────────────────────── */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto animate-fade-in">
          {settings.language === 'hi' && (
            <div className="callout-secondary mb-4 text-xs">
              <strong style={{ color: 'var(--color-text-primary)' }}>
                हिन्दी पूर्वावलोकन (Hindi Interface Placeholder):
              </strong>{' '}
              PathBridge supports simple English today; regional language UI localization is planned for upcoming releases.
            </div>
          )}
          {(title || subtitle) && (
            <div className="mb-6">
              {title && (
                <h1
                  style={{ color: 'var(--color-text-primary)' }}
                  className="text-2xl font-bold tracking-tight"
                >
                  {title}
                </h1>
              )}
              {subtitle && (
                <p style={{ color: 'var(--color-text-secondary)' }} className="mt-1 text-sm">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
