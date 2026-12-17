# miravi · Miraduo Web VI & Design System (v2.5 · ColorOS 17 紫橙凝光全站一致版)

**Miraduo 第二套正式网页 VI 标准与研发直合交付包**——融合 **原版紫晶 × 落日渐变橙补色**、**ColorOS 17 流体云与凝光毛玻璃**、**Pika Art 10 Part 首页架构**、**四大正式对外业务板块** 以及 **工程师/AI 通用网页端 VI 硬标准与自动质检门禁**。

---

## 一、核心亮点

1. **四大正式对外业务板块全站收编**
   - `01 · AI 电商视觉（批量出图）` — 紫晶徽标 · Seedream 5.5 锁人脸、平铺/人台拟合、14 类目组图 & 12 类商业海报
   - `02 · AI 短视频带货（制片中心）` — 落日橙徽标 · 穿搭换衣 / 爆款复刻（57 套动作）/ 智能口播（含美妆信息流）三合一
   - `03 · AI 颜值变现（惊艳 Agent）` — 莓粉徽标 · 一键九宫格大片 / 颜值转场与氛围感复刻
   - `04 · AI 短剧带货（微短剧工坊 · Beta）` — 暖金徽标 + `Beta` 标杆展厅 · 影视级定制短剧与品牌软植
2. **双模式与多色分级侧边栏**
   - 完整支持浅色 **`凝光紫橙`** 与深色 **`夜墨紫橙`** 一键无闪烁切换，**22/22 组色彩对比度全部通过 WCAG 2.2 AA+**。
   - 左侧栏四大板块与管理区拥有独立彩色圆角微图标、全场唯一落日橙激活胶囊与透明次级计费项，彻底解决同色紫色平铺问题。
3. **网页端全量字体 / 字间距 / 中文排版标准（防“裸排文档”）**
   - 锁定 4 组字体栈（Archivo / Alimama ShuHeiTi / PingFang SC / SF Mono）与 **9 级字号 / 字重 / 行高 / 字间距 / 最大行宽（62ch）**。
   - 公告解析器 `announcement-content.js` 自动把纯文本“标题 + 两空格 + 正文”渲染为带分类胶囊、功能词高亮（`「…」`）与 `text-wrap: pretty` 防孤字的标准毛玻璃卡片。
4. **工程师 & AI 编程硬规则 + 自动拦截门禁**
   - 根目录内置 [MIRADUO_UI_RULES.md](./MIRADUO_UI_RULES.md) 与 [design-model.yaml](./design-model.yaml)，可直接接入 `CLAUDE.md` / `.cursorrules` / `AGENTS.md` / Antigravity 规则。
   - 配套命令行门禁 `overlay/scripts/check_miraduo_vi.mjs` 自动拦截裸色（`#fff/#000/#666`）、裸排段落、紧行距与非标圆角。

---

## 二、研发 1 分钟合入 `ark-workflow-agent`

```bash
git clone https://github.com/lipaliu/miravi.git
cd miravi
./install_to_repo.sh /path/to/ark-workflow-agent
```

脚本会自动：
1. 将目标仓库中被覆盖的原有文件备份至 `.vi-backup-<时间戳>/`（随时无损回滚）；
2. 将 `overlay/` 下 27 个真实文件按 1:1 路径合入目标仓库（全站 34 个模板统一接管，彻底覆盖旧版 `production.html`、`/viral-library`、`/assets`、`/announcements` 等硬编码白底；自动挂载 `/design-system` 公开路由；原站通知铃铛与用户/公告/反馈后台入口 100% 保留）；
3. 自动运行 `check_miraduo_vi.mjs` 与 `check_v2_audit.py` 输出验收报告。

详细合并步骤与可选 `/design-system` FastAPI 4 行路由见 [README_合并指南.md](./README_合并指南.md)；逐行改动审阅见 [miraduo-v2-coloros17-vi.patch](./miraduo-v2-coloros17-vi.patch)。

---

## 三、仓库目录结构

```text
miravi/
├── README.md                         # 项目总览与一键合入入口
├── README_合并指南.md                 # 详细研发合入与 3 分钟验收清单
├── MIRADUO_UI_RULES.md               # 程序员 & AI 编程工具（Claude/Cursor/Codex）UI 红线手册
├── design-model.yaml                 # 机器可读网页 VI 设计系统锁文件
├── install_to_repo.sh                # 一键备份 + 安全合入 + 门禁校验脚本
├── miraduo-v2-coloros17-vi.patch     # 与原版仓库的统一 Diff 补丁
└── overlay/                          # 与 ark-workflow-agent 1:1 对应的 27 个标准文件
    ├── MIRADUO_UI_RULES.md
    ├── design-model.yaml
    ├── scripts/
    │   ├── check_miraduo_vi.mjs      # 自动化 UI 质检门禁
    │   └── check_v2_audit.py         # 22/22 WCAG 对比度与媒体路径检查
    └── app/
        ├── static/
        │   ├── announcement-content.js
        │   ├── login.js
        │   └── miraduo/v2/
        │       ├── palette.css
        │       ├── miraduo-vi.css
        │       ├── design-system.css
        │       ├── design-system-portal.css
        │       ├── workspace-coloros17-all.css
        │       ├── site.css
        │       ├── pika-coloros17.css
        │       ├── pika-coloros17.js
        │       ├── appearance.js
        │       ├── tokens.json
        │       └── media/            # 6 张公开商业样片（纯 /static/ 路径，零鉴权拦截 404）
        └── templates/
            ├── miraduo_brand_head.html
            ├── login.html
            ├── free_creation.html
            ├── workspace_sidebar.html
            └── design_system.html    # 在线交互式 VI 规范总览站（含更新页 1:1 重做对比）
```
