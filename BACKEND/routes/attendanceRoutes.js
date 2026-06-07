import express from "express";
import {
  createAttendance,
  getAttendance,
  getAttendanceById,
  getAttendanceByStudent,
  getAttendanceByCourse,
  getStudentsInCourse,
  updateAttendance,
  deleteAttendance,
} from "../Controllers/attendanceController.js";

import { sendNotification } from "../utils/notification.js";

const router = express.Router();

// 🔥 CREATE Attendance + Notification
router.post("/", async (req, res) => {
  try {
    await createAttendance(req, res);

    // 🔔 notification fire
    sendNotification("📢 New attendance marked!");
  } catch (error) {
    console.error(error);
  }
});

// GET routes
router.get("/", getAttendance);
router.get("/student/:studentId", getAttendanceByStudent);
router.get("/course/:courseId", getAttendanceByCourse);
router.get("/course/:courseId/students", getStudentsInCourse);
router.get("/:id", getAttendanceById);

// 🔥 UPDATE Attendance + Notification
router.put("/:id", async (req, res) => {
  try {
    await updateAttendance(req, res);

    sendNotification("✏️ Attendance updated!");
  } catch (error) {
    console.error(error);
  }
});

// 🔥 DELETE Attendance + Notification
router.delete("/:id", async (req, res) => {
  try {
    await deleteAttendance(req, res);

    sendNotification("❌ Attendance deleted!");
  } catch (error) {
    console.error(error);
  }
});

export default router;