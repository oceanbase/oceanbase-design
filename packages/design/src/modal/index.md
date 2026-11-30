---
title: Modal 对话框
nav:
  title: 基础组件
  path: /components
markdown: |
  模态对话框是在当前页面上方以遮罩叠加居中浮层的形式显示内容，底层页面内容被遮盖且无法访问，直到用户完成任务或关闭模态对话框。该模式可将用户注意力集中在当前任务上，适用于需用户集中注意力快速完成某任务的场景。

  ![](https://mdn.alipayobjects.com/oceanbase_design/afts/img/lI3EQ6WmlxgAAAAAAAAAAAAADv3-AQBr/original)
---

## 组件说明

- 🔥 完全继承 antd [Modal](https://ant.design/components/modal-cn) 的能力和 API，可无缝切换。
- 💄 定制主题和样式，符合 OceanBase Design 设计规范。
- 📢 `destroyOnClose` 属性的默认值为 `true`。
- 🆕 Modal 新增 `extra` 属性，用于设置底部额外内容。
- 🆕 Modal 新增 `document` 属性，用于在标题旁设置文档链接。
- 🆕 新增 `Modal.Progress` 组件，可用于异步任务或耗时较长的场景。
- 🆕 新增 `scrollMode` 属性，用于设置内容超出视口高度时的滚动方式：`inside` 高度封顶、内容区滚动，`outside` 高度不封顶、整层滚动（默认）；也可通过 `ConfigProvider` 的 `modal.scrollMode` 全局配置。
- 🆕 `Modal.method()` 静态方法，支持消费 `ConfigProvider` 全局配置。

## 代码演示

<!-- prettier-ignore -->
<code src="./demo/basic.tsx" title="基本"></code>
<code src="./demo/no-title.tsx" title="无标题" description="标题为空的 Modal 示例，用于调试。" debug></code>
<code src="./demo/no-footer.tsx" title="无页脚" description="页脚为空的 Modal 示例，用于调试。" debug></code>
<code src="./demo/document.tsx" title="文档链接" description="可通过 `document` 属性在标题旁显示文档链接图标。"></code>
<code src="./demo/extra.tsx" title="底部额外内容" description="可通过 `extra` 属性进行设置。"></code>
<code src="./demo/form.tsx" title="Form 表单"></code>
<code src="./demo/over-height.tsx" title="内容区滚动" description="内容高度超出后，默认页面滚动，可设置 `scrollMode=&quot;inside&quot;` 改为内容区滚动。"></code>
<code src="./demo/progress.tsx" title="带百分比的进度对话框" description="可用于异步任务或耗时较长的场景。"></code>
<code src="./demo/progress-with-loading.tsx" title="不带百分比的进度对话框" description="无法获取具体进度时，会展示 loading 态。"></code>
<code src="./demo/static-function.tsx" title="静态方法" description="支持消费 `ConfigProvider` 全局配置。"></code>

## API

### Modal

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| :-- | :-- | :-- | :-- | :-- |
| destroyOnClose | 关闭时销毁 Modal 里的子元素 | boolean | true | 0.3.1 |
| document | 文档链接，支持字符串、函数或自定义图标 | string \| React.MouseEventHandler\<HTMLAnchorElement\> \| React.ReactNode | - | - |
| scrollMode | 内容超出视口高度时的滚动方式：`inside` 高度封顶并在内容区内部滚动，`outside` 高度不封顶、由整个遮罩层滚动。可通过 `ConfigProvider` 的 `modal.scrollMode` 全局配置 | 'inside' \| 'outside' | 'outside' | - |

- 更多 API 详见 antd Modal 文档: https://ant.design/components/modal-cn#api

### Modal.Progress

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| :-- | :-- | :-- | :-- | :-- |
| width | 对话框宽度 | string \| number | 480 | - |
| maskClosable | 点击蒙层是否允许关闭 | boolean | false | - |
| destroyOnClose | 关闭时销毁 Modal 里的子元素 | boolean | true | 0.3.1 |
| title | 标题 | ReactNode | - | - |
| loading | 是否加载中 | boolean | false | - |
| progress | 进度条属性 | [ProgressProps](https://ant-design.antgroup.com/components/progress-cn#api) | `{ type: 'circle', size: 150  }` | - |
| description | 描述 | ReactNode | - | - |
| footer | 底部内容 | ReactNode | null | - |
| extra | 底部额外内容 | ReactNode | null | - |

- 更多 API 详见 antd Modal 文档: https://ant.design/components/modal-cn#api

### Modal.method()

- 详见 antd Modal.method() 文档 https://ant.design/components/modal-cn#modalmethod
