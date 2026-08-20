```bash
npm publish --tag vite
```

## rolldown 谁负责去类型、谁负责语法降级、谁负责声明文件，给出表格

| 职责                 | 实际负责人                  | 对应配置                            | 说明                                                         |
| -------------------- | --------------------------- | ----------------------------------- | ------------------------------------------------------------ |
| 去除 TypeScript 类型 | **Oxc**                     | Vite 内置的 `vite:oxc` 转换         | 将 `.ts` 转换为 JavaScript，只擦除类型，不负责完整类型检查   |
| JavaScript 语法降级  | **Rolldown / Oxc**          | `build.target: 'chrome53'`          | Vite 将目标传给 Rolldown，由底层转换器把新语法降级到 Chrome 53 |
| 生成 `.d.ts`         | **TypeScript Compiler API** | `plugins: [dts()]`                  | `vite-plugin-dts` 调用 `unplugin-dts`，最终通过 TypeScript 生成声明文件 |
| 类型检查             | **TypeScript Compiler API** | `tsconfig.json` 中的 `strict: true` | Vite 本身不做类型检查；声明插件会读取 TS 配置并收集类型诊断  |
| ESM/CJS 打包         | **Rolldown**                | `formats: ['es', 'cjs']`            | 分别生成 `dist/index.js` 和 `dist/index.cjs`                 |
| 整体流程编排         | **Vite**                    | vite.config.ts                      | 组织 Oxc、Rolldown 和声明插件完成构建                        |
