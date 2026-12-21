// API_LINK: https://blog-api-nbd8.onrender.com
import BlogAPI from "./blog-api";

describe("Blog API | Get All Post", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const successful_response = [
    { id: 1, title: "Peaches", date: "01-20-2001" },
    { id: 2, title: "web development", date: "02-12-2001" },
    { id: 3, title: "Circles", date: "04-17-2001" },
  ];

  const unsuccessful_response = { errors: ["Data not found."] };

  successful_response.forEach((res, index) => {
    test(`Return ${res.id} filtered data`, async () => {
      // Mock successful blog_api response
      const mockResponse = {
        posts: [
          { id: 1, author: "Sprinkles", title: "Peaches", date: "01-20-2001" },
          {
            id: 2,
            author: "Asunder",
            title: "web development",
            date: "02-12-2001",
          },
          { id: 3, author: "JohnDoe123", title: "Circles", date: "04-17-2001" },
        ]
      }

      // Config fetch to respond with mock response
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });
      const result = await BlogAPI.getAllPosts();

      expect(result[index]).toMatchObject({
        id: res.id,
        title: res.title,
        date: res.date,
      });

      // Verify fetch was called with the correct URL
      expect(global.fetch).toHaveBeenCalledWith(
        "https://blog-api-nbd8.onrender.com/api/post",
        {
          cache: "no-store",
        }
      );
    });
  });

  test("Unsuccessful response", async () => {
    // Mock unsuccessful blog_api response
    const mockResponse = {
      id: 1,
      errors: ["Data not found."],
    };

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.getAllPosts();

    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/post",
      {
        cache: "no-store",
      }
    );
  });
});

describe("Blog API | Get A Post", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mock after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const postId = 1;

  const successful_response = {
    id: 1,
    author: "Sprinkles",
    date: "03-23-2005",
    title: "Oranges",
    content: "I realy live oranges and other citrus fruits",
    comments: [
      {
        id: 1,
        author: "Asunder",
        date: "01-28-2002",
        content: "I really like oranges too",
      },
    ],
  };

  const unsuccessful_response = { errors: ["Invalid request."] };

  test("Successful response", async () => {
    // Mock successful blog_api response
    const mockResponse = {
        post: {
          id: 1,
          author: "Sprinkles",
          authorId: 3,
          date: "03-23-2005",
          title: "Oranges",
          content: "I realy live oranges and other citrus fruits",
          comments: [
            {
              id: 1,
              author: "Asunder",
              date: "01-28-2002",
              content: "I really like oranges too",
            },
          ],
      }
    }

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await BlogAPI.getPost(postId);

    expect(result).toMatchObject(successful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      `https://blog-api-nbd8.onrender.com/api/post/${postId}`,
      {
        cache: "no-store",
      }
    );
  });

  test("Unsuccessful response", async () => {
    // Mock unsuccessful blog_api response
    const mockResponse = {
      errorsId: 2,
      errors: ["Invalid request."],
    };

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });

    const result = await BlogAPI.getPost(postId);

    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      `https://blog-api-nbd8.onrender.com/api/post/${postId}`,
      {
        cache: "no-store",
      }
    );
  });
});

describe("Blog API | Post a Comment", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const formData = {
    content: "This is a comment made on a post",
  };

  const postId = 1;

  const jwt = 1234;

  const unsuccessful_response = { errors: ["Must be logged in."] };

  test("Successful response", async () => {
    // Config to fetch api
    global.fetch.mockResolvedValueOnce({
      ok: true,
    });
    await BlogAPI.postComment(formData, postId, jwt);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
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
  });

  test("Unsuccessful response", async () => {
    // Mock unsuccessful blog_api response
    const mockResponse = { errors: ["Must be logged in."] };

    // Config to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.postComment(formData, postId, jwt);

    // Error message will be returned in the same format as response
    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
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
  });
});

describe("Blog API | Update a Comment", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const formData = {
    content: "This is an updated comment",
  };

  const unsuccessful_response = { errors: ["Invalid Request"] };

  const commentId = 1;

  const jwt = 1234;

  test("Successful response", async () => {
    // Config fetch api
    global.fetch.mockResolvedValueOnce({
      ok: true,
    });
    await BlogAPI.updateComment(formData, commentId, jwt);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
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
  });

  test("Unsuccessful response", async () => {
    // Mock unsuccessful blog_api response
    const mockResponse = { errors: ["Invalid Request"] };

    // Config to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.updateComment(formData, commentId, jwt);

    // Error message will be returned in the same format as response
    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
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
  });
});

describe("Blog API | Sign Up", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const formData = {
    username: "JohnDoe123",
    password: "password123",
  };

  const unsuccessful_response = { errors: ["Username already exist."] };

  test("Successful signup", async () => {
    // Config to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: true,
    });
    await BlogAPI.signup(formData);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );
  });

  test("Unsuccessful signup", async () => {
    // Mock unsuccessful blog_api response
    const mockResponse = { errors: ["Username already exist."] };

    // Config to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.signup(formData);

    // Error message will be returned in the same format as response
    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );
  });
});

describe("Blog API | Log In", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const formData = {
    username: "JohnDoe123",
    password: "password123",
  };

  const successful_response = { accessToken: "1234" };

  const unsuccessful_response = { errors: ["User not found."] };

  test("Successful login", async () => {
    // Mock successful response
    const mockResponse = { accessToken: "1234", tokenType: "Bearer" };

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.login(formData);

    expect(result).toMatchObject(successful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );
  });

  test("Unsuccessful login", async () => {
    // Mock unsuccessful response
    const mockResponse = { errors: ["User not found."] };

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.login(formData);

    // Error message will be returned in the same format as response
    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );
  });
});

describe("Blog API | User Info", () => {
  // Mock fetch API
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // Clean up mocks after test
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const jwt = "1234";

  const successful_response = {
    username: "JohnDoe123",
    posts: [],
    comments: [],
  };

  const unsuccessful_response = {
    errors: ["Must be logged in to view this page."],
  };

  test("Successful response", async () => {
    // Mock successful response
    const mockResponse = {
      user: {
        id: 1,
        username: "JohnDoe123",
        password: "1234",
        author: false,
        posts: [],
        comments: [],
      }
    }

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.getUser(jwt);

    expect(result).toMatchObject(successful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/user",
      {
        method: "GET",
        credentials: "include",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      }
    );
  });

  test("Unsuccessful response", async () => {
    // Mock unsuccessful response
    const mockResponse = { errors: ["Must be logged in to view this page."] };

    // Config fetch to respond with mock response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => mockResponse,
    });
    const result = await BlogAPI.getUser(jwt);

    expect(result).toMatchObject(unsuccessful_response);

    // Verify fetch was called with the correct URL and options
    expect(global.fetch).toHaveBeenCalledWith(
      "https://blog-api-nbd8.onrender.com/api/user",
      {
        method: "GET",
        credentials: "include",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      }
    );
  });
});
