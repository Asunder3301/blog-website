import { render, screen } from "@testing-library/react";
import { Comment } from "./Comment.jsx";

describe("Comment Component", () => {
  test("Render comment with author, date, and content", () => {
    render(
      <Comment
        id={1}
        author="JohnDoe123"
        date="01-12-2001"
        content="This is a comment on a post."
      />
    );

    // Verify that author, date, and content was rendered
    expect(screen.getByText("JohnDoe123")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();
    expect(screen.getByText("This is a comment on a post.")).toBeInTheDocument();

    // Verify that the edit button was rendered
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();

    // Verify that the id is not rendered in the document
    expect(screen.getByText("1")).not.toBeInTheDocument();
  });
});
