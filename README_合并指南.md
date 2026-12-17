# Miraduo 第二套 VI（ColorOS 17 紫橙凝光 × Pika Art × 四大正式板块）研发直合交付包

> **目标仓库**：`ark-workflow-agent`
> **版本**：`v2.5-coloros17-universal-parity`
> **核心保证**：**全站 34 个模板 100% 统一 ColorOS 17 紫橙凝光双模式**（彻底覆盖旧版 `production.html`、`viral_library.html`、`asset_library.html`、`announcements.html`、`usage.html` 等硬编码白底），未登录首页零鉴权拦截 404，原站通知铃铛与后台用户/公告/反馈入口 100% 保留。

---

## 一、交付包结构一览

```text
miraduo-v2-coloros17-vi-kit/
├── README_合并指南.md                 # 本说明文档
├── install_to_repo.sh                # 一键安全合入脚本（含自动备份 + 合并 + VI 门禁验收）
├── miraduo-v2-coloros17-vi.patch     # 与原版 ark-workflow-agent 的完整文本 Diff（供 Code Review）
└── overlay/                          # 与 ark-workflow-agent 目录 1:1 对应的全量真实文件（零符号链接）
    ├── MIRADUO_UI_RULES.md           # 给研发 & AI 编程工具（Claude Code / Cursor / Codex）的硬规则
    ├── design-model.yaml             # 机器可读网页 VI 锁文件（字体/字间距/色板/圆角/动效）
    ├── scripts/
    │   ├── check_miraduo_vi.mjs      # 自动化 UI 质检门禁（拦截裸色/裸排更新页/紧行距/非标圆角）
    │   └── check_v2_audit.py         # 22 组 WCAG 2.2 AA+ 对比度 & 媒体完整性自检
    └── app/
        ├── static/
        │   ├── announcement-content.js        # 公告/更新日志“标题+两空格+正文”纯文本自动美化引擎
        │   ├── login.js                       # 防登录跳转死循环修复
        │   └── miraduo/v2/
        │       ├── palette.css                # 凝光紫橙（浅）/ 夜墨紫橙（深）+ 6 色模块角色 Token
        │       ├── miraduo-vi.css             # 基础语义组件样式
        │       ├── design-system.css          # 9 级网页字体/行高/字间距/62ch行宽/全套 .m-* 组件
        │       ├── design-system-portal.css   # 在线 VI 规范站样式
        │       ├── workspace-coloros17-all.css # 全站 34 页统一 ColorOS 17 紫橙毛玻璃覆盖层（接管 /、/viral-library、/assets、/announcements 等）
        │       ├── site.css                   # 工作台外壳 + 左侧栏多色分级微图标 + 唯一橙色激活胶囊
        │       ├── pika-coloros17.css         # 官网 10 Part × ColorOS 17 流体云与 6 大动效
        │       ├── pika-coloros17.js          # 四大正式板块交互、流体云卡片、全站自动流光底景与主题按钮注入
        │       ├── appearance.js              # 浅/深双模式持久化切换器 + 流体云轻提示
        │       ├── tokens.json                # 全量设计 Token（含 9 级字阶与 22 组对比度审计）
        │       └── media/                     # 6 张自包含商业样片（100% 公开 /static 路径，零鉴权拦截 404）
        └── templates/
            ├── miraduo_brand_head.html        # 全站统一 VI 资源头引用
            ├── login.html                     # 官网首页（严格锁定四大正式对外板块）
            ├── free_creation.html             # 创作工作台（四大板块切换 + 动态子 Tab + 流体云）
            ├── workspace_sidebar.html         # 多色分级侧边栏（保留原站铃铛与后台管理入口）
            └── design_system.html             # 在线可交互 VI 规范总览站（含 13 条更新页 1:1 重做对比）
```

---

## 二、研发 1 分钟合入方式（二选一）

### 方式 A（推荐）：一键安全合入脚本（自动备份 + 合入 + 验收）

在终端中执行（把 `/path/to/ark-workflow-agent` 替换为你本机仓库路径）：

