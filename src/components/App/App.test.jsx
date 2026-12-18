import { jest } from "@jest/globals";
import { screen, render } from "@testing-library/react";

// Mocked BlogAPI method
const mockGetAllPosts = jest.fn();

// Mocked LocalStorage method
const mockGetFromLocal = jest.fn();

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

// Config LocalStorage to use mocked method
jest.unstable_mockModule("../../modules/storage/local-storage.js", () => ({
  default: {
    getFromLocal: mockGetFromLocal,
  },
}));

const { App } = await import("./App.jsx");

describe("App component", () => {
  beforeEach(() => {
    mockGetAllPosts.mockClear(); // Reset call
  });

  test("Successful response", async () => {
    const mockResult = [
      { id: 1, title: "Oranges", date: "01-12-2001" },
      { id: 2, title: "Peaches", date: "01-16-2001" },
    ];

    // Config BlogAPI to respond with mock
    mockGetAllPosts.mockResolvedValue(mockResult);

    render(<App />);

    // Verify that the Blog Page was rendered
    expect(await screen.findByText("My Blog")).toBeInTheDocument();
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
