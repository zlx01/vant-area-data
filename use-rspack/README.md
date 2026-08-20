```bash
npm publish --tag rspack
```

## rspack 谁负责去类型、谁负责语法降级、谁负责声明文件

| 工作                      | 负责人                          | 配置                                             |
| ------------------------- | ------------------------------- | ------------------------------------------------ |
| 去除 TypeScript 类型      | Rspack 的 `builtin:swc-loader`  | `parser.syntax: 'typescript'`                    |
| 业务代码语法降级          | `builtin:swc-loader` 内置的 SWC | `jsc.target: 'es2015'`                           |
| Rspack 运行时代码兼容目标 | Rspack                          | `target: ['web', 'es2015']`                      |
| 生成声明文件              | TypeScript 的 `tsc`             | `declaration: true`、`emitDeclarationOnly: true` |
