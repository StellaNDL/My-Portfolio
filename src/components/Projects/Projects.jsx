import styles from "./Projects.module.css";

function Projects() {
  return (
    <section className={styles.container} id="projects">
      <h2>Projects</h2>

      <p className={styles.subtitle}>
        Here are some projects I’ve built while developing my frontend and full-stack skills.
      </p>

      <div className={styles.grid}>

        {/* WEATHER APP */}
        <div className={styles.card}>
          <h3>Weather Forecast App</h3>

          <p>
            A responsive weather application that fetches real-time weather data 
            from an external API. Users can search for any city and view current 
            weather conditions dynamically.
          </p>

          <div className={styles.stack}>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>API</span>
          </div>

          <div className={styles.links}>
            <a
              href="https://weather-forecast-application18.netlify.app/"
              target="_blank"
              rel="noreferrer"
            >
              🔗 Live
            </a>

            <a
              href="https://github.com/StellaNDL/weather-forecast"
              target="_blank"
              rel="noreferrer"
            >
              💻 Code
            </a>
          </div>
        </div>

        {/* BOOKING SYSTEM */}
        <div className={styles.card}>
          <h3>Booking System (Full Stack)</h3>

          <p>
            A full-stack booking application with a deployed frontend and backend. 
            It allows users to schedule and manage bookings, with data handled through a live API.
            (Backend may take a few seconds to wake up.)
          </p>

          <div className={styles.stack}>
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>API</span>
          </div>

          <div className={styles.links}>
            <a
              href="https://stellar-frontend-8cn5.onrender.com/"
              target="_blank"
              rel="noreferrer"
            >
              🔗 Frontend
            </a>

            <a
              href="https://stellar-admin2.onrender.com/"
              target="_blank"
              rel="noreferrer"
            >
              ⚙️ Backend
            </a>

            <a
              href="https://github.com/StellaNDL/Stellar"
              target="_blank"
              rel="noreferrer"
            >
              💻 Code
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;