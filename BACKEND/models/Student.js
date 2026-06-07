import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  course: { type: String, required: true },
  year: { type: Number, required: true },
  attendance: [{ type: mongoose.Schema.Types.ObjectId, ref: "Attendance" }],
  marks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Exam" }],
  fees: [{ type: mongoose.Schema.Types.ObjectId, ref: "Fee" }]
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);