import ProjectModel from "./../models/Project.js";
import proposalModel from "./../models/Proposals.js";

import contractModel from "./../models/Contracts.js";

async function createProject(req, res) {
  const { title, description, budget, requiredSkills, deadline, category } =
    req.body;
  const { userId } = req.user;
  console.log(userId);
  const newProject = new ProjectModel({
    client: userId,
    title,
    description,
    deadline,
    budget,
    requiredSkills,
    category,
  });
  const newprojectData = await newProject.save();
  return res.send({
    success: true,
    message: "Project Create Successfully",
    data: newprojectData,
  });
}

async function uploadProject(req, res) {
  const { title, description, budget, requiredSkills, deadline } = req.body;
  const freelancerId = req.user.freelancer._id;
  const proposal = new proposalModel();
  const updateProjectData = await ProjectModel.findByIdAndUpdate(ProjectId, {
    title,
    description,
    budget,
    requiredSkills,
    deadline,
  });

  return res.send({
    success: true,
    message: "Project Create Successfully",
  });
}
async function deleteProject(req, res) {
  const { ProjectId } = req.body;
  await ProjectModel.findByIdAndDelete(ProjectId);
  return res.send({
    success: true,
    message: "Project delete Successfully",
  });
}

async function getclientProject(req, res) {
  const { userId } = req.user;
  const clientProjects = await ProjectModel.find({ client: userId }).lean();
  const data = [];
  for (let clientProject of clientProjects) {
    const projectId = clientProject._id;
    const allApplicants = await proposalModel
      .find({ project: projectId })
      .populate("freelancer")
      .lean();
    data.push({ ...clientProject, applicants: allApplicants });
  }
  return res.send({
    success: true,
    message: "success",
    data: data,
  });
}
async function getAllProject(req, res) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = req.query.search;
  const category = req.query.category;
  const filter = { status: "pending" };
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }
  if (category && category != "All") {
    filter.category = category;
  }
  const skip = (page - 1) * limit;

  const allProjects = await ProjectModel.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalprojects = await ProjectModel.countDocuments({
    status: "pending",
  });
  const hasMoreData = totalprojects > page * limit;
  return res.send({
    success: true,
    message: "success",
    data: allProjects,
    pagination: { hasMoreData },
  });
}
async function getprojectDetail(req, res) {
  const { projectId } = req.params;
  const projectDetails =
    await ProjectModel.findById(projectId).populate("client");
  return res.send({ success: true, message: "success", data: projectDetails });
}
async function applyproject(req, res) {
  const { projectId, bidAmount, completeDays, proposalText } = req.body;
  console.log(req.body);
  const freelancerId = req.user.freelancer._id;
  // const { userId } = req.user;
  const proposal = new proposalModel({
    project: projectId,
    freelancer: freelancerId,
    bidAmount,
    completeDays,
    proposalText,
  });
  const newproposal = await proposal.save();
  return res.send({
    success: true,
    message: "project Applied Successfully",
    data: newproposal,
  });
}
async function acceptproposal(req, res) {
  const { proposalId, freelancerId } = req.body;
  const { userId } = req.user;
  const proposalData = await proposalModel.findById(proposalId);
  const projectId = proposalData.project;
  await proposalModel.findByIdAndUpdate(projectId, { status: "in-progress" });
  const newContract = new contractModel({
    freelancer: freelancerId,
    client: userId,
    proposal: proposalId,
    status: "active",
    aggredAmount: proposalData.bidAmount,
  });
  const newContractData = await newContract.save();
  proposalData.status = "accept";
  await proposalData.save();
  return res.send({
    success: true,
    message: "contract created successfully",
    data: newContractData,
  });
}
async function markprojectComplete(req, res) {
  const { projectId } = req.body;
  const projectData = await ProjectModel.findById(projectId);
  const proposalData = await proposalModel.findOne({
    project: projectId,
    status: "accept",
  });
  const proposalId = proposalData._id;
  const contractData = await contractModel.findOne({ proposal: proposalId });
  contractData.status = "completed";
  projectData.status = "completed";
  await projectData.save();
  await contractData.save();

  return res.send({
    success: true,
    message: "project marked as completed successfully",
  });
}
export {
  createProject,
  uploadProject,
  deleteProject,
  getclientProject,
  getAllProject,
  getprojectDetail,
  applyproject,
  acceptproposal,
  markprojectComplete,
};
