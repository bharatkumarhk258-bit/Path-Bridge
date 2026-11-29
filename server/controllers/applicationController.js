import { Application } from '../models/Application.js';
import { MentorshipRequest } from '../models/MentorshipRequest.js';

export async function listApplications(req, res) {
  try {
    const applications = await Application.find({ userId: req.userId }).populate('opportunityId').lean();
    return res.json({ applications });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch applications.' });
  }
}

export async function upsertApplication(req, res) {
  try {
    const { opportunityId, status, notes, checklist } = req.body;
    if (!opportunityId) return res.status(400).json({ error: 'opportunityId is required.' });

    const application = await Application.findOneAndUpdate(
      { userId: req.userId, opportunityId },
      { ...(status && { status }), ...(notes !== undefined && { notes }), ...(checklist && { checklist }) },
      { new: true, upsert: true }
    );
    return res.json({ application });
  } catch {
    return res.status(500).json({ error: 'Failed to save application.' });
  }
}

export async function deleteApplication(req, res) {
  try {
    await Application.findOneAndDelete({ userId: req.userId, opportunityId: req.params.opportunityId });
    return res.json({ deleted: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete application.' });
  }
}

export async function createMentorshipRequest(req, res) {
  try {
    const { mentorId, topic, message } = req.body;
    if (!mentorId || !topic || !message) {
      return res.status(400).json({ error: 'mentorId, topic, and message are required.' });
    }
    const request = await MentorshipRequest.create({
      userId: req.userId,
      mentorId,
      topic,
      message,
    });
    return res.status(201).json({ request });
  } catch {
    return res.status(500).json({ error: 'Failed to submit mentorship request.' });
  }
}

export async function assistantRespond(req, res) {
  const { prompt, opportunityTitle } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required.' });

  const hasLiveKey = Boolean(process.env.AI_PROVIDER_API_KEY);
  return res.json({
    mode: hasLiveKey ? 'configured' : 'demo',
    reply: `[Server Demo Response] Guidance for "${prompt}"${opportunityTitle ? ` regarding ${opportunityTitle}` : ''}: Connect an LLM provider via AI_PROVIDER_API_KEY in server/.env to enable live responses.`,
  });
}

