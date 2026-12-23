import { jest } from "@jest/globals";
import { screen, render } from "@testing-library/react";

// Mocked BlogAPI method
const mockGetAllPosts = jest.fn();

// Mocked LocalStorage method
const mockGetFromLocal = jest.fn();

// Mocked isExpired function
const mockIsExpired = jest.fn();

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

// Config isExpired to use mock response
jest.unstable_mockModule("../../modules/helpers/is-experied.js", () => ({
  default: mockIsExpired
}));

const { App } = await import("./App.jsx");

describe("App component", () => {
  beforeEach(() => {
    // Reset calls
    mockGetAllPosts.mockClear();
    mockGetFromLocal.mockClear();
    mockIsExpired.mockClear();
  });

  test("Successful response", async () => {
    const mockResult = [
      { id: 1, title: "Oranges", date: "01-12-2001" },
      { id: 2, title: "Peaches", date: "01-16-2001" },
    ];

    const mockJwt = "1234";

    const mockExp = false;

    // Config BlogAPI to respond with mock
    mockGetAllPosts.mockResolvedValue(mockResult);

    // Config LocalStorage to response with mock
    mockGetFromLocal.mockResolvedValue(mockJwt);

    // Config isExpired to respond with mock
    mockIsExpired.mockResolvedValue(mockExp);

    render(<App />);

    // Verify that the Blog Page was rendered
    expect(await screen.findByText("My Blog")).toBeInTheDocument();
  });

  test("unsuccessful response", async () => {
    const mockResult = { errors: ["error 1", "error 2"] };

    const mockError = { errors: ["Storage not avaliable"] };

    const mockExp = false;

    // Config BlogAPI to respond with mock
    mockGetAllPosts.mockResolvedValue(mockResult);

    // Config LocalStorage to respond with mock
    mockGetFromLocal.mockResolvedValue(mockError);

    // Config isExpired to respond with mock
    mockIsExpired.mockResolvedValue(mockExp);

    render(<App />);

    // Verify that the errors were rendered
    for (const err of mockResult.errors) {
      expect(await screen.findByText(err)).toBeInTheDocument();
    }
  });
});
