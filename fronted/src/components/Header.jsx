import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      {/* Logo */}
      <a href="/" className={styles.logo}>
        <span className={styles.logoIcon}>S</span>
        <span className={styles.logoText}>SkillsBridge</span>
      </a>

      {/* Navigation */}
      <nav className={styles.nav}>
        <a href="/">Home</a>
        <a href="/find-work">Find Work</a>
        <a href="/find-talent">Find Talent</a>
        <a href="/how-it-works">How it Works</a>
      </nav>

      {/* Auth Buttons */}
      <div className={styles.actions}>
        <a href="/login" className={styles.loginBtn}>
          Log In
        </a>

        <a href="/register" className={styles.signupBtn}>
          Sign Up
        </a>
      </div>
    </header>
  );
};

export default Header;
