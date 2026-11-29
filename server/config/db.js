import mongoose from 'mongoose';

export async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in environment variables.');
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
}

