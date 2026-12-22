import styles from "./Comment.module.css";
import BlogAPI from "../../modules/blog-api/blog-api.js";
import { Modal } from "../Modal/Modal.jsx";
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";

export function Comment({ id, author, date, content }) {
  const [user, setUser] = useState(undefined);
  const { jwt } = useOutletContext();

  useEffect(() => {
    const getUser = async () => {
      // Catch non-users
      if (!jwt || jwt === null) return;

      const user = await BlogAPI.getUser(jwt);

      setUser(user);
    };

    getUser();
  }, []);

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
