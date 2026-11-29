import mongoose from 'mongoose';

const mentorshipRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    mentorId: { type: String, required: true },
    topic: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Pending', 'Accepted', 'Completed'], default: 'Pending' },
  },
  { timestamps: true }
);

export const MentorshipRequest = mongoose.model('MentorshipRequest', mentorshipRequestSchema);

