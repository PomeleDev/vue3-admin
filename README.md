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

<br>
<br>

# 扩展玩法

### EditorConfig for VS Code

**安装 vsode扩展 `EditorConfig for VS Code` 并`添加到工作区建议`**

- 新建文件 `.editorconfig`

```yaml
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
```

- 跨编辑器的代码风格配置文件，用于统一团队成员的编码风格
- 无论团队成员使用 VSCode、WebStorm、Sublime 还是 Vim，都能保持一致的代码格式。

## Git

### 首先需要安装 **husky** 和 **lint-staged**

- 在终端执行 `pnpm install husky lint-staged -D`

### 配置 lint-staged

- 在 `package.json` 中追加写入

```json
  "lint-staged": {
    "src/**/*.{js,cjs,ts,vue}": [
      "npx eslint --fix" / "npm run lint:fix"
    ],
    "src/**/*.{html,json,css,scss}": [
      "npx prettier --write"
    ]
```

> 用于在 Git 提交前对暂存文件进行自动检查和修复的工具配置

**第一条规则：**

- 匹配文件：src 目录下所有 .js、.cjs、.ts、.vue 文件
- 执行操作：运行 eslint --fix 自动修复代码问题

**第二条规则：**

- 匹配文件：src 目录下所有 .html、.json、.css、.scss 文件
- 执行操作：运行 prettier --write 格式化代码

**lint-staged 通常和 husky（Git hooks 工具）一起使用：**  
**工作流：`git commit` → husky 触发钩子 → 调用 lint-staged → 检查代码**

### 配置 husky

- **初始化husky** 终端运行 `npx husky init`

- **修改提交前需要做的校验**
  - 打开初始化生成的 `.husky` 文件夹 找到 `pre-commit`
  - 将里面原始的 `npm test` 修改为 `npx lint-staged`

### Commitlint - 规范提交

|   类型   | 描述                                                                                                        |
| :------: | :---------------------------------------------------------------------------------------------------------- |
|  build   | 主要目的是修改项目构建系统（例如 glup，webpack，rollup 的配置等）的提交                                     |
|  chore   | 不属于以上类型的其他类型 ci 主要目的是修改项目继续集成流程（例如Travis,Jenkins，GitLab Cl,Circle 等）的提交 |
|   docs   | 文档更新                                                                                                    |
|   feat   | 新功能,新特性                                                                                               |
|   fix    | 修改bug                                                                                                     |
|   pref   | 更改代码,以提高性能                                                                                         |
| refactor | 代码重构（重构,在不影响代码内部行为、功能下的代码修改）                                                     |
|  revert  | 恢复上一次提交                                                                                              |
|  style   | 不影响程序逻辑的代码修改（修改空白字符，格式缩进，补全缺失的分号等，没有改变代码逻辑）                      |
|   test   | 测试用例新增、修改                                                                                          |

#### 安装依赖库

**在终端执行** `pnpm install @commitlint/cli @commitlint/config-conventional -D`

#### 配置 Commitlint

**新建文件** `commitlint.config.cjs` 配置文件

```cjs
module.exports = {
  extends: ["@commitlint/config-conventional"]
}
```

#### 新增钩子 `commit-msg`

```bash
npx commitlint --edit $1

npx --no-install commitlint --edit $1 // 关闭自动更新 commitlint
```
