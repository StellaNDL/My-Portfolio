import styles from "./BackToTop.module.css";

function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button className={styles.button} onClick={scrollToTop}>
      ↑ Top
    </button>
  );
}

export default BackToTop;