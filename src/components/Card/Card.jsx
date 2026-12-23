import styles from "./Card.module.css";
import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router";
import { Comment } from "../Comment/Comment.jsx";
import { Modal } from "../Modal/Modal.jsx";

function parseJwt(jwt) {
  // Split token and return middle
  const baseUrl = jwt.split(".")[1];
  // Replace base64url characters
  const base64 = baseUrl.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charAt(0).toString(16)).slice(-2))
      .json("")
  );

  return JSON.parse(jsonPayload);
}

export function Card({ type, id, title, date, author, content, comments }) {
  const [user, setUser] = useState(undefined);
  const { jwt } = useOutletContext();

  useEffect(() => {
    const getUser = async (jwt) => {
      const claims = parseJwt(jwt);
      const { sub, username, author } = claims;

      setUser({ sub, username, author });
    };

    if (jwt || jwt !== undefined) getUser(jwt);
  });

  return (
    <>
      {type === "half" ? (
        <div className={styles.halfCard}>
          <Link to={`/post/${id}`}>
            <h2 className={styles.title}>{title}</h2>
          </Link>
          <p className={styles.date}>{date}</p>
        </div>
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
                user={user}
                author={comment.author}
                date={comment.date}
                content={comment.content}
              />
            ))}
            {user || user !== undefined ? (
              <Modal
                label="Add Comment"
                type="post_comment"
                action={{ type: "post_comment" }}
              />
            ) : null}
            ;
          </div>
        </div>
      )}
    </>
  );
}
