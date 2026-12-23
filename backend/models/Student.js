import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  rollNumber: {
    type: String,
    required: true,
    unique: true
  },
  branch: {
    type: String,
    default: 'CSE'
  }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
