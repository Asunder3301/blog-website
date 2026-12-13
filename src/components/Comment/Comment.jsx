import styles from "./Comment.module.css";

export function Comment({ id, author, date, content }) {
  return (
    <>
      <div className={styles.container}>
        {/* Render author and date */}
        <div className={styles.header}>
          <p className={styles.author}>
            <strong>{author}</strong>
          </p>
          <p className={styles.date}>{date}</p>
        </div>

        {/* Render content */}
        <div className={styles.body}>
          <p className={styles.content}>{content}</p>
        </div>

        {/* Button for editing the comment */}
        <div className={styles.buttons}>
          <button type={button}>Edit</button>
        </div>
      </div>
    </>
  );
}