```bash
chmod +x ./install_to_repo.sh
./install_to_repo.sh /path/to/ark-workflow-agent
```

脚本会自动完成：
1. 校验目标目录确实是 `ark-workflow-agent`（检测 `app/main.py` 与 `app/templates/`）；
2. 将被覆盖的 10 个原文件完整备份到 `<目标仓库>/.vi-backup-<时间戳>/`，随时可无损回滚；
3. 将 `overlay/` 下全部 27 个真实文件按相对路径原样合入目标仓库，并自动幂等挂载 `/design-system` 路由与公开访问白名单；
4. 自动执行 `node scripts/check_miraduo_vi.mjs` 与 `python3 scripts/check_v2_audit.py` 输出验收结果。

### 方式 B：手动复制覆盖（零脚本依赖）

```bash
cp -R ./overlay/. /path/to/ark-workflow-agent/
```

> 如需在提交 PR 前逐行评审文本改动，直接查看同目录的 `miraduo-v2-coloros17-vi.patch`。

---

## 三、可选增强：在 FastAPI 开放 `/design-system` 在线 VI 规范站（4 行代码）

如果希望团队和设计师直接通过线上域名访问 `/design-system`（查看字体/字间距/色板与更新页 1:1 对比），在 `app/main.py` 中任意 `@app.get(...)` 附近追加以下 4 行即可：

```python
@app.get('/design-system', response_class=HTMLResponse)
def miraduo_design_system(request: Request):
    return templates.TemplateResponse(request=request, name='design_system.html', context={})
```

> 如暂不需要公开该规范页，跳过此步完全不影响官网 `/`、工作台 `/free-creation` 及全站 VI 样式生效。

---

## 四、合入后的必验清单（3 分钟验收）

1. **官网首页（`/login` 或未登录 `/`）**：
   - 顶栏展示四大正式对外板块：`AI 电商视觉`、`AI 短视频带货`、`AI 颜值变现`、`AI 短剧带货`（含 Mega-Menu 下拉与左侧 ColorOS 17 `流体云` 实时切换卡）；
   - 右上角支持 `凝光紫橙`（浅色）↔ `夜墨紫橙`（深色）一键切换，全页零 404 图片、零控制台报错。
2. **工作台（`/free-creation`）**：
   - 左侧栏四大模块拥有独立彩色微图标（紫晶 / 落日橙 / 莓粉 / 暖金+`Beta`），全侧边栏任意时刻仅 **1 个** 落日橙渐变激活胶囊；
   - 展开 `积分与计费` 后次级链接保持透明文字态，不再一片紫色实心胶囊；
   - 点击 `AI 短视频带货` 自动出现 3 个子 Tab：`① 穿搭换衣`、`② 爆款复刻（57套动作）`、`③ 智能口播（含美妆信息流）`；
   - 原站登录态、计费积分徽标、通知铃铛与后台配置/用户/公告/反馈入口均正常可用。
3. **公告 / 更新日志页（`/announcements`）**：
   - 即使后台粘贴纯文本“标题 + 两空格 + 正文”，页面也会自动渲染为带加粗主标题、自动分类胶囊、功能词高亮（`「…」`）与 `1.68` 行高 / `62ch` 行宽的标准卡片。
4. **后续团队 & AI 协作防退化**：
   - 将仓库根目录新合入的 `MIRADUO_UI_RULES.md` 引用进 `AGENTS.md` / `CLAUDE.md` / Cursor Rules；
   - 每次新增页面或样式提 PR 前执行：
     ```bash
     node scripts/check_miraduo_vi.mjs app/templates/<新页面>.html app/static/<新样式>.css
     ```
     退出码为 `0` 即符合 Miraduo 网页 VI 标准。

---

## 五、如何无损回滚

若需回退，只需将合入时自动生成的 `.vi-backup-<时间戳>/` 内文件覆盖回仓库，或直接执行 `git checkout -- app/ MIRADUO_UI_RULES.md design-model.yaml scripts/` 即可。
