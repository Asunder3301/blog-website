export default class BlogAPI {
  static async getAllPosts() {
    try {
      const response = await fetch(
        "https://blog-api-nbd8.onrender.com/api/post",
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error message
        const { errors } = await response.json();
        return { errors };
      }

      const data = await response.json();

      if (data.message) return { message: data.message };

      // Filter response
      return data.posts.map(({ id, title, date }) => ({
        id,
        title,
        date,
      }));
    } catch (err) {
      throw new Error("Failed to fetch posts", { cause: err });
    }
  }

  static async getPost(postId) {
    try {
      const response = await fetch(
        `https://blog-api-nbd8.onrender.com/api/post/${postId}`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error msg
        const { errors } = await response.json();
        return { errors };
      }

      const data = await response.json();

      // Filter single post object
      const { id, author, date, title, content, comments } = data.post;
      return { id, author, date, title, content, comments };
    } catch (err) {
      throw new Error("Failed to fetch posts", { cause: err });
    }
  }

  static async getUser(jwt) {
    try {
      const response = await fetch(
        "https://blog-api-nbd8.onrender.com/api/user",
        {
          method: "GET",
          credentials: "include",
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error msg
        const { errors } = await response.json();
        return { errors };
      }

      const data = await response.json();
      
      const { username, posts, comments } = data.user;
      return { username, posts, comments };
    } catch (err) {
      throw new Error("Failed to fetch user", { cause: err });
    }
  }

  static async postComment(formData, postId, jwt) {
    try {
      // Config options obj
      const response = await fetch(
        `https://blog-api-nbd8.onrender.com/api/post/${postId}`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwt}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error/msg
        const { errors } = await response.json();
        return { errors };
      }

      return;
    } catch (err) {
      throw new Error("Failed to psot comment(fetchAPI)", { cause: err });
    }
  }

  static async updateComment(formData, commentId, jwt) {
    try {
      // Config options obj
      const response = await fetch(
        `https://blog-api-nbd8.onrender.com/api/comment/${commentId}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwt}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error/msg
        const { errors } = await response.json();
        return { errors };
      }

      return;
    } catch (err) {
      throw new Error("Failed ot update comment(fetchAPI)", { cause: err });
    }
  }

  static async signup(formData) {
    try {
      const response = await fetch(
        "https://blog-api-nbd8.onrender.com/api/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error/msg
        const { errors } = await response.json();
        return { errors };
      }

      return;
    } catch (err) {
      throw new Error("Failed to sign up(fetchAPI)", { cause: err });
    }
  }

  static async login(formData) {
    try {
      const response = await fetch(
        "https://blog-api-nbd8.onrender.com/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error/msg
        const { errors } = await response.json();
        return { errors };
      }

      // Filter response and return token
      const { accessToken } = await response.json();
      return { accessToken };
    } catch (err) {
      throw new Error("Failed to log in(fetchAPI)", { cause: err });
    }
  }
}
