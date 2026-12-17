import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { Course } from '../src/models/Course.js';

const id = '507f1f77bcf86cd799439011';
const sample = { title: 'Web Development', description: 'Build websites', instructorName: 'Zeyad', price: 120, category: 'Technology' };

test('course schema enforces required data and default enrollment', async () => {
  const valid = new Course(sample);
  assert.equal(valid.enrolledStudents, 0);
  assert.equal(valid.validateSync(), undefined);
  const invalid = new Course({ ...sample, price: -1, enrolledStudents: -2 });
  assert.ok(invalid.validateSync());
});

test('course endpoints support CRUD and status codes', async () => {
  const data = new Map();
  const model = {
    find: async filter => [...data.values()].filter(course => !filter.category || course.category === filter.category),
    create: async body => { const course = { _id: id, enrolledStudents: 0, ...body }; data.set(id, course); return course; },
    findById: async key => data.get(key) || null,
    findByIdAndUpdate: async (key, body) => { const course = data.get(key); if (!course) return null; Object.assign(course, body); return course; },
    findByIdAndDelete: async key => { const course = data.get(key); data.delete(key); return course || null; }
  };
  const server = createApp(model).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const request = async (path, method = 'GET', body) => { const response = await fetch(base + path, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined }); return { status: response.status, data: response.status === 204 ? null : await response.json() }; };
  try {
    assert.equal((await request('/api/courses/invalid')).status, 400);
    assert.equal((await request('/api/courses')).data.length, 0);
    assert.equal((await request('/api/courses', 'POST', sample)).status, 201);
    assert.equal((await request('/api/courses?category=Technology')).data.length, 1);
    assert.equal((await request(`/api/courses/${id}`)).data.title, sample.title);
    assert.equal((await request(`/api/courses/${id}`, 'PATCH', { price: 150 })).data.price, 150);
    assert.equal((await request(`/api/courses/${id}`, 'PUT', { title: 'Only title' })).status, 400);
    assert.equal((await request(`/api/courses/${id}`, 'DELETE')).status, 204);
    assert.equal((await request(`/api/courses/${id}`)).status, 404);
  } finally { server.close(); }
});
