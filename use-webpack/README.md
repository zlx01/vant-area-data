```bash
npm publish --tag webpack
```

## webpack 谁负责去类型、谁负责语法降级、谁负责声明文件

当前配置中，这三件事本质上都由 `ts-loader` 调用 TypeScript 编译器完成：

- 去除 TypeScript 类型：`ts-loader`
- 业务代码语法降级：TypeScript 编译器，根据 `tsconfig.json` 的 `target: ES2015`
- 生成声明文件：TypeScript 编译器，根据 `ts-loader` 传入的 `declaration: true`

执行链路：

```
index.ts
  ↓ ts-loader / TypeScript
去除类型 + 降级到 ES2015 + 生成 index.d.ts
  ↓ webpack
模块打包 + 生成 ESM/CJS 包装 + webpack runtime
  ↓
index.js / index.cjs / index.d.ts
```

webpack 中的：

```
target: ['web', 'es2015']
```

主要约束 webpack 自己生成的 runtime 代码，不负责把业务源码完整降级到 ES2015。

声明文件只由 ESM 那次编译生成：

```
compilerOptions: {
  declaration: isEsm,
}
```

因此：

- ESM 编译：生成 `index.js` 和 `index.d.ts`
- CJS 编译：只生成 `index.cjs`
- webpack 本身不会生成 `.d.ts` 文件
