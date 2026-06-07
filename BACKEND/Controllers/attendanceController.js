import Attendance from "../models/Attendence.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";

export const createAttendance = async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();

    // Add attendance record to student's attendance array
    await Student.findByIdAndUpdate(req.body.studentId, {
      $push: { attendance: attendance._id },
    });

    res.status(201).json(attendance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().populate("studentId courseId");
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAttendanceById = async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id).populate(
      "studentId courseId",
    );
    res.json(record);
  } catch {
    res.status(404).json({ error: "Attendance record not found" });
  }
};

export const getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const records = await Attendance.find({ studentId }).populate("courseId");
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAttendanceByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const records = await Attendance.find({ courseId }).populate("studentId");
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getStudentsInCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("students");

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course.students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const record = await Attendance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteAttendance = async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id);
    await Attendance.findByIdAndDelete(req.params.id);

    // Remove from student's attendance array
    if (record) {
      await Student.findByIdAndUpdate(record.studentId, {
        $pull: { attendance: req.params.id },
      });
    }

    res.json({ message: "Attendance record deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
