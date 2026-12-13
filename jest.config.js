process.env.NODE_OPTIONS =
  `${process.env.NODE_OPTIONS || ""} --experimental-vm-modules`.trim();

export default {
  testEnvironment: "jsdom",
  collectCoverage: false,
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleFileExtensions: ["js", "jsx", "json", "node"],
  extensionsToTreatAsEsm: [".jsx"],
  transform: {
    "^.+\\.(js|jsx)$": ["babel-jest", { targets: { esmodules: true } }],
  },
  moduleNameMapper: {
    "\\.(css)$": "<rootDir>/src/styleMock.js",
  },
};
