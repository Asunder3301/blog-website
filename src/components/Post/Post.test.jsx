import { jest } from "@jest/globals";
import { screen, render } from "@testing-library/react";

// Mock BlogAPI method
const mockGetPost = jest.fn();

// Mock Card component
jest.unstable_mockModule("../Card/Card.jsx", () => ({
  Card: ({ id, title, date, author, content }) => (
    <div className="Card">
      <p>{id}</p>
      <p>{title}</p>
      <p>{date}</p>
      <p>{author}</p>
      <p>{content}</p>
    </div>
  ),
}));

// Mock Param value and Link component
jest.unstable_mockModule("react-router", () => ({
  useParams: () => ({ postId: "1" }),
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}));

// Config BlogAPi to use mock method
jest.unstable_mockModule("../../modules/blog-api/blog-api", () => ({
  default: {
    getPost: mockGetPost,
  },
}));

// Dynamically import Post component
const { Post } = await import("./Post.jsx");

describe("Post Component", () => {
  beforeEach(() => {
    mockGetPost.mockClear(); // Reset call
  });

  test("Successful response", async () => {
    const mockResult = {
      id: 1,
      title: "Oranges",
      date: "01-12-2001",
      author: "Bingus",
      content: "Bingus likes oranges!",
    };

    // Config BlogAPI method to respond with mock
    mockGetPost.mockResolvedValue(mockResult);

    render(<Post />);

    // Verify that response values were rendered
    for (const val of Object.values(mockResult)) {
      expect(await screen.findByText(val)).toBeInTheDocument();
    }
  });

  test("Unsuccessful response", async () => {
    const mockResult = { errors: ["error 1", "error 2"] };

    // Config BlogAPI to respond with mock
    mockGetPost.mockResolvedValue(mockResult);

    render(<Post />);

    // Verify that the errors were rendered
    for (const err of mockResult.errors) {
      expect(await screen.findByText(err)).toBeInTheDocument();
    }
  });
});
