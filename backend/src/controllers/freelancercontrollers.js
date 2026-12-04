import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";

async function activefreelancer(req, res) {
  const { userId, bio, skills, hourlyRate, experience, project } = req.body;
  const { profilepic, resume } = req.files;
  const newfreelancer = new freelancerModel({
    user: userId,
    bio,
    skills,
    hourlyRate,
    experience,
    project,
    profilepic,
    resume,
  });
  const newfreelancerdata = await newfreelancer.save();
  await userModel.findByIdAndUpdate(userId, { role: "freelancer" });
  return res.send({
    success: true,
    message: "freelancer account created successfully",
    data: newfreelancerdata,
  });
}
async function getfreelancerprofile(req, res) {
  const freelancerId = req.params.id;
  const freelancerData = await freelancerModel.findById(freelancerId);

  return res.send({ success: true, message: "success", data: freelancerData });
}
export { activefreelancer, getfreelancerprofile };
