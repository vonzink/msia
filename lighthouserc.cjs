module.exports = {
  ci: {
    collect: {
      startServerCommand: "PORT=3417 npm run start",
      startServerReadyPattern: "Ready",
      url: [
        "http://localhost:3417/",
        "http://localhost:3417/personal-insurance",
        "http://localhost:3417/business-insurance",
        "http://localhost:3417/service",
      ],
      numberOfRuns: 1,
      settings: { preset: "desktop" },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.85 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
      },
    },
    upload: { target: "filesystem", outputDir: "tests/lighthouse" },
  },
};
