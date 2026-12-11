# FIGMA_DECISIONS.md

## 首页（Section 1 / 节点 21:6） — 2026-12-11

> Figma 链接：https://www.figma.com/design/bCKUbpGp6hmZn5ayX39iUo/个人网站?node-id=21-6

### 颜色 Token 映射
| Figma 颜色值 | 映射到 | 用途边界 | 备注 |
|-------------|-------|---------|------|
| rgb(20,23,55) #141737 | --fig-primary | 标题文字 + 激活导航 pill 背景 | 主色 |
| rgb(102,108,124) #666c7c | --fig-secondary | 副文案 / 未激活导航文字 | — |
| rgb(32,33,64) #202140 | --fig-logo | 仅 XIEZHEN logo 矢量 | — |
| rgb(153,157,168) #999da8 | --fig-icon | 仅微信/电话/邮箱图标 | — |
| rgba(255,255,255,.8) | --fig-chip-bg | 仅联系卡片背景 | 含 Figma 双层阴影 |
| rgb(217,217,217) | --fig-glow | 仅角色后径向渐变底 | — |

### 组件选型决策
| Figma 节点 / UI 模式 | 使用组件 | 决策原因 |
|---------------------|---------|---------|
| 5:10 顶部导航 | src/components/Header.astro | Astro 项目无 UI 组件库；全站共用，active 态按路由 |
| 40:8 左侧文案 | src/pages/index.astro 原生结构 | 纯文本与卡片，无需组件库 |
| 9:7 右侧视觉区 | 原生 div + img 绝对定位 | Figma 为自由绝对定位，1:1 坐标还原 |
| 133:200 logo / 67:4/7/10 图标 | 内联 SVG（Figma 精确导出） | 保证矢量一致 |
| 137:4「关于我激活」变体 | 不生成 | 仅用于指导导航 active 态规则 |

### 还原偏差记录
| 偏差位置 | Figma 原始值 | 代码实际值 | 原因 |
|---------|------------|-----------|------|
| 节点 1:2 背景 | IMAGE fill（整屏 mockup 截图） | /figma/home/bg.jpg（设计师提供的纯净底图） | 原始 mockup 含烘焙内容会重影，已由设计师提供纯净照片底图替换 |
| 根节点描边 | 1px solid rgb(0,0,0) | 未还原 | 判定为 Figma 画布边框 |
| 节点 134:241 光晕 | radial-gradient(circle, rgb(217,217,217) 74.9%, transparent 100%) | radial-gradient(circle, rgb(217,217,217) 0%, rgba(217,217,217,0) 65%) | CSS circle 半径按 farthest-corner 计算会形成矩形硬边，改为从中心平滑衰减 |
| hover 态 | 无设计 | 未激活导航 hover 文字加深 | 交互态工程补全，不改变设计数值 |
| 响应式 | 仅 1440 桌面 | ≤1100px 列布局、视觉区缩放 | 工程补全预案 |

### 项目视觉档案
- 技术栈：Astro 5 + 原生 CSS（global.css token 机制 + figma-home.css）
- 间距基准：8px 倍数（Figma: 24/48/80/16/6/12）
- 圆角：pill 100px、卡片 12px
- 字体：'PingFang SC' + 中文系统字体栈；标题 48/600、正文 16/400
- 命名约定：fh-* 前缀（figma-home 模块）
- TypeScript：strict

### 系统性偏差（本次新发现的项目约束）
- **mockup 图片背景陷阱**：Figma 中以「整屏截图」作为 IMAGE fill 的节点，不可直接还原为 CSS 背景，否则与真实元素重影；应请设计师提供纯净底图（本次已用 bg.jpg 解决）。
- 角色主图使用透明底切图（char.webp）；4 个浮动图标按设计师要求使用 mix-blend-mode: darken 融入底图。
