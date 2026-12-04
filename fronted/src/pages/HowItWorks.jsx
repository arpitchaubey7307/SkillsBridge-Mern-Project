import React from "react";
import { Link } from "react-router-dom";

import {
  UserRound,
  BriefcaseBusiness,
  Search,
  FileText,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  Handshake,
  Rocket,
  MessageCircle,
  Wallet,
} from "lucide-react";

import styles from "./HowItWorks.module.css";

const clientSteps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create Your Account",
    description:
      "Sign up on SkillsBridge and set up your account to get started.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Post Your Project",
    description:
      "Describe your project, add required skills, set your budget and deadline.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Connect & Hire",
    description:
      "Explore freelancer proposals, review profiles and connect with the right talent.",
  },
];

const freelancerSteps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create Your Account",
    description:
      "Register on SkillsBridge and complete your freelancer profile.",
  },
  {
    number: "02",
    icon: Search,
    title: "Find Projects",
    description:
      "Explore available projects and discover opportunities matching your skills.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Submit a Proposal",
    description:
      "Apply to suitable projects and introduce your skills to potential clients.",
  },
];

const HowItWorks = () => {
  return (
    <div className={styles.page}>

      <main className={styles.container}>

        {/* Page Heading */}
        <section className={styles.hero}>
          <span className={styles.badge}>
            HOW IT WORKS
          </span>

          <h1>How SkillsBridge Works</h1>

          <p>
            A simple and straightforward way to connect
            clients with talented freelancers.
          </p>
        </section>

        {/* Choose Journey */}
        <section className={styles.journeySection}>

          <div className={styles.sectionHeading}>
            <h2>Choose Your Journey</h2>
            <p>
              Whether you need work done or want to find work,
              SkillsBridge makes it simple.
            </p>
          </div>

          <div className={styles.journeyGrid}>

            {/* Client */}
            <div className={styles.journeyCard}>

              <div className={styles.journeyIcon}>
                <BriefcaseBusiness size={23} />
              </div>

              <span className={styles.journeyLabel}>
                FOR CLIENTS
              </span>

              <h3>Hire the Right Talent</h3>

              <p>
                Post your project, discover skilled professionals
                and find the right person for your work.
              </p>

              <Link
                to="/register"
                className={styles.journeyLink}
              >
                Get Started
                <ArrowRight size={16} />
              </Link>

            </div>

            {/* Freelancer */}
            <div className={styles.journeyCard}>

              <div className={styles.journeyIcon}>
                <UserRound size={23} />
              </div>

              <span className={styles.journeyLabel}>
                FOR FREELANCERS
              </span>

              <h3>Find Work That Matters</h3>

              <p>
                Explore interesting projects, showcase your skills
                and connect with potential clients.
              </p>

              <Link
                to="/find-work"
                className={styles.journeyLink}
              >
                Find Projects
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

        </section>

        {/* Client Process */}
        <section className={styles.processSection}>

          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              FOR CLIENTS
            </span>

            <h2>Get Your Work Done in 3 Steps</h2>

            <p>
              From posting a project to connecting with the right
              freelancer.
            </p>
          </div>

          <div className={styles.stepsGrid}>

            {clientSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className={styles.stepCard} key={step.number}>

                  <div className={styles.stepTop}>
                    <span>{step.number}</span>
                    <Icon size={21} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  {index !== 2 && (
                    <div className={styles.stepArrow}>
                      <ArrowRight size={17} />
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </section>

        {/* Freelancer Process */}
        <section className={styles.processSection}>

          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>
              FOR FREELANCERS
            </span>

            <h2>Turn Your Skills Into Opportunities</h2>

            <p>
              Find suitable projects and start connecting
              with clients.
            </p>
          </div>

          <div className={styles.stepsGrid}>

            {freelancerSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className={styles.stepCard} key={step.number}>

                  <div className={styles.stepTop}>
                    <span>{step.number}</span>
                    <Icon size={21} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  {index !== 2 && (
                    <div className={styles.stepArrow}>
                      <ArrowRight size={17} />
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </section>

        {/* Features */}
        <section className={styles.featuresSection}>

          <div className={styles.sectionHeading}>
            <h2>Why SkillsBridge?</h2>
            <p>
              Everything you need to make collaboration easier.
            </p>
          </div>

          <div className={styles.featuresGrid}>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <Search size={20} />
              </div>

              <div>
                <h3>Easy Project Discovery</h3>
                <p>
                  Find projects and opportunities based on
                  your interests and skills.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <MessageCircle size={20} />
              </div>

              <div>
                <h3>Direct Communication</h3>
                <p>
                  Connect with clients and freelancers
                  to discuss project requirements.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <Wallet size={20} />
              </div>

              <div>
                <h3>Clear Project Budgets</h3>
                <p>
                  Understand project budgets and deadlines
                  before getting started.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <CheckCircle2 size={20} />
              </div>

              <div>
                <h3>Simple Workflow</h3>
                <p>
                  Manage project interactions through
                  a straightforward process.
                </p>
              </div>
            </div>

          </div>

        </section>

        {/* CTA */}
        <section className={styles.ctaSection}>

          <div>
            <h2>Ready to Get Started?</h2>

            <p>
              Join SkillsBridge and take the next step
              in your professional journey.
            </p>
          </div>

          <Link to="/register" className={styles.ctaButton}>
            Create Your Account
            <ArrowRight size={17} />
          </Link>

        </section>

      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          <span className={styles.footerLogo}>SkillsBridge</span>
          <p>Connecting skills with opportunities.</p>
        </div>

        <span>© 2026 SkillsBridge. All rights reserved.</span>
      </footer>

    </div>
  );
};

export default HowItWorks;