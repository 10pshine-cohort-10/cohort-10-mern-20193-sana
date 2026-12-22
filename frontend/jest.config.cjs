module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" }
};
