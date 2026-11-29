import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { register, login, getProfile, updateProfile } from '../controllers/authController.js';
import {
  listOpportunities,
  getOpportunityById,
  getMatchedOpportunities,
  toggleSavedOpportunity,
} from '../controllers/opportunityController.js';
import {
  listApplications,
  upsertApplication,
  deleteApplication,
  createMentorshipRequest,
  assistantRespond,
} from '../controllers/applicationController.js';

const router = Router();

// Auth & Profile
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);

// Opportunities & Matching
router.get('/opportunities', listOpportunities);
router.get('/opportunities/matched', requireAuth, getMatchedOpportunities);
router.get('/opportunities/:id', getOpportunityById);
router.post('/saved/:opportunityId', requireAuth, toggleSavedOpportunity);

// Applications & Checklists
router.get('/applications', requireAuth, listApplications);
router.post('/applications', requireAuth, upsertApplication);
router.delete('/applications/:opportunityId', requireAuth, deleteApplication);

// Mentorship & AI Assistant
router.post('/mentorship', requireAuth, createMentorshipRequest);
router.post('/assistant', requireAuth, assistantRespond);

export default router;

