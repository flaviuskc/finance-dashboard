export default {
  extends: ["@commitlint/config-conventional"],

  rules: {
    // Allowed commit types
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "test",
        "build",
        "ci",
        "chore",
        "perf",
        "revert"
      ]
    ],

    // Everything lowercase
    "type-case": [2, "always", "lower-case"],
    "scope-case": [2, "always", "lower-case"],
    "subject-case": [2, "always", "lower-case"],

    // Maximum length
    "header-max-length": [2, "always", 100],

    // No trailing period
    "subject-full-stop": [2, "never", "."],

    // Subject cannot be empty
    "subject-empty": [2, "never"],

    // Type cannot be empty
    "type-empty": [2, "never"]
  }
};