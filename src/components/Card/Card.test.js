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
