import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Course from "./models/Course.js";
import Student from "./models/Student.js";
import Faculty from "./models/Faculty.js";
import User from "./models/User.js";

dotenv.config();

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✓ Connected to MongoDB");

    // Clear existing data
    await Course.deleteMany({});
    await Student.deleteMany({});
    await Faculty.deleteMany({});
    await User.deleteMany({});
    console.log("✓ Cleared existing data");

    // Create password hash
    const hashedPassword = await bcrypt.hash("password123", 10);

    // Create sample users
    const users = await User.create([
      {
        name: "Dr. John Smith",
        email: "john.smith@college.com",
        password: hashedPassword,
        role: "Faculty",
      },
      {
        name: "Prof. Sarah Johnson",
        email: "sarah.johnson@college.com",
        password: hashedPassword,
        role: "Faculty",
      },
      {
        name: "Alice Kumar",
        email: "alice@student.com",
        password: hashedPassword,
        role: "Student",
      },
      {
        name: "Bob Singh",
        email: "bob@student.com",
        password: hashedPassword,
        role: "Student",
      },
      {
        name: "Charlie Patel",
        email: "charlie@student.com",
        password: hashedPassword,
        role: "Student",
      },
      {
        name: "Diana Roy",
        email: "diana@student.com",
        password: hashedPassword,
        role: "Student",
      },
    ]);

    console.log("✓ Created 6 users (2 Faculty, 4 Students)");

    // Create sample faculty
    const faculty = await Faculty.create([
      {
        name: "Dr. John Smith",
        email: "john.smith@college.com",
        department: "Computer Science",
        qualification: "PhD in CS",
        userId: users[0]._id,
      },
      {
        name: "Prof. Sarah Johnson",
        email: "sarah.johnson@college.com",
        department: "Mathematics",
        qualification: "M.Tech in Mathematics",
        userId: users[1]._id,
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

    console.log("\n✅ Database seeded successfully!");
    console.log("\n📝 Test Login Credentials:");
    console.log("========================");
    console.log("\n👨‍🏫 Faculty Account:");
    console.log("   Email: john.smith@college.com");
    console.log("   Password: password123");
    console.log("\n👨‍🎓 Student Account:");
    console.log("   Email: alice@student.com");
    console.log("   Password: password123");

    process.exit(0);
  } catch (err) {
    console.error("✗ Error seeding database:", err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

seedDatabase();
