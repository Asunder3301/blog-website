import styles from "./App.module.css";
import BlogAPI from "../../modules/blog-api/blog-api";
import LocalStorage from "../../modules/storage/local-storage";
import { Outlet } from "react-router";
import { useState, useEffect } from "react";

export const App = () => {
  const [posts, setPosts] = useState(undefined);
  const [jwt, setJwt] = useState(undefined);

  useEffect(() => {
    const getPosts = async () => {
      const posts = await BlogAPI.getAllPosts();

      setPosts(posts);
    };

    const getJwt = () => {
      const jwt = LocalStorage.getFromLocal("jwt");

      if (jwt.errors) return;

      setJwt(jwt);
    };

    getPosts();
    getJwt();
  }, []);

  if (!posts) {
    return <p>Loading...</p>;
  }

  if (posts.errors) {
    return (
      <div className={styles.errors}>
        {posts.errors.map((err, index) => (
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
