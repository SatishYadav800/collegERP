import express from "express";
import { createExam, getExams } from "../Controllers/examController.js";

const router = express.Router();

router.post("/", createExam);
router.get("/", getExams);
// add get/:id, put/:id, delete/:id

export default router;
