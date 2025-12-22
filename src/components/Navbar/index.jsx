import styles from "./styles.module.scss";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.navbarContent}>
          <div className={styles.mobileToggle}>
            <button
              type="button"
              command="--toggle"
              commandhtmlfor="mobile-menu"
              className={styles.mobileButton}
            >
              <span className={styles.hitArea}></span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                data-slot="icon"
                aria-hidden="true"
                className={styles.icon}
              >
                <path
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                data-slot="icon"
                aria-hidden="true"
                className={styles.icon}
              >
                <path
                  d="M6 18 18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className={styles.navLeft}>
            <div className={styles.navLinks}>
              <NavLink to="/" className={styles.navLink}>
                Home
              </NavLink>
              <NavLink to="/events" className={styles.navLink}>
                Artists / Events
              </NavLink>
              <NavLink to="/about" className={styles.navLink}>
                About
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
