import React from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Wallet,
  Clock3,
  Bookmark,
  BriefcaseBusiness,
  UserRound,
} from "lucide-react";

import styles from "./ProjectDetails.module.css";
import { useState } from "react";
import { useEffect } from "react";
import api from "./../api/Api";
import ApplyProjectModel from "../components/ApplyProjectModel";
import { useUser } from "../context/UserContext";

// Derive category from required skills
const getCategory = (skills = []) => {
  const normalized = skills.map((skill) => skill.toLowerCase());

  if (
    normalized.some((skill) =>
      ["react", "node.js", "express.js", "mongodb", "mern"].includes(skill),
    )
  ) {
    return "Web Development";
  }

  if (
    normalized.some((skill) =>
      ["react native", "flutter", "android", "ios"].includes(skill),
    )
  ) {
    return "Mobile Development";
  }

  if (
    normalized.some((skill) =>
      ["figma", "ui design", "ux design"].includes(skill),
    )
  ) {
    return "UI/UX Design";
  }

  if (
    normalized.some((skill) =>
      ["python", "machine learning", "ai", "deep learning"].includes(skill),
    )
  ) {
    return "AI & Machine Learning";
  }

  if (
    normalized.some((skill) =>
      ["seo", "marketing", "social media"].includes(skill),
    )
  ) {
    return "Digital Marketing";
  }

  if (
    normalized.some((skill) =>
      ["writing", "content writing", "blog"].includes(skill),
    )
  ) {
    return "Content Writing";
  }

  if (
    normalized.some((skill) =>
      ["photoshop", "illustrator", "graphic design"].includes(skill),
    )
  ) {
    return "Graphic Design";
  }

  return "Other";
};

const formatBudget = (budget) => {
  if (budget == null) return "Not specified";

  return `₹${Number(budget).toLocaleString("en-IN")}`;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getPostedTime = (date) => {
  const days = Math.floor(
    (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24),
  );

  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";

  return `Posted ${days} days ago`;
};

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [project, setproject] = useState({ requiredSkills: [], client: {} });
  const category = project.category;
  const [isModelOpen, setModelOpen] = useState(false);
  const { user } = useUser();

  async function getProjectData() {
    try {
      const response = await api.get(`/projects/${projectId}`);
      console.log(response);
      if (response.data?.success) {
        setproject(response.data?.data);
      }
    } catch (err) {
      console.log(err);
      alert("error fetching the data");
    }
  }
  function handleApplyProject() {
    const role = user?.role;
    if (role != "freelancer") {
      alert("become freelancer in order to apply");
      return;
    }
    setModelOpen(true);
  }
  useEffect(() => {
    getProjectData();
  }, []);

  return (
    <div className={styles.page}>
      {isModelOpen && (
        <ApplyProjectModel
          setIsModelOpen={setModelOpen}
          projectId={projectId}
        />
      )}
      <main className={styles.container}>
        {/* Back Navigation */}
        <Link to="/find-work" className={styles.backLink}>
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <section className={styles.projectHeader}>
          <div className={styles.headingContent}>
            <div className={styles.categoryBadge}>{category}</div>

            <h1>{project.title}</h1>

            <div className={styles.postMeta}>
              <span>
                <Clock3 size={14} />
                {getPostedTime(project.createdAt)}
              </span>

              <span className={styles.dot}>•</span>

              <span>Project ID: #{project._id}</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.bookmarkButton}
            aria-label="Save project"
          >
            <Bookmark size={19} />
          </button>
        </section>

        {/* Main Layout */}
        <div className={styles.detailsLayout}>
          {/* Left Content */}
          <div className={styles.mainColumn}>
            {/* Description */}
            <section className={styles.contentCard}>
              <h2>Project Description</h2>

              <div className={styles.description}>{project.description}</div>
            </section>

            {/* Required Skills */}
            <section className={styles.contentCard}>
              <h2>Required Skills</h2>

              <p className={styles.sectionSubtitle}>
                Skills required to complete this project.
              </p>

              <div className={styles.skillsList}>
                {project.requiredSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            {/* Project Information */}
            <section className={styles.contentCard}>
              <h2>Project Information</h2>

              <div className={styles.informationGrid}>
                <div className={styles.infoItem}>
                  <span>Project Status</span>
                  <strong className={styles.status}>
                    <span></span>
                    {project.status}
                  </strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Project Created</span>
                  <strong>{formatDate(project.createdAt)}</strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Deadline</span>
                  <strong>{formatDate(project.deadline)}</strong>
                </div>

                <div className={styles.infoItem}>
                  <span>Category</span>
                  <strong>{category}</strong>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className={styles.sideColumn}>
            {/* Budget Card */}
            <section className={styles.budgetCard}>
              <span className={styles.budgetLabel}>Project Budget</span>

              <h2>{formatBudget(project.budget)}</h2>

              <div className={styles.budgetType}>
                <Wallet size={15} />
                Fixed Project Budget
              </div>

              <div className={styles.deadlineBox}>
                <CalendarDays size={17} />

                <div>
                  <span>Project Deadline</span>
                  <strong>{formatDate(project.deadline)}</strong>
                </div>
              </div>

              <button
                type="button"
                className={styles.applyButton}
                onClick={handleApplyProject}
              >
                Apply for Project
                <ArrowLeft className={styles.applyArrow} size={17} />
              </button>

              <p className={styles.applyNote}>
                Sign in to submit your proposal.
              </p>
            </section>

            {/* Client Card */}
            <section className={styles.clientCard}>
              <h3>About the Client</h3>

              <div className={styles.clientInfo}>
                <div className={styles.clientAvatar}>
                  <UserRound size={23} />
                </div>

                <div>
                  <strong>{project.client?.name}</strong>
                  <span>Project Client</span>
                </div>
              </div>

              <div className={styles.clientFooter}>
                <BriefcaseBusiness size={15} />
                Project Posted by Client
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetails;
