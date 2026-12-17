# miravi · Miraduo Web VI & Design System (v2.6 · 全站统一版)

**Miraduo 网页端 VI 标准与研发直合交付包**——融合 **紫晶 × 落日渐变橙补色体系**、**通透毛玻璃层次与灵动交互微动效**、**极简首屏滚动大字**、**四大业务板块 2×2 独立工作流矩阵** 以及 **工程师 / AI 通用网页端 VI 硬标准与自动质检门禁**。

---

## 一、核心亮点

1. **四大业务板块 & 2×2 独立工作流架构**
   - `AI电商图片` — 锁脸商拍 / 平铺人台上身 / 14 类目详情组图 / 12 类商业海报（2×2 独立工作流）
   - `AI短视频带货` — **服装换衣爆款** / **口播视频** / **爆款复刻（57 套动作）** / **直播间**（2×2 独立工作流，每卡写清三步流程，点击进入专属工作流并可直达原版专业表单）
   - `AI颜值变现` — 一键九宫格 / 颜值转场
   - `AI微短剧带货` — 标杆短剧展厅 / 定制短剧分镜
2. **极简电影感首屏与动态滚动主标题**
   - 顶栏仅保留无框无发光的纯净 `miraduo` 标志与右侧 `浅色模式 / 深色模式`、`登录`、`免费体验`。
   - 首屏大字上下丝滑滚动轮播 5 条商业钩子，衔接 `来/用 Miraduo` 与 `以变现为目标的AI内容智能体`，无底部模型堆砌条、无营销角标。
3. **默认跟随系统的浅 / 深双模式 & 统一字体标准**
   - 默认跟随操作系统自动切换 `浅色模式` 与 `深色模式`（支持一键手动切换），**22/22 组色彩对比度全部通过 WCAG 2.2 AA+**。
   - 全站中文统一采用一致的无衬线字体族（`PingFang SC` + 英文/数字 `Archivo`），消除粗细字形割裂与低对比弱字；配套紫橙通透版 `favicon.svg` 与丝滑品牌 `m` 跟随光标。
4. **工程师 & AI 编程硬规则 + 自动拦截门禁**
   - 根目录内置 [MIRADUO_UI_RULES.md](./MIRADUO_UI_RULES.md) 与 [design-model.yaml](./design-model.yaml)，可直接接入 `CLAUDE.md` / `.cursorrules` / `AGENTS.md`。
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
2. 将 `overlay/` 下 28 个真实文件按 1:1 路径合入目标仓库（全站 34 个模板统一接管，彻底覆盖旧版 `production.html`、`/viral-library`、`/assets`、`/announcements` 等硬编码白底；自动挂载 `/design-system` 公开路由；原站通知铃铛与用户/公告/反馈后台入口 100% 保留）；
3. 自动运行 `check_miraduo_vi.mjs` 与 `check_v2_audit.py` 输出验收报告。

详细合并步骤见 [README_合并指南.md](./README_合并指南.md)；逐行改动审阅见 [miraduo-v2-coloros17-vi.patch](./miraduo-v2-coloros17-vi.patch)。

---

## 三、仓库目录结构

```text
miravi/
├── README.md                         # 项目总览与一键合入入口
├── README_合并指南.md                 # 详细研发合入与 3 分钟验收清单
├── MIRADUO_UI_RULES.md               # 程序员 & AI 编程工具 UI 红线手册
├── design-model.yaml                 # 机器可读网页 VI 设计系统锁文件
├── install_to_repo.sh                # 一键备份 + 安全合入 + 门禁校验脚本
├── miraduo-v2-coloros17-vi.patch     # 与原版仓库的统一 Diff 补丁
└── overlay/                          # 与 ark-workflow-agent 1:1 对应的 28 个标准文件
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
        │       ├── favicon.svg       # 紫橙通透版品牌 m 标签页图标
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
