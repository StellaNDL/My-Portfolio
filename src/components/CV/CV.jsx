import styles from "./CV.module.css";
import CVFile from "../../assets/BongekaNdlakuse_CV.pdf"

function CV() {
  return (
    <section className={styles.container} id="cv">
      <h2>My CV</h2>

      <p className={styles.text}>
        You can view or download my CV below.
      </p>

      <div className={styles.buttons}>
        {/* VIEW */}
        <a href={CVFile} target="_blank" rel="noreferrer">
          View CV
        </a>

        {/* DOWNLOAD */}
        <a href={CVFile} download="Bongeka_Ndlakuse_CV.pdf">
          Download CV
        </a>
      </div>
    </section>
  );
}

export default CV;