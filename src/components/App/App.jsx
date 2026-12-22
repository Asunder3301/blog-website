import styles from "./App.module.css";
import BlogAPI from "../../modules/blog-api/blog-api.js";
import LocalStorage from "../../modules/storage/local-storage.js";
import { Outlet } from "react-router";
import { useState, useEffect } from "react";

function getExpDate(jwt) {
  // Split token and return middle
  const baseUrl = jwt.split(".")[1];
  // Replace base64url characters
  const base64 = baseUrl.replace(/-/g, "+").replace(/_/g, "/");
  // Decode middle part
  const payload = JSON.parse(atob(base64));

  // Return expiration date in milliseconds
  return payload.exp ? new Date(payload.exp * 1000) : null;
}

function isExpired(expDate) {
  // Check if current date is greater than expiration date
  return Date.now() >= expDate ? true : false;
}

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
      if (!jwt || jwt === null) return;

      if (jwt.errors) return;

      const expDate = getExpDate(jwt);
      const isExp = isExpired(expDate);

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
