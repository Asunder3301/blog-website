import styles from "./Comment.module.css";
import { Modal } from "../Modal/Modal.jsx";

export function Comment({ id, user, author, date, content }) {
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

        {user.author === true ? (
          <Modal
            commentId={id}
            label="Edit Comment"
            type="update_comment"
            action={{ type: "update_comment" }}
          />
        ) : null}
      </div>
    </>
  );
}
