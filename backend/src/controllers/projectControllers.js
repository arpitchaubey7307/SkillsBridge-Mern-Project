import ProjectModel from "./../models/Project.js";
async function createProject(req, res) {
  const { title, description, budget, requiredSkills, deadline, category } =
    req.body;
  const { userId } = req.user;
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
    data: updateProjectData,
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
  const clientProjects = await ProjectModel.find({ client: userId });
  return res.send({
    success: true,
    message: "success",
    data: clientProjects,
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
export {
  createProject,
  uploadProject,
  deleteProject,
  getclientProject,
  getAllProject,
};
