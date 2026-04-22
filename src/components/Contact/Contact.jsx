import styles from "./Contact.module.css";

function Contact() {
  return (
    <section className={styles.container} id="contact">
      <h2>Contact</h2>

      <p className={styles.subtitle}>
        I’m currently open to internship opportunities and collaborations.
        Feel free to reach out.
      </p>

      <div className={styles.links}>

        <a href="mailto:bongekandlakuse@gmail.com" className={styles.card}>
          📧 Email Me
        </a>

        <a
          href="https://www.linkedin.com/in/bongeka-ndlakuse-0001112b3/"
          target="_blank"
          rel="noreferrer"
          className={styles.card}
        >
          💼 LinkedIn
        </a>

        <a
          href="https://github.com/StellaNDL"
          target="_blank"
          rel="noreferrer"
          className={styles.card}
        >
          💻 GitHub
        </a>

      </div>
    </section>
  );
}

export default Contact;