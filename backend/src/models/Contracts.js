import mongoose from "mongoose";
const contractSchema = new mongoose.Schema(
  {
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "freelancer" },
    client: { type: mongoose.Types.Schema.ObjectId, ref: "users" },
    proposal: { type: mongoose.Types.Schema.ObjectId, ref: "proposals" },
    aggredAmount: { type: Number },
    status: { type: String, enum: ["active", "completed", "cancelled"] },
  },
  { timestamps: true },
);
const contractModel = mongoose.model("contracts", contractSchema);
export default contractModel;
