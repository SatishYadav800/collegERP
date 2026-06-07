import mongoose from "mongoose";

const examSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  name: { type: String, required: true },
  marksObtained: { type: Number },
  totalMarks: { type: Number, required: true },
  date: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model("Exam", examSchema);