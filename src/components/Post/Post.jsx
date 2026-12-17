import styles from "./Post.module.css";
import BlogAPI from "../../modules/blog-api/blog-api";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Card } from "../Card/Card.jsx";

export function Post({}) {
    const {result, setResult} = useState(undefined);
    const { postId } = useParams();

    useEffect(() => {
        const getResult = async (postId) => {
            const result = await BlogAPI.getPost(postId);

            setResult(result);
        }

        getResult(postId);
    }, []);

    return (

    )
}