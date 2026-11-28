import tseslint from "typescript-eslint";
import angular from "angular-eslint";
export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/obj/**",
      "**/bin/**",
      "**/test-results/**",
      "**/playwright-report/**",
      ".tools/**",
      ".dev/**",
      "**/api/schema.d.ts",
    ],
  },
  {
    files: ["apps/gameplay/src/**/*.ts"],
    extends: [
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
  },
  {
    files: ["apps/gameplay/src/**/*.html"],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
    ],
  },
);
