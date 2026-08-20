```bash
npm publish --tag rslib
```

## rslib 谁负责去类型、谁负责语法降级、谁负责声明文件

在 Rslib 默认链路里：

| 职责                   | 实际负责人                                            |
| ---------------------- | ----------------------------------------------------- |
| 去掉 TypeScript 类型   | **SWC**                                               |
| JavaScript 语法降级    | **SWC**，目标由 `lib.syntax` 决定                     |
| 生成 `.d.ts`           | **TypeScript Compiler API**，由 Rslib 的 dts 插件调用 |
| 模块打包、输出 ESM/CJS | **Rspack**                                            |
| 整体配置和流程编排     | **Rslib / Rsbuild**                                   |

对应到你这个项目：

```
lib: [
  { format: 'esm', syntax: ['Chrome 53'], dts: true },
  { format: 'cjs', syntax: ['Chrome 53'] },
]
```

- `src/*.ts → JS`：Rspack 调用内置的 `builtin:swc-loader`。
- TS 类型标注、`interface`、`type` 等由 SWC 擦除；这个过程**不做类型检查**。
- 可选链、箭头函数、类语法等是否降级，由 `syntax: ['Chrome 53']` 告诉 SWC。
- `dts: true` 让 TypeScript Compiler API 生成 `dist/index.d.ts`，并且默认顺便执行类型检查。
- 第二份 CJS 配置不写 `dts`，是为了避免重复生成同一份声明文件。