import { jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";

// Mock Modal component
jest.unstable_mockModule("../Modal/Modal.jsx", () => ({
  Modal: () => {
    <>
      <button type="button"></button>
    </>;
  },
}));

const { Comment } = await import("../Comment/Comment.jsx");

describe("Comment Component", () => {
  test("Render comment with author, date, and content", () => {
    render(
      <Comment
        id={1}
        user={{ sub: "1", username: "JohnDoe", author: true }}
        author="JohnDoe123"
        date="01-12-2001"
        content="This is a comment on a post."
      />
    );

    // Verify that author, date, and content was rendered
    expect(screen.getByText("JohnDoe123")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();
    expect(
      screen.getByText("This is a comment on a post.")
    ).toBeInTheDocument();
  });
});
