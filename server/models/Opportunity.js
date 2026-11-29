import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Internships', 'Scholarships', 'Hackathons', 'Fellowships', 'Research', 'Courses', 'Competitions'],
      required: true,
    },
    description: { type: String, required: true },
    skills: { type: [String], default: [] },
    degreeRequirements: { type: [String], default: ['Any'] },
    branchRequirements: { type: [String], default: ['Any'] },
    eligibleYears: { type: [Number], default: [1, 2, 3, 4] },
    minCgpa: { type: Number, default: null },
    deadline: { type: Date, required: true },
    location: { type: String, default: 'India' },
    workMode: { type: String, enum: ['Remote', 'Onsite', 'Hybrid'], default: 'Remote' },
    paidStatus: { type: String, default: 'Unpaid' },
    isPaid: { type: Boolean, default: false },
    benefits: { type: [String], default: [] },
    requiredDocuments: { type: [String], default: ['Resume'] },
    officialUrl: { type: String, required: true },
    source: { type: String, default: 'PathBridge Curated' },
    lastVerified: { type: Date, default: Date.now },
    verificationStatus: { type: String, default: 'Pending Verification' },
  },
  { timestamps: true }
);

export const Opportunity = mongoose.model('Opportunity', opportunitySchema);

