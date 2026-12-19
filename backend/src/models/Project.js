import mongoose from "mongoose";
const ProjectSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    title: { type: String, required: true },
    description: { type: String },
    budget: { type: Number },
    category: { type: String },
    requiredSkills: { type: [String] },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    deadline: { type: String },
  },
  { timestamps: true },
);
const ProjectModel = mongoose.model("Projects", ProjectSchema);
export default ProjectModel;
