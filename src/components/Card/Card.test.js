import { render, screen } from "@testing-library/react";
import { Card } from "./Card.jsx";

describe("Card Component | Half Card", () => {
  test("Render card with title, and date", () => {
    render(
      <Card
        type="half"
        id={1}
        title="Orange"
        date="01-12-2001"
        content="I really like oranges."
      />
    );

    // Verify that title, and date were rendered
    expect(screen.getByText("Orange")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();

    // Verify that content is not rendered
    expect(
      screen.getAllByText("I really like oranges.")
    ).not.toBeInTheDocument();
  });
});

describe("Card Component | Full Card", () => {
  test("Render card with title, author, date, content", () => {
    render(
      <Card
        type="full"
        id={1}
        title="Oranges"
        author="JohnDoe"
        date="01-12-2001"
        content="I really like oranges."
        comments={[{ id: 1, author: "Asunder3301", content: "I don't :(" }]}
      />
    );

    // Verify that title, author, date, and content were rendered
    expect(screen.getByText("Orange")).toBeInTheDocument();
    expect(screen.getByText("JohnDoe")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();
    expect(screen.getAllByText("I really like oranges.")).toBeInTheDocument();

    // Verify that id is not rendered
    expect(screen.getByText("1")).not.toBeInTheDocument();
  });
});
