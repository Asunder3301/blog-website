import LocalStorage from "./local-storage";

describe("Local Storage", () => {
  let store = {};

  // Mock localStorage methods
  const storageMock = {
    getItem: jest.fn((key) => store[key] || null),
    setItem: jest.fn((key, value) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key) => {
      delete store[key];
    }),
    get length() {
      return Object.keys(store).length;
    },
  };

  // Config localStorage to use mocked methods
  beforeAll(() => {
    Object.defineProperty(window, "localStorage", {
      value: storageMock,
      writable: true,
    });
  });

  // Clear store and mocks
  beforeEach(() => {
    store = {};
    jest.clearAllMocks();
  });

  const unsuccessfulResponse = { errors: ["Storage not available"] };
});
