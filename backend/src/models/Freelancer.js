import mongoose from "mongoose";
const freelancerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    bio: { type: String },
    skills: { type: [String], default: [] },
    hourlyRate: { type: Number },
    experience: { type: String },
    Project: { type: [{ link: String, default: String }], default: [] },
    ProfilePic: String,
    resume: String,
    location: String,
    expertise: String,
  },
  { timestamps: true },
);

const freelancerModel = mongoose.model("freelancers", freelancerSchema);
export default freelancerModel;
