import mongoose from "mongoose";
const proposalSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Projects" },
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "freelancers" },
    bidAmount: { type: Number },
    completeDays: { type: Number },
    status: {
      type: String,
      enum: ["pending", "accept", "reject"],
      default: "pending",
    },
    proposalText: { type: String },
  },
  { timestamps: true },
);
const proposalModel = mongoose.model("proposals", proposalSchema);
export default proposalModel;
