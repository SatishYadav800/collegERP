import Exam from "../models/Exam.js";

export const createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getExams = async (req, res) => {
  try {
    const exams = await Exam.find().populate("courseId studentId");
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Similar getExamById, updateExam, deleteExam