const desktop = process.env.LHCI_DESKTOP === "true";

module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start -- --hostname 127.0.0.1 --port 3000",
      startServerReadyPattern: "Ready in",
      url: [
        "http://127.0.0.1:3000/",
        "http://127.0.0.1:3000/about",
        "http://127.0.0.1:3000/services",
        "http://127.0.0.1:3000/services/building-construction",
        "http://127.0.0.1:3000/projects",
        "http://127.0.0.1:3000/projects/residential-commercial-building-kharkar-ali",
        "http://127.0.0.1:3000/track-record",
        "http://127.0.0.1:3000/gallery",
        "http://127.0.0.1:3000/gallery?category=building-construction",
        "http://127.0.0.1:3000/contact",
        "http://127.0.0.1:3000/estimate",
      ],
      numberOfRuns: 3,
      settings: {
        preset: desktop ? "desktop" : "perf",
        formFactor: desktop ? "desktop" : "mobile",
        throttlingMethod: "simulate",
        onlyCategories: ["performance"],
      },
      isServerReady: true,
    },
    assert: {
      preset: "lighthouse:recommended",
      assertions: {
        "categories:performance": ["error", { minScore: 0.95 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2000 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.05 }],
        "total-blocking-time": ["error", { maxNumericValue: 200 }],
        "resource-summary:script-transfer-size": ["error", { maxNumericValue: 153600 }],
        "resource-summary:image-transfer-size": ["error", { maxNumericValue: 1200000 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
      reportFilenamePattern: "%%PATHNAME%%-%%DATETIME%%-%%EXTENSION%%",
    },
  },
};
