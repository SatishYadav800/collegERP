import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";
import Student from "./models/Student.js";
import Faculty from "./models/Faculty.js";

dotenv.config();

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✓ Connected to MongoDB");

    // Clear existing data
    await Course.deleteMany({});
    await Student.deleteMany({});
    await Faculty.deleteMany({});

    // Create sample faculty
    const faculty = await Faculty.create([
      {
        name: "Dr. John Smith",
        email: "john.smith@college.com",
        department: "Computer Science",
        qualification: "PhD in CS",
      },
      {
        name: "Prof. Sarah Johnson",
        email: "sarah.johnson@college.com",
        department: "Mathematics",
        qualification: "M.Tech in Mathematics",
      },
    ]);

    console.log("✓ Created 2 faculty members");

    // Create sample students
    const students = await Student.create([
      {
        name: "Alice Kumar",
        rollNumber: "CS001",
        email: "alice@student.com",
        course: "B.Tech CS",
        year: 1,
      },
      {
        name: "Bob Singh",
        rollNumber: "CS002",
        email: "bob@student.com",
        course: "B.Tech CS",
        year: 1,
      },
      {
        name: "Charlie Patel",
        rollNumber: "CS003",
        email: "charlie@student.com",
        course: "B.Tech CS",
        year: 1,
      },
      {
        name: "Diana Roy",
        rollNumber: "CS004",
        email: "diana@student.com",
        course: "B.Tech CS",
        year: 1,
      },
    ]);

    console.log("✓ Created 4 students");

    // Create sample courses
    const courses = await Course.create([
      {
        name: "Data Structures",
        code: "CS101",
        credits: 4,
        faculty: faculty[0]._id,
        students: [students[0]._id, students[1]._id, students[2]._id],
      },
      {
        name: "Web Development",
        code: "CS102",
        credits: 3,
        faculty: faculty[0]._id,
        students: [students[1]._id, students[2]._id, students[3]._id],
      },
      {
        name: "Calculus",
        code: "MATH101",
        credits: 4,
        faculty: faculty[1]._id,
        students: [students[0]._id, students[1]._id],
      },
    ]);

    console.log("✓ Created 3 courses with enrolled students");

    // Update students to reference courses
    await Student.updateMany(
      { rollNumber: { $in: ["CS001", "CS002", "CS003"] } },
      { $set: { course: "B.Tech CS", year: 1 } },
    );

    console.log("✓ Database seeded successfully!");
    console.log("\nTest Login Credentials:");
    console.log("==================");
    console.log("Faculty Email: john.smith@college.com");
    console.log("Faculty Password: (use your registered password)");
    console.log("\nStudent Email: alice@student.com");
    console.log("Student Password: (use your registered password)");

    process.exit(0);
  } catch (err) {
    console.error("✗ Error seeding database:", err.message);
    process.exit(1);
  }
}

seedDatabase();
