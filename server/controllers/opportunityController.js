import { Opportunity } from '../models/Opportunity.js';
import { User } from '../models/User.js';
import { computeMatch } from '../services/matchingService.js';

export async function listOpportunities(req, res) {
  try {
    const { category, workMode, q } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (workMode && workMode !== 'All') filter.workMode = workMode;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const opportunities = await Opportunity.find(filter).sort({ deadline: 1 }).lean();
    return res.json({ opportunities });
  } catch {
    return res.status(500).json({ error: 'Failed to load opportunities.' });
  }
}

export async function getOpportunityById(req, res) {
  try {
    const opportunity = await Opportunity.findById(req.params.id).lean();
    if (!opportunity) return res.status(404).json({ error: 'Opportunity not found.' });
    return res.json({ opportunity });
  } catch {
    return res.status(500).json({ error: 'Failed to load opportunity.' });
  }
}

export async function getMatchedOpportunities(req, res) {
  try {
    const user = await User.findById(req.userId).select('-passwordHash').lean();
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const opportunities = await Opportunity.find().lean();
    const matched = opportunities
      .map((opp) => ({ ...opp, match: computeMatch(user, opp) }))
      .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);

    return res.json({ opportunities: matched });
  } catch {
    return res.status(500).json({ error: 'Failed to compute matches.' });
  }
}

export async function toggleSavedOpportunity(req, res) {
  try {
    const { opportunityId } = req.params;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const exists = user.savedOpportunityIds.some((id) => id.toString() === opportunityId);
    if (exists) {
      user.savedOpportunityIds = user.savedOpportunityIds.filter((id) => id.toString() !== opportunityId);
    } else {
      user.savedOpportunityIds.push(opportunityId);
    }
    await user.save();
    return res.json({ savedOpportunityIds: user.savedOpportunityIds });
  } catch {
    return res.status(500).json({ error: 'Failed to update saved opportunities.' });
  }
}

