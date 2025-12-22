import styles from "./styles.module.scss";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <div className={styles.navbarContent}>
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
