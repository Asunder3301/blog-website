import { jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

const jwt = "1234";

const mockedParseData = jest.fn();

jest.unstable_mockModule("../Comment/Comment.jsx", () => ({
  Comment: ({ id, author, date, content }) => (
    <div key={id}>
      <div>{author}</div>
      <div>{date}</div>
      <div>{content}</div>
    </div>
  ),
}));

// Mock Outlet Context value
jest.unstable_mockModule("react-router", () => {
  return {
    Link: () => (
      <>
        <a>
          <h2></h2>
        </a>
      </>
    ),
    useParams: () => ({ id: "123" }),
    useOutletContext: () => jwt,
  };
});

jest.unstable_mockModule("../../modules/helpers/parse-jwt.js", () => ({
  default: {
    parseJwt: mockedParseData,
  },
}));

const { Card } = await import("./Card.jsx");

describe("Card Component | Half Card", () => {
  beforeEach(() => {
    mockedParseData.mockClear();
  });

  test("Render card with title, and date", () => {
    // Config parseData to respond with mock
    const mockResponse = { sub: "1", username: "JohnDoe", author: true };
    mockedParseData.mockResolvedValue(mockResponse);

    render(
      <MemoryRouter>
        <Card
          type="half"
          id={1}
          title="Orange"
          date="01-12-2001"
          content="I really like oranges."
        />
      </MemoryRouter>
    );

    // Verify that title, and date were rendered
    expect(screen.getByText("Orange")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();

    // Verify that Link element was rendered
    expect(screen.getByRole("link", { name: "Orange" })).toBeInTheDocument();
  });
});

describe("Card Component | Full Card", () => {
  beforeEach(() => {
    mockedParseData.mockClear();
  });

  test("Render card with title, author, date, content", () => {
    // Config parseData to respond with mock
    const mockResponse = { sub: "1", username: "JohnDoe", author: true };
    mockedParseData.mockResolvedValue(mockResponse);

    render(
      <Card
        type="full"
        id={1}
        title="Oranges"
        author="JohnDoe"
        date="01-12-2001"
        content="I really like oranges."
        comments={[
          {
            id: 1,
            author: "Asunder3301",
            date: "01-26-2001",
            content: "I don't :(",
          },
        ]}
      />
    );

    // Verify that title, author, date, and content were rendered
    expect(screen.getByText("Oranges")).toBeInTheDocument();
    expect(screen.getByText("JohnDoe")).toBeInTheDocument();
    expect(screen.getByText("01-12-2001")).toBeInTheDocument();
    expect(screen.getByText("I really like oranges.")).toBeInTheDocument();
  });
});
