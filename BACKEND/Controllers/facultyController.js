import Faculty from "../models/Faculty.js";

export const createFaculty = async (req, res) => {
  try {
    const faculty = new Faculty(req.body);
    await faculty.save();
    res.status(201).json(faculty);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    res.json(faculty);
  } catch {
    res.status(404).json({ error: "Faculty not found" });
  }
};

export const getFacultyByEmail = async (req, res) => {
  try {
    const email = req.query.email; // Use query parameter instead of URL path
    if (!email) {
      return res.status(400).json({ error: "Email parameter required" });
    }
    console.log("Searching faculty by email:", email);
    const faculty = await Faculty.findOne({ email });
    if (!faculty) {
      console.log("Faculty not found for email:", email);
      return res.status(404).json({ error: "Faculty not found" });
    }
    res.json(faculty);
  } catch (err) {
    console.error("getFacultyByEmail error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(faculty);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    await Faculty.findByIdAndDelete(req.params.id);
    res.json({ message: "Faculty deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
