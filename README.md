# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

# 搭建过程

**1** | 终端执行 `pnpm create vite vue3-admin --template vue-ts` 创建项目

**2** | 终端执行 `npx eslint --init` 安装**npx**并初始化**eslint**

```bash
> vue3-admin@0.0.0 npx
> create-config

@eslint/create-config: v1.10.0

√ What do you want to lint? · javascript
√ How would you like to use ESLint? · problems
√ What type of modules does your project use? · esm
√ Which framework does your project use? · vue
√ Does your project use TypeScript? · Yes
√ Where does your code run? · browser, node
√ Which language do you want your configuration file be written in? · ts
The config that you’ve selected requires the following dependencies:

eslint, @eslint/js, globals, typescript-eslint, eslint-plugin-vue
√ Would you like to install them now? · Yes
√ Which package manager do you want to use? · pnpm
```

**3** | 下载vscode 扩展 [ESLint](https://open-vsx.org/extension/dbaeumer/vscode-eslint) 并且右键 `添加到工作区建议`

**4** | 在`package.json` 中 `scripts` 添加 `"lint": "eslint"` 进行测试校验

- 运行命令 `npm run lint`

**5** | 在`eslint.config.ts/js` 中添加自定义规则

```ts
{
    // 自定义规则
    rules: {
      "no-console": 'warn', // 不使用console
      "semi": ['error'],    // 缺少行尾分号
    }
}
```

**6** | 在`package.json` 中 `scripts` 添加 `"lint:fix": "eslint --fix --quiet"` 进行修复

- 运行命令 `npm run lint:fix` 测试修复

**7** | 在终端执行`pnpm install prettier eslint-plugin-prettier eslint-config-prettier -D` 安装 **pretter**及**eslint集成**

**8** | 新建 `prettier.config.js` 并且写入

```js
export default {
  singleQuote: false, // 使用单引号
  semi: false, // 末尾添加分号
  tabWidth: 2, // 缩进宽度
  trailingComma: "none",
  useTabs: false,
  endOfLine: "auto"
}
```

**9** | 在 `eslint.config.ts` 中 写入

```ts
import prettierRecommended from 'eslint-plugin-prettier/recommended';

    ···

    ···rules: {
      "no-console": 'warn',
      "semi": ['error'],
    }
  },
  prettierRecommended // 覆盖原eslint的配置(优先级)

```

**10** | 下载vscode 扩展 [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) 并且右键 `添加到工作区建议`
