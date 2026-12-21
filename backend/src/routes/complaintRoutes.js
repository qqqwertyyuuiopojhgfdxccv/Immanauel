import { Router } from "express";
import Complaint from "../models/Complaint.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res) => {
  try {
    const { title, category, description, location } = req.body;
    if (![title, category, description, location].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "Please complete every complaint field." });
    }
    const complaint = await Complaint.create({
      user: req.user._id, title: title.trim(), category,
      description: description.trim(), location: location.trim()
    });
    res.status(201).json({ message: "Complaint submitted successfully.", complaint });
  } catch (error) {
    res.status(400).json({ message: "Could not submit complaint.", error: error.message });
  }
});

router.get("/my", protect, async (req, res) => {
  const complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ complaints });
});

router.get("/", protect, adminOnly, async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status && status !== "All") filter.status = status;
  if (search) filter.$or = [
    { title: { $regex: search, $options: "i" } },
    { location: { $regex: search, $options: "i" } },
    { category: { $regex: search, $options: "i" } }
  ];
  const complaints = await Complaint.find(filter).populate("user", "name email").sort({ createdAt: -1 });
  res.json({ complaints });
});

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status, adminRemark = "" } = req.body;
    if (!["Pending", "In Progress", "Resolved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid complaint status." });
    }
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id, { status, adminRemark: String(adminRemark).slice(0, 500) },
      { new: true, runValidators: true }
    ).populate("user", "name email");
    if (!complaint) return res.status(404).json({ message: "Complaint not found." });
    res.json({ message: "Complaint status updated.", complaint });
  } catch (error) {
    res.status(400).json({ message: "Could not update complaint.", error: error.message });
  }
});

export default router;
