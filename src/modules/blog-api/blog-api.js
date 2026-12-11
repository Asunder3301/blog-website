export default class BlogAPI {
  static async getAllPosts() {
    try {
      const response = await fetch(
        "https://blog-api-nbd8.onrender.com/api/post"
      );

      if (!response.ok) {
        // Parse JSON body to extract HTTP error message
        const { errors } = await response.json();
        return { errors };
      }

      // Filter response
      const posts = await response.json();
      return posts.map(({ id, title, date }) => ({
        id,
        title,
        date,
      }));
    } catch (err) {
      throw new Error(err);
    }
  }
}
