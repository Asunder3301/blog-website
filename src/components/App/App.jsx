import styles from "./App.module.css";
import BlogAPI from "../../modules/blog-api/blog-api";
import { Outlet } from "react-router";
import { useState, useEffect } from "react";

export const App = () => {
  const [posts, SetPosts] = useState(undefined);
  const [jwt, setJwt] = useState(undefined);

  useEffect(() => {
    const getPosts = async () => {
      const posts = await BlogAPI.getAllPosts();

      SetPosts(posts);
    };

    getPosts();
  }, []);

  if (!posts) {
    return <p>Loading...</p>;
  }

  if (posts.errors) {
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
      <div className={styles.header}>
        <h1>My Blog</h1>
      </div>

      <main className={styles.main}>
        <Outlet context={{ posts, jwt, setJwt }} />
      </main>
    </>
  );
};
