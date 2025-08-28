import React from "react";
import { Link } from "react-router-dom";
import styles from "./Hero.module.css";
import mananshImg from "../../assets/manansh.jpg";  


const Hero: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.wrap}>
          <div className={styles.content}>
            <h1 className={styles.title}>Hi, I’m <span>Manansh Singh Shekhawat</span></h1>
            <h2 className={styles.subtitle}>A Passionate Software Engineer</h2>
            <p className={styles.description}>
              I build modern, responsive, and scalable web & mobile applications.
              Let’s create something amazing together.
            </p>
            <div className={styles.buttons}>
              <Link to="/projects" className={styles.btnPrimary}>View Projects</Link>
              <Link to="/contact" className={styles.btnSecondary}>Contact Me</Link>
            </div>
          </div>

          <div className={styles.imageContainer}>
            <img src={mananshImg} alt="Manansh" className={styles.profileImage} />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
