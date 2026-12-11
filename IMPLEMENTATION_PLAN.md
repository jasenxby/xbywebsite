# Figma → 首页 六项还原方案

> Figma: https://www.figma.com/design/bCKUbpGp6hmZn5ayX39iUo/个人网站?node-id=21-6
> 数据源: Figma-EX-MCP（节点 21:6 "Section 1"，含两个 1440×804 变体：首页激活 / 关于我激活）
> 技术栈: ✅ **Astro + 原生 CSS**（非 React/Vue 组件库项目，沿用项目现有 token 体系）

## ① 模块拆分

| 模块 | 对应节点 | 目标文件 |
|------|---------|---------|
| 顶部导航（logo + pill 导航组） | 5:10 / 133:200(logo) / 133:218(nav) | src/components/Header.astro（重建为设计稿样式，全站共用） |
| Hero 左侧文案区（标题+副文案+联系卡片） | 40:8 | src/pages/index.astro |
| Hero 右侧视觉区（渐变底 + 角色图 + 4 浮动图标） | 9:7 | src/pages/index.astro |
| 底部 Footer | 设计稿中无 | 保留现有 Footer.astro（不新增设计外元素） |

## ② 布局关系

- 页面根容器: width 100%, height auto（Figma 1440×804 为设计基准；内容 max-width 1440 居中）
- 整页背景 = img_Homepage 整图（CROP/cover），铺满 Hero 区域
- Header: flex row, align-center, padding 24/80, gap 48（logo 左，导航组随其右）
- Hero: flex row, align-center, justify-center, height 720（根容器自适应：min-height）
  - 左列: flex column, gap 24, padding-left 80（标题 48/600 #141737；副文案 16/400 #666c7c；卡片行 gap 16）
  - 右列 720×720 相对定位: radial-gradient(217,217,217) 圆形渐变底 + 角色 PNG + 4 个绝对定位浮动图标（58,121 / 0,256 / 549,323 / 540,148）
- 变体节点 137:4 是「关于我」激活态示例 → 用于指导导航 active 态规则，不生成第二个 hero

## ③ 组件复用

- 项目无 UI 组件库（Astro + 原生 CSS），复用 Base.astro 布局与 :root token 机制
- Header.astro 重建（设计稿为准），Footer.astro 保留现状
- 图标：logo、微信、电话、邮箱 均用 Figma 导出的精确 SVG 内联

## ④ 不确定项与处理预案

1. **导航链接目标**（Figma 无原型交互，reactionCount=0）→ 预案: 首页→/，作品→/works/（新建极简列表页复用现有 works collection），关于我→/about/；active 态按当前路由渲染
2. **hover/focus 态未设计** → 预案: 导航 hover 仅加深文字色（不改设计数值）；卡片 hover 位移/阴影不加（Figma 未设计）
3. **根节点 1px 黑色描边** → FIGMA DEVIATION: 判定为画布边框，不还原
4. **响应式**（设计稿仅 1440 桌面）→ 预案: ≤820px 时右列视觉区下移、左列 padding 收缩，属工程补全
5. **字体 PingFang SC** → font-family: 'PingFang SC' + 系统中文字体栈（用户设备原生可用）
6. **旧深色系 about/works 页与新亮色 Header 风格差异** → 本次只保证首页还原，其他页面后续按设计稿扩展

## ⑤ 还原策略

- 样式: 全局 CSS token 映射（见下），数值 1:1 来自 Figma；根容器 width:100% / height:auto
- 图片: 6 张 PNG 复制到 public/figma/home/；SVG 内联进组件
- 颜色 Token 映射表:

| Figma 颜色值 | 映射到 | 用途边界 | 备注 |
|-------------|-------|---------|------|
| rgb(20,23,55) #141737 | --fig-primary | 标题文字 + 激活导航 pill 背景 | 主色 |
| rgb(102,108,124) #666c7c | --fig-secondary | 正文/副文案/未激活导航文字 | — |
| rgb(32,33,64) #202140 | --fig-logo | 仅 XIEZHEN logo 矢量 | — |
| rgb(153,157,168) #999da8 | --fig-icon | 仅 3 个联系方式图标 | — |
| rgba(255,255,255,.8) | --fig-chip-bg | 仅联系卡片背景 | 含 box-shadow 0 6 10 rgba(0,45,135,.05) + inset 2 4 8 rgba(141,141,141,.05) |
| rgb(217,217,217) | --fig-glow | 仅右侧径向渐变底 | — |

## ⑥ 可复用组件清单

- src/layouts/Base.astro（保留，注入页头脚本）
- src/components/Footer.astro（保留现状）
- src/content/works/*（作品数据，供新 works 列表页）
