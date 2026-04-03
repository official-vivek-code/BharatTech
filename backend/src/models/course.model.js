import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Course title is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Course description is required"],
  },
  duration: {
    type: String,
    required: [true, "Course duration is required"],
  },
  level: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    default: "Beginner",
  },
  instructor: {
    type: String,
    default: "BharatTech Team",
  },
  price: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    enum: ["Communication", "Digital Literacy", "Vocational Training", "Other"],
    default: "Other",
  },
  students: {
    type: Number,
    default: 0,
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  image: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);

export default Course;
