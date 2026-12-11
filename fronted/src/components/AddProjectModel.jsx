import { useState } from "react";
import styles from "./AddProjectModel.module.css";
import { X } from "lucide-react";
import api from "../api/Api";
const categories = [
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];
function AddProjectModel({ setIsModelOpen }) {
  const [project, setproject] = useState({
    title: "",
    description: "",
    budget: "",
    category: "",
    requiredSkills: [],
    deadline: "",
  });
  function handleChange(e) {
    const { name, value } = e.target;
    setproject({ ...project, [name]: value });
  }
  function handleAddSkill(skill) {
    setproject({
      ...project,
      requiredSkills: [...project.requiredSkills, skill],
    });
  }
  function removeSkill(index) {
    setproject({
      ...project,
      requiredSkills: project.requiredSkills.filter((_, curr) => curr != index),
    });
  }
  function handleModelClose() {
    setIsModelOpen(false);
  }
  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const response = await api.post("/projects", project);
      if (response.data?.success) {
        alert("project Added Successfully");
      }
    } catch (err) {
      console.log(err);
      alert("some error occured");
    }
  }

  return (
    <div className={styles.overlay} onClick={handleModelClose}>
      <form
        action=""
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className={styles.formHeader}>
          <h1>Add Project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>
        <div className={styles.modelBody}>
          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              placeholder="E.g An E-Commerce website"
              id="title"
              name="title"
              value={project.data}
              onChange={handleChange}
            />
          </div>

          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={project.description}
              onChange={handleChange}
              placeholder="enter tour detail your project"
            ></textarea>
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="budget">Budget</label>
            <input
              type="number"
              placeholder="E.g ₹10000"
              id="budget"
              name="budget"
              value={project.budget}
              onChange={handleChange}
            />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={project.category}
              onChange={handleChange}
            >
              <option value="" hidden>
                select Category
              </option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="requiredSkills">Required Skills</label>
            <input
              type="text"
              id="requiredSkills"
              name="requiredSkills"
              value={project.requiredSkills}
              onChange={handleChange}
            />
          </div>
          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="deadline">Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={project.deadline}
              onChange={handleChange}
            />
          </div>
        </div>
        <button className={styles.saveProject} type="submit">
          {" "}
          Save Project
        </button>
      </form>
    </div>
  );
}
export default AddProjectModel;
