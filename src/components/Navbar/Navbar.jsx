import styles from "./Navbar.module.css";
import CV from "../../assets/BongekaNdlakuse_CV.pdf"

function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Bongeka Ndlakuse</div>

      <div className={styles.links}>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#cv">CV</a>
      </div>
    </nav>
  );
}

export default Navbar;