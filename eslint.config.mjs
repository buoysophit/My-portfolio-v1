import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextCoreWebVitals,
  {
    // New in eslint-config-next 16. Existing components trip these, so they
    // are warnings until those components are refactored.
    rules: {
      "react-hooks/purity": "warn",
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
];

export default config;
