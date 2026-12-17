# Miraduo 网页 VI 标准与 2×2 独立工作流交付包（v2.6）

> **目标仓库**：`ark-workflow-agent`
> **版本**：`v2.6-2x2-workflows-unified`
> **核心保证**：**全站 34 个模板 100% 统一浅/深双模式毛玻璃体系**（彻底覆盖旧版 `production.html`、`viral_library.html`、`asset_library.html`、`announcements.html`、`usage.html` 等硬编码白底），未登录首页零鉴权拦截 404，原站通知铃铛与后台用户/公告/反馈入口 100% 保留。

---

## 一、交付包结构一览

```text
miraduo-v2-coloros17-vi-kit/
├── README.md                         # 项目总览
├── README_合并指南.md                 # 本说明文档
├── install_to_repo.sh                # 一键安全合入脚本（自动备份 + 合并 + 路由挂载 + VI 门禁验收）
├── miraduo-v2-coloros17-vi.patch     # 与原版 ark-workflow-agent 的完整文本 Diff（供 Code Review）
└── overlay/                          # 与 ark-workflow-agent 目录 1:1 对应的 28 个真实文件（零符号链接）
    ├── MIRADUO_UI_RULES.md           # 给研发 & AI 编程工具的 UI 硬规则
    ├── design-model.yaml             # 机器可读网页 VI 锁文件（字体/字间距/色板/圆角/动效）
    ├── scripts/
    │   ├── check_miraduo_vi.mjs      # 自动化 UI 质检门禁（拦截裸色/裸排更新页/紧行距/非标圆角）
    │   └── check_v2_audit.py         # 22 组 WCAG 2.2 AA+ 对比度 & 媒体完整性自检
    └── app/
        ├── static/
        │   ├── announcement-content.js        # 公告/更新日志“标题+两空格+正文”纯文本自动美化引擎
        │   ├── login.js                       # 防登录跳转死循环修复
        │   └── miraduo/v2/
        │       ├── favicon.svg                # 紫橙通透版品牌 m 标签页图标
        │       ├── palette.css                # 浅色/深色双模式 + 统一中文字体族 + 模块角色 Token
        │       ├── miraduo-vi.css             # 基础语义组件样式
        │       ├── design-system.css          # 9 级网页字体/行高/字间距/62ch行宽/全套 .m-* 组件
        │       ├── design-system-portal.css   # 在线 VI 规范站样式
        │       ├── workspace-coloros17-all.css # 全站 34 页统一毛玻璃覆盖层
        │       ├── site.css                   # 工作台外壳 + 多色分级侧边栏 + 紧凑分隔线近期记录区
        │       ├── pika-coloros17.css         # 官网滚动大字、2×2 独立工作流大厅、专属工作流页与品牌光标
        │       ├── pika-coloros17.js          # 四大业务板块 2×2 工作流路由、滚动大字与光标微动效
        │       ├── appearance.js              # 默认跟随系统的浅色/深色双模式切换器
        │       ├── tokens.json                # 全量设计 Token（含 9 级字阶与 22 组对比度审计）
        │       └── media/                     # 6 张自包含商业样片（100% 公开 /static 路径，零鉴权拦截 404）
        └── templates/
            ├── miraduo_brand_head.html        # 全站统一 VI 资源头引用
            ├── login.html                     # 极简首屏滚动大字官网首页
            ├── free_creation.html             # 工作台（2×2 独立工作流大厅 + 专属三步工作流视图）
            ├── workspace_sidebar.html         # 多色分级侧边栏（保留原站铃铛与后台管理入口）
            └── design_system.html             # 在线可交互 VI 规范总览站（含 13 条更新页 1:1 重做对比）
```

---

## 二、研发 1 分钟合入方式（二选一）

### 方式 A（推荐）：一键安全合入脚本（自动备份 + 合入 + 验收）

```bash
chmod +x ./install_to_repo.sh
./install_to_repo.sh /path/to/ark-workflow-agent
```

脚本会自动完成：
1. 校验目标目录确实是 `ark-workflow-agent`（检测 `app/templates/` 与 `app/static/`）；
2. 将被覆盖的原文件完整备份到 `<目标仓库>/.vi-backup-<时间戳>/`，随时无损回滚；
3. 将 `overlay/` 下全部 28 个真实文件按相对路径原样合入目标仓库，并自动幂等挂载 `/design-system` 路由与公开访问白名单；
4. 自动执行 `node scripts/check_miraduo_vi.mjs` 与 `python3 scripts/check_v2_audit.py` 输出验收结果。

### 方式 B：手动复制覆盖（零脚本依赖）

```bash
cp -R ./overlay/. /path/to/ark-workflow-agent/
```

---

## 三、合入后的必验清单（3 分钟验收）

1. **官网首页（`/login` 或未登录 `/`）**：
   - 顶栏仅左置无框纯净 `miraduo` 标志、右置 `浅色模式/深色模式`、`登录`、`免费体验`；
   - 首屏大字上下平滑轮播 5 条商业钩子，衔接 `来/用 Miraduo` 与 `以变现为目标的AI内容智能体`；
   - 浏览器标签页显示紫橙通透版 `m` 图标，全页零 404 图片、零控制台报错。
2. **工作台（`/free-creation`）**：
   - 左侧栏展示 `AI电商图片`、`AI短视频带货`、`AI颜值变现`、`AI微短剧带货` 与 `资产与主体`；顶栏仅显示当前模块名（无重复导航、无「自由创作」）；
   - 打开 `AI短视频带货` 展示等高 **2×2 四大独立工作流卡片**：`服装换衣爆款`、`口播视频`、`爆款复刻`、`直播间`，每卡明确说明三步流程；
   - 点击 `服装换衣爆款` 切入独立专属工作流视图（含三步操作槽、`← 返回 AI短视频带货` 与直达 `/production` 专业表单入口）；
   - 悬停卡片或按钮时呈现丝滑紫橙光环与 `m` 品牌跟随光标。
3. **公告 / 更新日志页（`/announcements`）**：
   - 纯文本“标题 + 两空格 + 正文”自动渲染为带加粗主标题、分类胶囊与功能词高亮的标准卡片。

---

## 四、无损回滚

将合入时自动生成的 `.vi-backup-<时间戳>/` 内文件覆盖回仓库，或直接执行 `git checkout -- app/ MIRADUO_UI_RULES.md design-model.yaml scripts/` 即可。
