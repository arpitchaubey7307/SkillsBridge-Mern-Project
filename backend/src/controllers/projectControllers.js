import ProjectModel from "./../models/Project.js";
import proposalModel from "./../models/Proposals.js";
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
  const getAllProjects = await ProjectModel.find();
  return res.send({
    success: true,
    message: "success",
    data: getAllProjects,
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
export {
  createProject,
  uploadProject,
  deleteProject,
  getclientProject,
  getAllProject,
  getprojectDetail,
  applyproject,
};
