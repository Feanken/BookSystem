export default [
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true }
      },
      globals: {
        Blob: "readonly",
        FileReader: "readonly",
        JSON: "readonly",
        Math: "readonly",
        Number: "readonly",
        React: "readonly",
        String: "readonly",
        URL: "readonly",
        console: "readonly",
        document: "readonly",
        window: "readonly"
      }
    },
    rules: {
      "no-constant-condition": "error",
      "no-dupe-keys": "error",
      "no-duplicate-imports": "error",
      "no-empty": "error",
      "no-irregular-whitespace": "error",
      "no-self-assign": "error",
      "no-unreachable": "error",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }]
    }
  }
];
