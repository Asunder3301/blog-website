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

  const unsuccessfulResponse = { errors: ["Storage not avaliable"] };

  describe("Add to Local", () => {
    test("Successful response", () => {
      const result = LocalStorage.addToLocal("jwt", "1234");
      expect(result).toBe(undefined);
      expect(store["jwt"]).toBe("1234");
    });

    test("Unsuccessful response", () => {
      storageMock.setItem.mockImplementationOnce(() => {
        throw new DOMException("Storage disabled", "SecurityError");
      });

      const result = LocalStorage.addToLocal("jwt", "1234");
      expect(result).toMatchObject(unsuccessfulResponse);
    });
  });

  describe("Get From Local", () => {
    test("Successful response", () => {
      store["jwt"] = "1234";

      const result = LocalStorage.getFromLocal("jwt");
      expect(result).toBe("1234");
    });

    test("Unsuccessful response", () => {
      storageMock.setItem.mockImplementationOnce(() => {
        throw new DOMException("Storage disabled", "SecurityError");
      });

      const result = LocalStorage.getFromLocal("jwt");
      expect(result).toMatchObject(unsuccessfulResponse);
    });
  });
});
