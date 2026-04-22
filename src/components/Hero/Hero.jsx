import styles from "./Hero.module.css";
import heroImg from "../../assets/My-Img.jpg"

function Hero() {
  return (
    <section className={styles.container}>
      <div className={styles.text}>
        <h1>
          Software Developer in Progress 🚀
        </h1>

        <p>
          I design and build responsive, user-focused web applications.
        </p>

        <div className={styles.buttons}>
        <a href="#projects">
            <button>View Work</button>
        </a>
        <a href="#contact">
            <button>Contact Me</button>
        </a>
        </div>
      </div>

       <div className={styles.image}>
        <img src={heroImg} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;
