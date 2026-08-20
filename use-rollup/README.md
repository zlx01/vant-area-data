```bash
npm publish --tag rollup
```

## rollup 谁负责去类型、谁负责语法降级、谁负责声明文件

当前 Rollup 配置中，这三项工作最终都由 **TypeScript 编译器**负责，`@rollup/plugin-typescript` 负责调用它。

| 工作                 | 实际执行者   | 控制配置                                            |
| -------------------- | ------------ | --------------------------------------------------- |
| 去除 TypeScript 类型 | `typescript` | TypeScript 编译过程自动完成                         |
| JavaScript 语法降级  | `typescript` | `tsconfig.json` 中的 `"target": "ES2015"`           |
| 生成声明文件 `.d.ts` | `typescript` | `"declaration": true`、`"declarationDir": "./dist"` |
