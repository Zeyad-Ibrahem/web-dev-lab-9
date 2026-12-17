import { Router } from 'express';
import mongoose from 'mongoose';

const allowedFields = ['title', 'description', 'instructorName', 'price', 'category', 'enrolledStudents'];
function pickFields(body) { return Object.fromEntries(allowedFields.filter(key => Object.hasOwn(body || {}, key)).map(key => [key, body[key]])); }

export function coursesRouter(CourseModel) {
  const router = Router();
  router.get('/', async (req, res, next) => {
    try {
      const filter = req.query.category ? { category: req.query.category } : {};
      res.json(await CourseModel.find(filter));
    } catch (error) { next(error); }
  });
  router.post('/', async (req, res, next) => {
    try { res.status(201).json(await CourseModel.create(pickFields(req.body))); }
    catch (error) { next(error); }
  });
  router.param('id', (req, res, next, id) => {
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid course ID' });
    next();
  });
  router.get('/:id', async (req, res, next) => {
    try {
      const course = await CourseModel.findById(req.params.id);
      if (!course) return res.status(404).json({ error: 'Course not found' });
      res.json(course);
    } catch (error) { next(error); }
  });
  router.put('/:id', async (req, res, next) => {
    try {
      const data = pickFields(req.body);
      for (const field of ['title', 'description', 'instructorName', 'price', 'category']) {
        if (!Object.hasOwn(data, field)) return res.status(400).json({ error: `${field} is required for a full update` });
      }
      const course = await CourseModel.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true, overwrite: true });
      if (!course) return res.status(404).json({ error: 'Course not found' });
      res.json(course);
    } catch (error) { next(error); }
  });
  router.patch('/:id', async (req, res, next) => {
    try {
      const data = pickFields(req.body);
      if (!Object.keys(data).length) return res.status(400).json({ error: 'No course fields supplied' });
      const course = await CourseModel.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
      if (!course) return res.status(404).json({ error: 'Course not found' });
      res.json(course);
    } catch (error) { next(error); }
  });
  router.delete('/:id', async (req, res, next) => {
    try {
      const course = await CourseModel.findByIdAndDelete(req.params.id);
      if (!course) return res.status(404).json({ error: 'Course not found' });
      res.status(204).end();
    } catch (error) { next(error); }
  });
  return router;
}
