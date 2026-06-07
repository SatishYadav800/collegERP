import mongoose from "mongoose";

const librarySchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, unique: true },
  quantity: { type: Number, required: true },
  issueDate: { type: Date },
  returnDate: { type: Date },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" }
}, { timestamps: true });

export default mongoose.model("Library", librarySchema);