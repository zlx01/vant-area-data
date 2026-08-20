```bash
npm publish --tag rolldown
```

## rolldown 谁负责去类型、谁负责语法降级、谁负责声明文件

| 职责                 | 实际负责者                          | 当前配置                        | 产物/效果                                |
| -------------------- | ----------------------------------- | ------------------------------- | ---------------------------------------- |
| 去除 TypeScript 类型 | Rolldown 内部的 **Oxc Transformer** | Rolldown直接读取 `src/index.ts` | 将 TS 转为可执行 JS                      |
| JavaScript 语法降级  | Rolldown 内部的 **Oxc Transformer** | `transform.target: 'es2015'`    | 将新语法降级至 ES2015                    |
| 模块打包             | **Rolldown**                        | `output.format: 'esm' / 'cjs'`  | 生成 `dist/index.js` 和 `dist/index.cjs` |
| 生成声明文件         | **TypeScript 编译器（tsc）**        | `tsc --emitDeclarationOnly`     | 生成 `dist/index.d.ts`                   |
| 类型检查             | **TypeScript 编译器（tsc）**        | 生成声明文件时执行              | 发现不符合类型约束的代码                 |
| 提供 TS 编译配置     | `tsconfig.json`                     | `strict`、`lib`、声明输出目录等 | 影响类型检查和声明文件生成               |