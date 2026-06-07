/**
 * Student Routes Module
 * 
 * Defines all RESTful API endpoints for student resource management with role-based access control.
 * Routes are protected by authentication and authorization middleware.
 * 
 * @module Routes/studentRoutes
 * @requires express
 * @requires ../Controllers/studentController.js
 * @requires ../middleware/auth.js
 */

/**
 * POST / - Create a new student
 * @protected
 * @authorized Admin
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Object} Created student object
 */

/**
 * GET / - Retrieve all students
 * @protected
 * @authorized Admin, Faculty
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Array} Array of student objects
 */

/**
 * GET /:id - Retrieve a single student by ID
 * @protected
 * @authorized Admin, Faculty, Student
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Student ID
 * @param {Object} res - Express response object
 * @returns {Object} Student object
 */

/**
 * PUT /:id - Update an existing student
 * @protected
 * @authorized Admin
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Student ID
 * @param {Object} req.body - Updated student data
 * @param {Object} res - Express response object
 * @returns {Object} Updated student object
 */

/**
 * DELETE /:id - Delete a student
 * @protected
 * @authorized Admin
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Student ID
 * @param {Object} res - Express response object
 * @returns {Object} Deletion confirmation
 */
import express from "express";
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../Controllers/studentControllers.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Admin only: create student
router.post("/", protect, authorize("Admin"), createStudent);
// Admin + Faculty: view all students
router.get("/", protect, authorize("Admin", "Faculty"), getStudents);
// Admin + Faculty + Student: view single student
router.get(
  "/:id",
  protect,
  authorize("Admin", "Faculty", "Student"),
  getStudentById,
);
// Admin only: update student
router.put("/:id", protect, authorize("Admin"), updateStudent);
// Admin only: delete student
router.delete("/:id", protect, authorize("Admin"), deleteStudent);

export default router;
