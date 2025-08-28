import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>MyPortfolio</Link>

        <button
          aria-label="Toggle menu"
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? styles.barActive : styles.bar}></span>
          <span className={open ? styles.barActive : styles.bar}></span>
          <span className={open ? styles.barActive : styles.bar}></span>
        </button>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          <NavLink
            to="/"
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            About
          </NavLink>
          <NavLink
            to="/projects"
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Projects
          </NavLink>
          <NavLink
            to="/skills"
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Skills
          </NavLink>
          <NavLink
            to="/contact"
            onClick={close}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
