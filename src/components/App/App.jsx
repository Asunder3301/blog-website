import styles from "./App.module.css";
import BlogAPI from "../../modules/blog-api/blog-api.js";
import LocalStorage from "../../modules/storage/local-storage.js";
import isExpired from "../../modules/helpers/is-experied.js";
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

    const getJwt = async () => {
      const jwt = LocalStorage.getFromLocal("jwt");

      // Catch non-existent keys
      if (!jwt) return;

      if (jwt.errors) return;

      const isExp = isExpired(jwt);

      if (isExp) return; //TODO: Remove jwt stored in local storage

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
        {posts.errors.map((err) => (
          <p className={styles.error} key={`${err}`}>
            {err}
          </p>
        ))}
      </div>
    );
  }

  if (posts.message) {
    return (
      <div className={styles.main}>
        <p>{posts.message}</p>
      </div>
    );
  }

  return (
    <>
      <main className={styles.main}>
        <Outlet context={{ posts, jwt }} />
      </main>
    </>
  );
};
