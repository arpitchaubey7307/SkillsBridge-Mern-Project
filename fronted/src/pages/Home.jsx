import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.home}>
      <main>
        <section className={styles.hero}>
          {/* Left Content */}
          <div className={styles.heroContent}>
            <div className={styles.badge}>✦ Freelance Marketplace</div>

            <h1>
              Hire Freelancers.
              <br />
              Get <span>Work Done.</span>
            </h1>

            <p className={styles.description}>
              A simple and trusted platform to hire skilled freelancers or find
              projects that match your skills.
            </p>

            <div className={styles.heroButtons}>
              <a href="/register" className={styles.primaryBtn}>
                Get Started
                <span>→</span>
              </a>

              <a href="/how-it-works" className={styles.secondaryBtn}>
                How it Works
              </a>
            </div>

            {/* Statistics */}
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <h3>10K+</h3>
                <p>Freelancers</p>
              </div>

              <div className={styles.statItem}>
                <h3>5K+</h3>
                <p>Projects</p>
              </div>

              <div className={styles.statItem}>
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className={styles.heroVisual}>
            <div className={styles.backgroundShape}></div>

            {/* Main Freelancer Image */}
            <div className={styles.mainImage}>
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
                alt="Freelancer"
              />
            </div>

            {/* Second Freelancer */}
            <div className={styles.secondImage}>
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
                alt="Freelancer"
              />
            </div>

            {/* Developer Badge */}
            <div className={styles.developerCard}>
              <span className={styles.checkIcon}>✓</span>

              <div>
                <h4>Web Developer</h4>
                <p>Verified Freelancer</p>
              </div>
            </div>

            {/* Completed Project Badge */}
            <div className={styles.completedCard}>
              <span className={styles.successIcon}>✓</span>

              <div>
                <h4>Project Completed</h4>
                <p>E-commerce Website</p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className={styles.sparkle}>✦</div>
            <div className={styles.smallCircle}></div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
