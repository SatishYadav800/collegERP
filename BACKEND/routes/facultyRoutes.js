import express from "express";
import {
  createFaculty,
  getFaculty,
  getFacultyById,
  getFacultyByEmail,
  updateFaculty,
  deleteFaculty,
} from "../Controllers/facultyController.js";

const router = express.Router();

router.post("/", createFaculty);
router.get("/", (req, res, next) => {
  // If email query param exists, use getFacultyByEmail; otherwise use getFaculty
  if (req.query.email) {
    return getFacultyByEmail(req, res);
  }
  next();
});
router.get("/", getFaculty);
router.get("/:id", getFacultyById);
router.put("/:id", updateFaculty);
router.delete("/:id", deleteFaculty);

export default router;
