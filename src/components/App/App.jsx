import styles from "./App.module.css";
import BlogAPI from "../../modules/blog-api/blog-api";
import { Outlet } from "react-router";
import { useState, useEffect } from "react";

export const App = () => {
  const [posts, SetPosts] = useState(undefined);

  useEffect(() => {
    const getPosts = async () => {
      const posts = await BlogAPI.getAllPosts();

      SetPosts(posts);
    };

    getPosts();
  }, []);

  if (!posts) {
    return <p>Loading...</p>
  }
};
