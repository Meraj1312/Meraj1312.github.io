import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [".next/**", ".next-preview/**", ".next-build/**", "out/**", "node_modules/**", "next-env.d.ts", "audit/**", "github-pages/**"],
  },
  {
    rules: {
      // Destructuring away unused props (e.g. react-markdown's `node`) is intentional.
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" }],
    },
  },
];

export default config;
