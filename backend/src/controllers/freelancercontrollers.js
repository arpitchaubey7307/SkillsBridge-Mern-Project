import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";

async function activefreelancer(req, res) {
  const { bio, skills, hourlyRate, experience, projects, location, expertise } =
    req.body;
  const { userId } = req.user;
  const { profilePic, resume } = req.files;
  const newfreelancer = new freelancerModel({
    user: userId,
    bio,
    skills: JSON.parse(skills),
    hourlyRate,
    experience,
    projects: JSON.parse(projects),
    profilePic: profilePic[0].filename,
    resume: resume[0].filename,
    location,
    expertise,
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
  const freelancerData = await freelancerModel
    .findById(freelancerId)
    .populate("user");

  return res.send({ success: true, message: "success", data: freelancerData });
}
async function getAllFreelancers(req, res) {
  const AllFreelancers = await freelancerModel.find().populate("user");
  return res.send({
    success: true,
    message: "Success",
    data: AllFreelancers,
  });
}
export { activefreelancer, getfreelancerprofile, getAllFreelancers };
