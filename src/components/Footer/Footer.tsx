import React from "react";
import styles from "./Footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <div className={styles.links}>
            <a
              href="https://github.com/yourhandle"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yourhandle"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:you@example.com">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
