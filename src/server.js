import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';

const uri = process.env.MONGODB_URI;
if (!uri) { console.error('Set MONGODB_URI in .env before starting the server.'); process.exit(1); }
try {
  await mongoose.connect(uri);
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => console.log(`Course Management API listening on http://localhost:${port}`));
} catch (error) { console.error('Could not connect to MongoDB:', error.message); process.exit(1); }
