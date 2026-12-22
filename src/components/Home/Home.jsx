import styles from "./Home.module.css";
import { useOutletContext } from "react-router";
import { Modal } from "../Modal/Modal.jsx";
import { Card } from "../Card/Card.jsx";

export function Home() {
  const { posts, jwt } = useOutletContext();

  return (
    <>
      {!jwt || jwt === "" ? (
        <div className={styles.user}>
          <Modal label="Sign Up" type="signup" action={{ type: "signup" }} />
          <Modal label="Log In" type="login" action={{ type: "login" }} />
        </div>
      ) : null}

      <div className={styles.list}>
        {posts?.length > 0 ? (
          posts.map((post) => (
            <Card
              key={post.id}
              type="half"
              id={post.id}
              title={post.title}
              date={post.date}
            />
          ))
        ) : (
          <p>No post found.</p>
        )}
      </div>
    </>
  );
}
