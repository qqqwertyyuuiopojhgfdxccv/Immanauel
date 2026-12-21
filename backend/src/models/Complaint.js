import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, enum: ["Water", "Electricity", "Roads", "Sanitation", "Public Safety", "Other"] },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  location: { type: String, required: true, trim: true, maxlength: 180 },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved", "Rejected"], default: "Pending" },
  adminRemark: { type: String, default: "", maxlength: 500 }
}, { timestamps: true });

export default mongoose.model("Complaint", complaintSchema);
