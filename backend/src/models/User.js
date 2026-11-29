import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, require: true },
    role: { type: String, enum: ["client", "freelancer", "admin"] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
const userModel = mongoose.model("users", userSchema);
export default userModel;
