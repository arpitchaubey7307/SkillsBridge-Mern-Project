import styles from "./Home.module.css";

const categories = [
  { icon: "⌘", name: "Web Development", jobs: "120+ Projects" },
  { icon: "✳", name: "UI/UX Design", jobs: "85+ Projects" },
  { icon: "▧", name: "Graphic Design", jobs: "64+ Projects" },
  { icon: "↗", name: "Digital Marketing", jobs: "48+ Projects" },
  { icon: "✎", name: "Content Writing", jobs: "36+ Projects" },
  { icon: "⌘", name: "Mobile Development", jobs: "52+ Projects" },
];

const projects = [
  {
    title: "Build a Modern E-commerce Website",
    description:
      "Looking for a developer to build a responsive e-commerce platform with payment integration.",
    budget: "$500 - $800",
    type: "Fixed Price",
    skills: ["React", "Node.js", "MongoDB"],
    proposals: "8 proposals",
    initial: "JD",
    color: "purple",
  },
  {
    title: "Design a SaaS Dashboard UI",
    description:
      "Need a professional UI designer to create a clean and modern dashboard experience.",
    budget: "$200 - $350",
    type: "Fixed Price",
    skills: ["Figma", "UI Design", "Prototyping"],
    proposals: "12 proposals",
    initial: "MK",
    color: "orange",
  },
  {
    title: "Develop a Business Landing Page",
    description:
      "Create a responsive landing page for a growing business with a focus on conversion.",
    budget: "$150 - $250",
    type: "Fixed Price",
    skills: ["HTML", "CSS", "JavaScript"],
    proposals: "5 proposals",
    initial: "AR",
    color: "green",
  },
];

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>
              <span></span>A better way to work together
            </div>

            <h1>
              Great work starts
              <br />
              with <span>great people.</span>
            </h1>

            <p className={styles.heroDescription}>
              Connect with talented freelancers, discover meaningful projects,
              and turn your skills into opportunities.
            </p>

            <div className={styles.searchBox}>
              <span>⌕</span>
              <input
                type="text"
                placeholder="What service are you looking for?"
              />
              <button>Explore</button>
            </div>

            <div className={styles.heroActions}>
              <a href="/register" className={styles.primaryBtn}>
                Find Opportunities <span>→</span>
              </a>

              <a href="/projects" className={styles.textBtn}>
                Explore Projects
              </a>
            </div>

            <div className={styles.heroNote}>
              <span>✓</span>
              Free to join. No subscription required.
            </div>
          </div>

          {/* Hero Visual */}
          <div className={styles.heroVisual}>
            <div className={styles.visualBackground}></div>

            <div className={styles.visualImage}>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                alt="Professionals collaborating"
              />
            </div>

            <div className={styles.projectFloat}>
              <div className={styles.floatTop}>
                <span className={styles.liveDot}></span>
                New opportunity
              </div>

              <h4>Website Development</h4>
              <p>Looking for a React Developer</p>

              <div className={styles.floatBottom}>
                <strong>$450</strong>
                <span>Fixed budget</span>
              </div>
            </div>

            <div className={styles.profileFloat}>
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
                alt="Freelancer profile"
              />

              <div>
                <h4>Sarah Williams</h4>
                <p>UI/UX Designer</p>
                <div className={styles.rating}>★ 4.9</div>
              </div>

              <span className={styles.verified}>✓</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className={styles.trustSection}>
        <p>A PLATFORM BUILT FOR PROFESSIONAL COLLABORATION</p>

        <div className={styles.trustItems}>
          <span>DEVELOPERS</span>
          <span>DESIGNERS</span>
          <span>STARTUPS</span>
          <span>CREATORS</span>
          <span>BUSINESSES</span>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionLabel}>EXPLORE SERVICES</span>
            <h2>Find the right talent for every task.</h2>
            <p>
              Explore different skills and connect with professionals who can
              bring your ideas to life.
            </p>
          </div>

          <a href="/categories" className={styles.viewAll}>
            View all categories →
          </a>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map((category, index) => (
            <a
              href={`/categories/${category.name
                .toLowerCase()
                .replaceAll(" ", "-")}`}
              className={styles.categoryCard}
              key={index}
            >
              <div className={styles.categoryIcon}>{category.icon}</div>

              <h3>{category.name}</h3>
              <p>{category.jobs}</p>

              <span className={styles.categoryArrow}>↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className={styles.projectsSection}>
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionLabel}>LATEST OPPORTUNITIES</span>
              <h2>Projects worth working on.</h2>
              <p>
                Discover opportunities posted by clients looking for skilled
                professionals.
              </p>
            </div>

            <a href="/projects" className={styles.viewAll}>
              Browse projects →
            </a>
          </div>

          <div className={styles.projectGrid}>
            {projects.map((project, index) => (
              <article className={styles.projectCard} key={index}>
                <div className={styles.projectHeader}>
                  <span className={styles.projectType}>{project.type}</span>

                  <span className={styles.bookmark}>♡</span>
                </div>

                <h3>{project.title}</h3>

                <p className={styles.projectDescription}>
                  {project.description}
                </p>

                <div className={styles.skills}>
                  {project.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className={styles.projectFooter}>
                  <div>
                    <strong>{project.budget}</strong>
                    <p>{project.proposals}</p>
                  </div>

                  <a href="/projects" className={styles.applyBtn}>
                    View Details →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.section}>
        <div className={styles.centerHeader}>
          <span className={styles.sectionLabel}>SIMPLE PROCESS</span>
          <h2>Getting started is easy.</h2>
          <p>
            Whether you're hiring or looking for work, getting started takes
            just a few steps.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>01</div>
            <h3>Create your profile</h3>
            <p>
              Sign up and showcase your skills, experience and professional
              portfolio.
            </p>
          </div>

          <div className={styles.step}>
            <div className={styles.stepNumber}>02</div>
            <h3>Find the right match</h3>
            <p>
              Explore projects, review proposals and connect with the right
              people.
            </p>
          </div>

          <div className={styles.step}>
            <div className={styles.stepNumber}>03</div>
            <h3>Get work done</h3>
            <p>
              Collaborate, complete projects and build lasting professional
              relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whySection}>
        <div className={styles.whyContainer}>
          <div className={styles.whyContent}>
            <span className={styles.sectionLabel}>BUILT FOR BETTER WORK</span>

            <h2>
              More than a marketplace.
              <br />A place to grow.
            </h2>

            <p>
              We bring clients and freelancers together with the tools they need
              to work better, communicate clearly and achieve more.
            </p>

            <div className={styles.benefitList}>
              <div>
                <span>✓</span>
                <div>
                  <h4>Work with confidence</h4>
                  <p>Detailed profiles and transparent project information.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <h4>Direct communication</h4>
                  <p>Discuss requirements and collaborate with clients.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <h4>Build your reputation</h4>
                  <p>Grow your portfolio through meaningful projects.</p>
                </div>
              </div>
            </div>

            <a href="/register" className={styles.primaryBtn}>
              Join the Community →
            </a>
          </div>

          <div className={styles.whyImage}>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
              alt="Team working together"
            />

            <div className={styles.imageCaption}>
              <strong>Better connections.</strong>
              <span>Better opportunities.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.ctaSection}>
        <div>
          <span>YOUR NEXT OPPORTUNITY STARTS HERE</span>
          <h2>Ready to make great things happen?</h2>
          <p>Join a growing community of freelancers and clients.</p>
        </div>

        <div className={styles.ctaActions}>
          <a href="/register" className={styles.ctaPrimary}>
            Get Started →
          </a>

          <a href="/projects" className={styles.ctaSecondary}>
            Explore Projects
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
