import mongoose from "mongoose";
const freelancerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    bio: { type: String },
    skills: { type: [String], default: [] },
    hourlyRate: { type: Number },
    experience: { type: String },
    projects: { type: [{ link: String, default: String }], default: [] },
    profilePic: String,
    resume: String,
    location: String,
    expertise: String,
  },
  { timestamps: true },
);

const freelancerModel = mongoose.model("freelancers", freelancerSchema);
export default freelancerModel;
