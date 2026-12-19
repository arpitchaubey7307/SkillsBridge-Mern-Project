import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";
import proposalModel from "../models/Proposals.js";
import refreshToken from "../utils/refreshToken.js";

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
  const newUserData = await userModel.findByIdAndUpdate(
    userId,
    { role: "freelancer" },
    { returnDocument: "after" },
  );
  const jwtPayload = {
    name: newUserData.name,
    email: newUserData.email,
    userId: newUserData._id,
    role: newUserData.role,
  };
  refreshToken(jwtPayload, res);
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
async function getMyApplication(req, res) {
  const freelancerId = req.user.freelancer._id;
  const allApplications = await proposalModel
    .find({ freelancer: freelancerId })
    .populate({
      path: "project",
      populate: { path: "client" },
    });

  return res.send({ success: true, message: "success", data: allApplications });
}
export {
  activefreelancer,
  getfreelancerprofile,
  getAllFreelancers,
  getMyApplication,
};
