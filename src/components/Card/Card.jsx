import styles from "./Card.module.css";
import { Link } from "react-router";
import { Comment } from "../Comment/Comment.jsx";

export function Card({ type, id, title, date, author, content, comments }) {
  return (
    <>
      {type === "half" ? (
        <button className={styles.halfCard} type="button">
          <Link to={`/post/${id}`}>
            <h2 className={styles.title}>{title}</h2>
          </Link>
          <p className={styles.date}>{date}</p>
        </button>
      ) : (
        <div className={styles.fullCard}>
          {/* Render title, author, date */}
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <h3 className={styles.author}>{author}</h3>
            <p className={styles.date}>{date}</p>
          </div>

          {/* Render content */}
          <div className={styles.body}>
            <p className={styles.content}>{content}</p>
          </div>

          {/* Render comments */}
          <div className={styles.footer}>
            {comments.map((comment) => (
              <Comment
                key={comment.id}
                author={comment.author}
                date={comment.date}
                content={comment.content}
              />
            ))};
          </div>
        </div>
      )}
    </>
  );
}
