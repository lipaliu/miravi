# MIRADUO WEB VI & UI ENGINEERING RULES (v2.4)

> **适用对象**：所有前端/全栈工程师，以及所有 AI 编程助手（Antigravity / Claude Code / Cursor / Codex）。
> **直接用法**：将本文件链接或复制到项目根目录 `CLAUDE.md` / `.cursorrules` / `AGENTS.md`。任何新页面（更新日志、公告、设置页、帮助中心、反馈页、表格、弹窗、表单、工作台）都必须无条件遵守以下规范，彻底杜绝“裸排纯文本墙”与硬编码灰白样式。

---

## 0. 唯一标准引入（新建任何页面先粘贴这 4 行）

```html
<!doctype html>
<html class="mira-vi" lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <link rel="stylesheet" href="/static/miraduo/v2/site.css">
  <script src="/static/miraduo/v2/appearance.js"></script>
</head>
```

> `site.css` 已自动按顺序载入 `palette.css`（双模式色彩）+ `miraduo-vi.css`（基础语义类）+ `design-system.css`（完整排版、间距与全套 `.m-*` 标准组件）。**严禁在业务页面手写覆盖全局字体、背景色或纯灰文字。**

---

## 1. 网页端字体家族与 9 级字号 / 行高 / 字间距标准（禁止自创字号）

### 1.1 四组锁定字体栈

| 用途 | CSS 变量 | 字体栈 |
| --- | --- | --- |
| 英文展示大标题 | `var(--m-font-display-en)` | `"Archivo", "Saira", "Avenir Next", -apple-system, sans-serif` |
| 中文展示大标题 | `var(--m-font-display-cn)` | `"Alimama ShuHeiTi", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif` |
| 中文正文与界面 | `var(--m-font-body)` | `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif` |
| 代码 / 编号 / 积分 | `var(--m-font-code)` | `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, monospace` |

### 1.2 九级精度字阶表（Size · Weight · Line-Height · Letter-Spacing · Measure）

| 级别 | 语义类名 | 字号 (`font-size`) | 字重 | 行高 (`line-height`) | 字间距 (`letter-spacing`) | 最大行宽 (`max-width`) | 适用场景 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Hero** | `.m-type-hero` | `clamp(40px, 5.2vw, 68px)` | `800` | `1.06` | `-0.025em` | `18ch` | 仅官网首屏巨幕标题 |
| **Page H1** | `.m-type-h1` | `clamp(24px, 2.2vw, 32px)` | `700` | `1.24` | `-0.02em` | `32ch` | 每页唯一顶部主标题 |
| **Section H2** | `.m-type-h2` | `clamp(19px, 1.6vw, 24px)` | `700` | `1.32` | `-0.015em` | `38ch` | 页面分区 / 弹窗主标题 |
| **Card H3** | `.m-type-h3` | `16px` | `700` | `1.42` | `-0.008em` | `42ch` | Bento 卡片 / 子区块标题 |
| **Entry H4** | `.m-type-h4` | `14.5px` | `700` | `1.46` | `0em` | `24ch` | **更新日志条目名 / KV 键名 / 列表主标题** |
| **Lead** | `.m-type-lead` | `15.5px` | `400` | `1.66` | `+0.006em` | `62ch` | 页面导语 / 板块说明 |
| **Body** | `.m-type-body` | `14px` | `400` | `1.68` | `+0.01em` | `62ch` | **所有公告正文 / 帮助说明 / 描述文字** |
| **Caption** | `.m-type-caption` | `12.5px` | `500` | `1.52` | `+0.015em` | `64ch` | 时间戳 / 提示语 / 表头 / 侧栏副标题 |
| **Micro** | `.m-type-micro` | `11px` | `700` | `1.35` | `+0.06em` | `24ch` | 大写英文眉标 / `Beta` 徽标 / 模块编号 |

### 1.3 中文排版 5 条硬红线（违者一票否决）
1. **防孤字折行**：所有 `h1–h4` 必须 `text-wrap: balance`；所有中文正文必须 `text-wrap: pretty; line-break: strict; max-width: 62ch`，杜绝“看更多更/新”“技术团队回/复”这类末尾孤字。
2. **严禁标题与正文混在同一个 `<p>` 里**：绝对禁止 `<p>首页与动态  「自由创作」更名为...</p>` 这种“两空格隔开 + 同字重同灰色”的程序员裸排。条目标题必须独立元素 + `font-weight: 700` + `var(--m-fg-primary)`。
3. **正文行高下限**：中文 14px 正文行高固定 **`1.68`**（绝不允许 `< 1.5`），字间距 **`+0.01em`**。
4. **中英/数字混排与等宽数字**：中英文、数字之间保留 1 个半角空格（如 `最多 10 张，每张不超过 5 MB`）；积分、价格、版本号、表格数值必须加 `.m-tnum`（`font-variant-numeric: tabular-nums`）。
5. **界面功能词高亮**：公告/帮助文案中提到的界面按钮或菜单词（如 `「换一批」`、`「下载全部版本」`）使用 `.m-ui-ref` 轻紫底色胶囊包裹（`announcement-content.js` 已自动处理）。

