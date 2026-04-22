import styles from "./About.module.css";

function About() {
  return (
    <section className={styles.container} id="about">
      <div className={styles.content}>

        <h2>About Me</h2>

        <p>
         I’m an aspiring software developer with a strong interest in both frontend and backend development. 
         I enjoy building responsive, user-focused interfaces as well as working with APIs and server-side logic 
         to create complete, functional applications.
        </p>

        <p>
         Through my projects, I’ve gained experience developing full-stack applications, integrating APIs, 
         and solving real-world problems using modern web technologies.
        </p>

        <p>
         I’m currently seeking opportunities where I can contribute, learn, and grow as a developer 
         in any area of the field.
        </p>

      </div>
    </section>
  );
}

export default About;