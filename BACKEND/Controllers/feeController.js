import Fee from "../models/Fee.js";

export const createFee = async (req, res) => {
  try {
    const fee = new Fee(req.body);
    await fee.save();
    res.status(201).json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getFees = async (req, res) => {
  try {
    const fees = await Fee.find().populate("studentId");
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getFeeById = async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id).populate("studentId");
    res.json(fee);
  } catch {
    res.status(404).json({ error: "Fee record not found" });
  }
};

export const updateFee = async (req, res) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteFee = async (req, res) => {
  try {
    await Fee.findByIdAndDelete(req.params.id);
    res.json({ message: "Fee record deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};