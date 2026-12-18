import { X } from "lucide-react";
import styles from "./ApplyProjectModel.module.css";
import { useState } from "react";
import api from "../api/Api";

function ApplyProjectModel({ projectId, setIsModelOpen }) {
  const [project, setProject] = useState({
    bidAmount: "",
    completeDays: "",
    proposalText: "",
  });
  function handleChange(e) {
    const { name, value } = e.target;
    setProject({ ...project, [name]: value });
  }
  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const response = await api.post("/projects/apply", {
        projectId,
        ...project,
      });
      if (response.data?.success) {
        alert("Project Added Successfully...");
        project({
          bidAmount: "",
          completeDays: "",
          proposalText: "",
        });
        setIsModelOpen(false);
      }
    } catch (err) {
      alert("Some Error Occured!!!");
    }
  }
  function handleKeyPress(e) {
    if (e.key == "Enter") {
      e.preventDefault();
    }
  }
  function handleModelClose() {
    setIsModelOpen(false);
  }
  return (
    <div className={styles.overlay} onClick={handleModelClose}>
      <form
        action=""
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className={styles.formHeader}>
          <h1>Apply for project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>
        <div className={styles.modelBody}>
          <div className={styles.modelRow}>
            <label htmlFor="bidAmount"> bidAmount</label>
            <input
              type="number"
              id="bidAmount"
              name="bidAmount"
              placeholder="E.g. 50000"
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              value={project.bidAmount}
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="completeDays"> completeDays</label>
            <input
              type="number"
              id="completeDays"
              name="completeDays"
              placeholder="E.g. 5 "
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              value={project.completeDays}
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="proposalText"> proposalText</label>
            <textarea
              id="proposalText"
              name="proposalText"
              placeholder="Enter why you are most suitable for this project"
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              value={project.proposalText}
            ></textarea>
          </div>
        </div>
        <button className={styles.saveproject} type="submit">
          Apply
        </button>
      </form>
    </div>
  );
}
export default ApplyProjectModel;
