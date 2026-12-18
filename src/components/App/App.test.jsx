import { jest } from "@jest/globals";
import { screen, render } from "@testing-library/react";

// Mocked BlogAPI method
const mockGetAllPosts = jest.fn();

// Mock Outlet component
jest.unstable_mockModule("react-router", () => ({
  Outlet: () => <div></div>,
}));

// Config BlogAPi to use mock method
jest.unstable_mockModule("../../modules/blog-api/blog-api.js", () => ({
  default: {
    getAllPosts: mockGetAllPosts,
  },
}));

const { App } = await import("./App.jsx");

describe("App component", () => {
  beforeEach(() => {
    mockGetAllPosts.mockClear(); // Reset call
  });

  test("unsuccessful response", async () => {
    const mockResult = { errors: ["error 1", "error 2"] };

    // Config BlogAPI to respond with mock
    mockGetAllPosts.mockResolvedValue(mockResult);

    render(<App />);

    // Verify that the errors were rendered
    for (const err of mockResult.errors) {
      expect(await screen.findByText(err)).toBeInTheDocument();
    }
  });
});
