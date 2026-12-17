import express from 'express';
import { Course } from './models/Course.js';
import { coursesRouter } from './routes/courses.js';

export function createApp(CourseModel = Course) {
  const app = express();
  app.use(express.json());
  app.get('/', (_req, res) => res.json({ name: 'Course Management API', courses: '/api/courses' }));
  app.use('/api/courses', coursesRouter(CourseModel));
  app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));
  app.use((error, _req, res, _next) => {
    if (error.name === 'ValidationError') return res.status(400).json({ error: 'Validation failed', details: Object.values(error.errors).map(item => item.message) });
    if (error.name === 'CastError') return res.status(400).json({ error: error.message });
    if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'Invalid JSON' });
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  });
  return app;
}
