# Vant China Area Data

中国省市区数据，适用于 Vant 的 Area 和 Cascader 等组件。

## 安装

```shell
# 通过 npm
npm i @lancekee/vant-area-data

# 通过 yarn
yarn add @lancekee/vant-area-data

# 通过 pnpm
pnpm add @lancekee/vant-area-data

# 通过 Bun
bun add @lancekee/vant-area-data
```

## 使用

在 Vant 的 Area 组件中使用时，直接引用 `areaList` 对象即可：

```ts
import { areaList } from '@lancekee/vant-area-data';
```

在 Vant 的 Cascader 组件中使用时，请使用 `useCascaderAreaData` 方法：

```ts
import { useCascaderAreaData } from '@lancekee/vant-area-data';

const cascaderAreaData = useCascaderAreaData();
```
