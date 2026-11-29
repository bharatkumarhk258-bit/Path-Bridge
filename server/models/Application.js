import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    opportunityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity', required: true },
    status: {
      type: String,
      enum: ['Saved', 'Preparing', 'Applied', 'Interview', 'Selected', 'Rejected', 'Withdrawn'],
      default: 'Saved',
    },
    notes: { type: String, default: '' },
    checklist: {
      reviewEligibility: { type: Boolean, default: false },
      prepareResume: { type: Boolean, default: false },
      prepareDocuments: { type: Boolean, default: false },
      writeApplication: { type: Boolean, default: false },
      reviewDeadline: { type: Boolean, default: false },
      visitOfficialPage: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

applicationSchema.index({ userId: 1, opportunityId: 1 }, { unique: true });

export const Application = mongoose.model('Application', applicationSchema);

