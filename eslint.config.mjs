import stylistic from "@stylistic/eslint-plugin";

export default [
  {
    files: ["**/*.js"],
    plugins: { "@stylistic": stylistic },
    rules: {
      // Remove blank lines directly before `break` (e.g. inside switch cases).
      // Blank lines between cases and between sections are left alone.
      "@stylistic/padding-line-between-statements": [
        "warn",
        { blankLine: "never", prev: "*", next: "break" },
      ],
    },
  },
];