---

## 2. 色彩系统与对比度红线（凝光紫橙 × 夜墨紫橙双模式）

- **严禁裸色**：业务代码内**严禁**出现 `#fff`、`#ffffff`、`#000`、`#000000`、`#333`、`#666`、`#999`、`#ccc`。
- **只用语义变量**：
  - 画布/卡片/浮层：`var(--m-bg-canvas)` / `var(--m-bg-panel)` / `var(--m-bg-elevated)` / `var(--m-glass-strong)`
  - 三级文字：`var(--m-fg-primary)`（主文 ≥ 15:1）/ `var(--m-fg-secondary)`（正文 ≥ 8:1）/ `var(--m-fg-muted)`（弱提示 ≥ 5.8:1）
  - 边框：`var(--m-border)`（常态细线）/ `var(--m-border-strong)`（悬浮暖橙高光线）
  - 行动主色：单屏**唯一**主按钮使用落日渐变橙 `var(--m-cta-orange-bg)` + 深咖字 `var(--m-cta-orange-fg)`；次主按钮使用紫晶 `var(--m-cta-bg)`。
- **六色语义角色（杜绝一色到底）**：
  - `is-violet`（01 AI 电商视觉） / `is-orange`（02 AI 短视频带货） / `is-berry`（03 AI 颜值变现 / 警示） / `is-gold`（04 AI 短剧带货 Beta / 计费） / `is-teal`（资产 / 成功态） / `is-slate`（系统后台 / 中性配置）。

---

## 3. 间距、同心圆角与动效

- **间距**：全部取 **4px 整数倍**（`--m-space-1: 4px` 到 `--m-space-16: 64px`），Bento 网格间距固定 **`16px`**（`--m-space-4`）。
- **同心圆角（严禁随意写 3px / 5px / 7px / 19px）**：
  - 微代码标签 `8px` (`--m-r-xs`) · 输入框 `12px–14px` (`--m-r-sm` / `--m-radius-input`) · 日志行/内卡 `16px` (`--m-r-md`) · 标准卡片 `22px` (`--m-r-lg`) · 大面板 `28px` (`--m-r-xl`) · 按钮与胶囊 `9999px` (`--m-r-pill`)。
- **动效**：按压反馈 `90ms`（`scale(0.968)`），展开弹动 `380ms cubic-bezier(0.22, 1.25, 0.36, 1)`，严禁 `transition: all`，必须遵守 `prefers-reduced-motion: reduce`。

---

## 4. 高频页面标准 HTML 模板（程序员 & AI 直接复制套用）

### 4.1 更新日志 / 产品公告（取代一切裸排段落）
```html
<ul class="m-changelog-feed">
  <li class="m-changelog-item">
    <div class="m-cl-head">
      <strong class="m-cl-title">视频打包下载</strong>
      <span class="m-pill is-teal">下载预览</span>
    </div>
    <p class="m-cl-desc">
      多选视频可打包下载各自选中的版本。单个节点还可<span class="m-ui-ref">「下载全部版本」</span>。
    </p>
  </li>
</ul>
```
> 若数据源为后台纯文本，直接调用 `window.renderAnnouncementContent(rawText)`，即使文本只有“标题 + 两空格 + 正文”，也会自动转成上述标准结构。

### 4.2 设置项 / 参数说明（Key-Value 列表）
```html
<dl class="m-kv-list">
  <div class="m-kv-row">
    <dt>截图附件限制</dt>
    <dd class="m-tnum">单条反馈最多 10 张截图，每张不超过 5 MB，支持直接粘贴。</dd>
  </div>
</dl>
```

### 4.3 数据表格
```html
<div class="m-table-wrap">
  <table class="m-table">
    <thead><tr><th>任务编号</th><th>板块</th><th>状态</th><th>积分</th></tr></thead>
    <tbody>
      <tr>
        <td><strong>#MD-01</strong></td>
        <td>AI 电商视觉（批量出图）</td>
        <td><span class="m-pill is-teal">已完成</span></td>
        <td class="m-tnum"><strong>24</strong> 积分</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 4.4 标准按钮组（一屏最多 1 个 `.is-primary`）
```html
<button type="button" class="m-btn is-primary">提交生成</button>
<button type="button" class="m-btn is-secondary">保存草稿</button>
<button type="button" class="m-btn is-danger">停止任务</button>
```

---

## 5. 交付前强制自动门禁（PR / AI 必跑）

```bash
node scripts/check_miraduo_vi.mjs <你新增或修改的 HTML / CSS 文件>
```

门禁返回退出码 `0`（零 ERROR）后方可合并或交付；完整可视化规范见在线页面 `/design-system`。
