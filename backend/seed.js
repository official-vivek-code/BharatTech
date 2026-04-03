import mongoose from "mongoose";
import Course from "./src/models/course.model.js";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/bharattech";

const sampleCourses = [
  {
    title: "Communication Skills Level 1",
    description: "Improve spoken English and basic pronunciation.",
    duration: "4 Weeks",
    level: "Beginner",
    instructor: "Ms. Priya Sharma",
    price: 0,
    category: "Communication",
    students: 245,
    rating: 4.5,
  },
  {
    title: "Digital Literacy for Independence",
    description: "Learn to use screen readers and basic computer operations.",
    duration: "6 Weeks",
    level: "Beginner",
    instructor: "Mr. Rajesh Kumar",
    price: 0,
    category: "Digital Literacy",
    students: 189,
    rating: 4.3,
  },
  {
    title: "Customer Support Training",
    description: "Vocational training for BPO and customer service roles.",
    duration: "8 Weeks",
    level: "Intermediate",
    instructor: "Ms. Neha Patel",
    price: 0,
    category: "Vocational Training",
    students: 156,
    rating: 4.7,
  },
  {
    title: "Advanced Communication Skills",
    description: "Master professional communication, presentation skills, and negotiation.",
    duration: "6 Weeks",
    level: "Intermediate",
    instructor: "Dr. Anita Sharma",
    price: 0,
    category: "Communication",
    students: 98,
    rating: 4.6,
  },
  {
    title: "Mobile App Basics",
    description: "Introduction to mobile applications and basic troubleshooting.",
    duration: "4 Weeks",
    level: "Beginner",
    instructor: "Mr. Vikram Singh",
    price: 0,
    category: "Digital Literacy",
    students: 134,
    rating: 4.2,
  },
  {
    title: "Data Entry Professional",
    description: "Master data entry, spreadsheets, and documentation skills.",
    duration: "5 Weeks",
    level: "Beginner",
    instructor: "Ms. Anjali Verma",
    price: 0,
    category: "Vocational Training",
    students: 267,
    rating: 4.4,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing courses
    await Course.deleteMany({});
    console.log("Cleared existing courses");

    // Insert sample courses
    const insertedCourses = await Course.insertMany(sampleCourses);
    console.log(`✅ Successfully seeded ${insertedCourses.length} sample courses!`);

    console.log("\nSample courses created:");
    insertedCourses.forEach((course) => {
      console.log(`- ${course.title} (ID: ${course._id})`);
    });

    await mongoose.connection.close();
    console.log("\nDatabase connection closed.");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
