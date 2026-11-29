import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { DEMO_OPPORTUNITIES } from '../data/opportunities';
import { DEMO_STUDENT_PROFILE, DEMO_MENTORS } from '../data/mentors';
import { matchOpportunity, calculateProfileCompletion } from '../utils/matchingEngine';

const AppContext = createContext(null);

const STORAGE_KEY = 'pathbridge_state_v1';

const DEFAULT_CHECKLIST = {
  reviewEligibility: false,
  prepareResume: false,
  prepareDocuments: false,
  writeApplication: false,
  reviewDeadline: false,
  visitOfficialPage: false,
};

const INITIAL_TRACKED = [
  {
    opportunityId: 'opp-001',
    status: 'Preparing',
    notes: 'Working on Pandas data visualization mini-project before submitting.',
    updatedAt: '2026-11-26',
  },
  {
    opportunityId: 'opp-002',
    status: 'Saved',
    notes: 'Need to collect bonafide certificate from college office.',
    updatedAt: '2026-11-25',
  },
  {
    opportunityId: 'opp-003',
    status: 'Applied',
    notes: 'Team registered with 2 classmates; working on prototype.',
    updatedAt: '2026-11-24',
  },
];

const INITIAL_SETTINGS = {
  notifications: {
    deadlineAlerts: true,
    weeklyMatches: true,
    mentorReplies: true,
  },
  language: 'en', // 'en' | 'hi' (interface placeholder)
  privacy: {
    showProfileToMentors: true,
    anonymousAnalytics: true,
  },
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore storage errors and use defaults
  }
  return {
    isAuthenticated: true,
    onboardingCompleted: true,
    profile: DEMO_STUDENT_PROFILE,
    savedIds: ['opp-001', 'opp-002', 'opp-005', 'opp-009'],
    trackedApplications: INITIAL_TRACKED,
    checklists: {
      'opp-001': { ...DEFAULT_CHECKLIST, reviewEligibility: true, prepareResume: true },
    },
    roadmapCompletedSteps: {
      'opp-001': ['doc-resume'],
    },
    mentorRequests: [],
    settings: INITIAL_SETTINGS,
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const addToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const loginDemo = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      onboardingCompleted: true,
      profile: prev.profile?.name ? prev.profile : DEMO_STUDENT_PROFILE,
    }));
    addToast('Signed in as Aarav Sharma (Demo Profile).');
  };

  const loginWithCredentials = (email) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      profile: {
        ...prev.profile,
        email: email || prev.profile.email,
      },
    }));
    addToast('Welcome back to PathBridge.');
  };

  const registerUser = ({ name, email }) => {
    const freshProfile = {
      ...DEMO_STUDENT_PROFILE,
      id: `student-${Date.now()}`,
      isDemo: false,
      name: name || 'Student',
      email,
      college: '',
      degree: 'BTech',
      branch: '',
      currentYear: 1,
      graduationYear: 2029,
      cgpa: '',
      location: 'India',
      city: '',
      skills: [],
      interests: [],
      preferences: {
        workMode: 'Remote',
        preferredLocation: 'India',
        categories: ['Internships', 'Scholarships'],
        paidOnly: false,
        deadlineWindow: '30days',
      },
    };
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      onboardingCompleted: false,
      profile: freshProfile,
    }));
    addToast('Account created! Let’s complete your student profile.');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    addToast('Signed out.', 'info');
  };

  const updateProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
    addToast('Profile updated.');
  };

  const completeOnboarding = (finalProfile) => {
    setState((prev) => ({
      ...prev,
      onboardingCompleted: true,
      profile: { ...prev.profile, ...finalProfile },
    }));
    addToast('Profile saved! Your personalized matches are ready.');
  };

  const toggleSaveOpportunity = (opportunityId) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(opportunityId);
      const nextSaved = exists
        ? prev.savedIds.filter((id) => id !== opportunityId)
        : [...prev.savedIds, opportunityId];
      addToast(exists ? 'Removed from saved opportunities.' : 'Saved to your opportunities.');
      return { ...prev, savedIds: nextSaved };
    });
  };

  const upsertTrackedApplication = (opportunityId, status = 'Saved', notes) => {
    setState((prev) => {
      const existing = prev.trackedApplications.find((a) => a.opportunityId === opportunityId);
      const today = new Date().toISOString().slice(0, 10);
      let nextTracked;
      if (existing) {
        nextTracked = prev.trackedApplications.map((a) =>
          a.opportunityId === opportunityId
            ? { ...a, status, notes: notes !== undefined ? notes : a.notes, updatedAt: today }
            : a
        );
        addToast(`Application status updated to ${status}.`);
      } else {
        nextTracked = [
          { opportunityId, status, notes: notes ?? '', updatedAt: today },
          ...prev.trackedApplications,
        ];
        addToast(`Added to Application Tracker (${status}).`);
      }
      return { ...prev, trackedApplications: nextTracked };
    });
  };

  const removeTrackedApplication = (opportunityId) => {
    setState((prev) => ({
      ...prev,
      trackedApplications: prev.trackedApplications.filter((a) => a.opportunityId !== opportunityId),
    }));
    addToast('Removed from Application Tracker.', 'info');
  };

  const toggleChecklistItem = (opportunityId, itemKey) => {
    setState((prev) => {
      const current = prev.checklists[opportunityId] || { ...DEFAULT_CHECKLIST };
      return {
        ...prev,
        checklists: {
          ...prev.checklists,
          [opportunityId]: {
            ...current,
            [itemKey]: !current[itemKey],
          },
        },
      };
    });
  };

  const toggleRoadmapStep = (opportunityId, stepId) => {
    setState((prev) => {
      const current = prev.roadmapCompletedSteps[opportunityId] || [];
      const exists = current.includes(stepId);
      const next = exists ? current.filter((id) => id !== stepId) : [...current, stepId];
      return {
        ...prev,
        roadmapCompletedSteps: {
          ...prev.roadmapCompletedSteps,
          [opportunityId]: next,
        },
      };
    });
  };

  const requestMentorship = (mentorId, topic, message) => {
    const newRequest = {
      id: `req-${Date.now()}`,
      mentorId,
      topic,
      message,
      status: 'Requested (Demo)',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      mentorRequests: [newRequest, ...prev.mentorRequests],
    }));
    addToast('Mentorship request sent (demo mode).');
  };

  const updateSettings = (section, key, value) => {
    setState((prev) => ({
      ...prev,
      settings:
        section === 'language'
          ? { ...prev.settings, language: value }
          : {
              ...prev.settings,
              [section]: { ...prev.settings[section], [key]: value },
            },
    }));
    addToast('Preferences saved.');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      isAuthenticated: true,
      onboardingCompleted: true,
      profile: DEMO_STUDENT_PROFILE,
      savedIds: ['opp-001', 'opp-002', 'opp-005', 'opp-009'],
      trackedApplications: INITIAL_TRACKED,
      checklists: {
        'opp-001': { ...DEFAULT_CHECKLIST, reviewEligibility: true, prepareResume: true },
      },
      roadmapCompletedSteps: {
        'opp-001': ['doc-resume'],
      },
      mentorRequests: [],
      settings: INITIAL_SETTINGS,
    });
    addToast('Demo data restored to Aarav Sharma defaults.');
  };

  const matchedOpportunities = useMemo(() => {
    return DEMO_OPPORTUNITIES.map((opp) => ({
      ...opp,
      match: matchOpportunity(state.profile, opp),
    })).sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
  }, [state.profile]);

  const profileCompletion = useMemo(
    () => calculateProfileCompletion(state.profile),
    [state.profile]
  );

  const value = {
    ...state,
    mentors: DEMO_MENTORS,
    opportunities: matchedOpportunities,
    profileCompletion,
    toasts,
    addToast,
    dismissToast,
    loginDemo,
    loginWithCredentials,
    registerUser,
    logout,
    updateProfile,
    completeOnboarding,
    toggleSaveOpportunity,
    upsertTrackedApplication,
    removeTrackedApplication,
    toggleChecklistItem,
    toggleRoadmapStep,
    requestMentorship,
    updateSettings,
    resetDemoData,
    defaultChecklist: DEFAULT_CHECKLIST,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

