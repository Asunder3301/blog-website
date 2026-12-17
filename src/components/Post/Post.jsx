import styles from "./Post.module.css";
import BlogAPI from "../../modules/blog-api/blog-api";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { Card } from "../Card/Card.jsx";

export function Post() {
  const [result, setResult] = useState(undefined);
  const { postId } = useParams();

  useEffect(() => {
    const getResult = async (id) => {
      const data = await BlogAPI.getPost(id);
      setResult(data);
    };

    if (postId) {
      getResult(postId);
    }
  }, [postId]);

  if (!result) {
    return <p>Loading...</p>;
  }

  if (result.errors) {
    return (
      <div className={styles.errors}>
        {result.errors.map((err, index) => (
          <p className={styles.error} key={`${err}-${index}`}>
            {err}
          </p>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className={styles.nav}>
        <Link to="/">Home</Link>
      </div>
      <div className={styles.content}>
        <Card
          type="full"
          id={result.id}
          title={result.title}
          date={result.date}
          author={result.author}
          content={result.content}
          comments={result.comments}
        />
      </div>
    </>
  );
}
