import { jest } from "@jest/globals";
import { screen, render } from "@testing-library/react";

// Mock posts
const posts = [
  { id: 1, title: "Kittens", date: "01-20-2001" },
  { id: 2, title: "Pumpkin Spice", date: "02-17-2001" },
  { id: 3, title: "I need a job", date: "12-16-2026" },
];

// Mock JWT
const jwt = "1234";

// Mock Modal component
jest.unstable_mockModule("../Modal/Modal.jsx", () => ({
  Modal: () => {
    <>
      <button type="button"></button>
    </>;
  },
}));

// Mock Card component
jest.unstable_mockModule("../Card/Card.jsx", () => ({
  Card: ({ title, date }) => (
    <>
      <div>{title}</div>
      <div>{date}</div>
    </>
  ),
}));

// Mock Outlet value
jest.unstable_mockModule("react-router", () => ({
  useOutletContext: () => ({ posts, jwt }),
}));

// Dynamically import Home component
const { Home } = await import("./Home.jsx");

describe("Home Component", () => {
  test("Render posts", () => {
    render(<Home />);

    // Verify that the posts were rendered
    posts.forEach((post) => {
      expect(screen.getByText(post.title)).toBeInTheDocument();
      expect(screen.getByText(post.date)).toBeInTheDocument();
    });
  });
});
