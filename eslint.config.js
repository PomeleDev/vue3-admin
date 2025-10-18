import js from "@eslint/js" // !校验js规范(推荐)
import globals from "globals"
import tseslint from "typescript-eslint" // !校验ts规范(推荐)
import pluginVue from "eslint-plugin-vue" // !校验vue规范(推荐)
import { defineConfig } from "eslint/config"
import prettierRecommended from "eslint-plugin-prettier/recommended"

// !esModule commonjs esm
export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"], // !校验文件类型
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } } // !全局变量
  },
  tseslint.configs.recommended, // !ts规范(推荐)
  pluginVue.configs["flat/essential"],
  {
    files: ["**/*.vue"], // !校验vue中的ts代码
    languageOptions: { parserOptions: { parser: tseslint.parser } }
  },
  {
    // !此处文件不通过 eslint 进行校验
    ignores: [".css", "*.d.ts"]
  },
  {
    // !自定义规则 根据需求添加  eslint 主要是校验代码规范  prettier 格式化代码
    rules: {
      "no-console": "warn",
      semi: ["error"]
    }
  },
  prettierRecommended
])
