import mongoose from 'mongoose';

export const courseSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, minlength: 2 },
  description: { type: String, required: [true, 'Description is required'], trim: true },
  instructorName: { type: String, required: [true, 'Instructor name is required'], trim: true },
  price: { type: Number, required: [true, 'Price is required'], min: 0 },
  category: { type: String, required: [true, 'Category is required'], trim: true },
  enrolledStudents: { type: Number, default: 0, min: 0, validate: { validator: Number.isInteger, message: 'Enrolled students must be an integer' } }
}, { timestamps: true, versionKey: false });

export const Course = mongoose.model('Course', courseSchema);
