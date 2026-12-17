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
}
