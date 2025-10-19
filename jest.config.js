module.exports = {
  preset: "jest-expo",
  transform: {
    "^.+\\.(js|ts|tsx)$": "babel-jest",
  },
  testMatch: [
    "**/__tests__/**/*.{test,spec}.{ts,tsx}",
    "**/?(*.)+(test|spec).{ts,tsx}",
  ],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.tsx"], // ✅ garante execução
  testPathIgnorePatterns: ["/node_modules/"],
  moduleNameMapper: {
    "^@context/(.*)$": "<rootDir>/src/context/$1",
    "^@context$": "<rootDir>/src/context/index.tsx",
    "^@utils/(.*)$": "<rootDir>/src/utils/$1",
    "^@components/(.*)$": "<rootDir>/src/components/$1",
    "^@theme/(.*)$": "<rootDir>/src/theme/$1",
    "^@screens/(.*)$": "<rootDir>/src/screens/$1",
  },
};
