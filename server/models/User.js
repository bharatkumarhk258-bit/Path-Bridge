import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    college: { type: String, default: '' },
    degree: { type: String, default: '' },
    branch: { type: String, default: '' },
    currentYear: { type: Number, default: 1 },
    graduationYear: { type: Number, default: 2028 },
    cgpa: { type: Number, default: null },
    location: { type: String, default: 'India' },
    skills: { type: [String], default: [] },
    interests: { type: [String], default: [] },
    preferences: {
      workMode: { type: String, default: 'Remote' },
      preferredLocation: { type: String, default: 'India' },
      categories: { type: [String], default: [] },
      paidOnly: { type: Boolean, default: false },
      deadlineWindow: { type: String, default: '30days' },
    },
    savedOpportunityIds: { type: [mongoose.Schema.Types.ObjectId], ref: 'Opportunity', default: [] },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);

