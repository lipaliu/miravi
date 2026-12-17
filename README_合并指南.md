# Miraduo 网页 VI 标准与研发生产合入指南（v2.7）

> **目标仓库**：`ark-workflow-agent`
> **版本**：`v2.7-production-parity`
> **核心保证**：
> 1. **任何机器合入 100% 视觉一致**：4 份官方 VI `.woff2` 字体（`AlimamaShuHeiTi-Bold` / `Archivo-ExtraBold` / `Saira-Bold` / `Saira-SemiBold`）全部本地离线封装（零外网 CDN 依赖），全局最高优先级写死字体栈；全站 34 个模板统一浅/深双模式毛玻璃，未登录首页零 404/403。
> 2. **100% 保留线上已有功能代码与钩子**：`login.html`、`free_creation.html`、`workspace_sidebar.html` 原站所有 DOM ID 与 `data-*` 钩子 **0 缺失**；打开已有对话（`?conversation=`）、草稿（`?draft=`）、二次创作（`?remix=`）、画布（`?view=canvas`）或作品详情（`asset_detail`）时自动让位原版功能区；无限画布区域自动交还原生拖拽/框选光标。

---

## 一、双层解耦结构（方便按线上功能自由合入）

| 层级 | 包含文件 | 与线上业务代码冲突风险 | 说明 |
| --- | --- | --- | --- |
| **Layer A：纯 VI 视觉与离线字体层**（必合） | `overlay/app/static/miraduo/v2/`（含 `fonts/`、`media/`、`favicon.svg`、`palette.css`、`design-system.css`、`workspace-coloros17-all.css`、`site.css`、`pika-coloros17.css`、`appearance.js`、`tokens.json`）、`announcement-content.js`、`miraduo_brand_head.html` | **0 冲突** | 只要合入 Layer A，全站 34 个既有页面及你们线上新增的任意功能页面，都会自动继承完全一致的离线 VI 字体、紫橙毛玻璃双模式、品牌图标与卡片规范，绝不改任何业务逻辑。 |
| **Layer B：首页与 2×2 工作流壳层**（按需挂接线上路由） | `login.html`、`free_creation.html`、`workspace_sidebar.html`、`pika-coloros17.js`、`login.js`、`design_system.html` | 低（所有原站 ID 与 `data-*` 钩子 100% 保留） | 可直接全量覆盖；若线上已有新功能路由，只需在 `pika-coloros17.js` 的 `STUDIO_MODULES` 中修改对应卡片的 `nativeHref` 并把 `directNavigate: true` 打开，点击卡片即可直接跳转你们线上真实功能页。 |

---

## 二、研发 1 分钟合入方式

### 方式 A（推荐）：一键安全合入脚本（自动备份 + 全量合入 + 门禁自检）

```bash
git clone https://github.com/lipaliu/miravi.git
cd miravi
chmod +x ./install_to_repo.sh
./install_to_repo.sh /path/to/ark-workflow-agent
```

脚本会自动完成：
1. 将被覆盖的原文件完整备份至 `<目标仓库>/.vi-backup-<时间戳>/`，随时无损回滚；
2. 将 `overlay/` 下全部 **32 个真实文件**（含 4 份离线 VI 字体与 6 张公开商业样片）1:1 合入目标仓库，并幂等注册 `/design-system` 路由与公开访问白名单；
3. 自动运行 `check_miraduo_vi.mjs` 与 `check_v2_audit.py` 输出验收结果。

### 方式 B：线上已有大量业务改动时（零冲突只合 Layer A，再逐文件按需合 Layer B）

```bash
# 1) 先无脑合入 Layer A 纯 VI 与离线字体层（零业务冲突，全站立刻统一 VI）
cp -R ./overlay/app/static/miraduo /path/to/ark-workflow-agent/app/static/
cp ./overlay/app/static/announcement-content.js /path/to/ark-workflow-agent/app/static/
cp ./overlay/app/templates/miraduo_brand_head.html /path/to/ark-workflow-agent/app/templates/

# 2) 再对照 ./miraduo-v2-coloros17-vi.patch，按线上功能合并 login.html / workspace_sidebar.html / free_creation.html
```

---

## 三、如何把 2×2 工作流卡片直连线上真实功能页

打开 `app/static/miraduo/v2/pika-coloros17.js` 中的 `STUDIO_MODULES` 配置，每张卡片均预留 `nativeHref` 与 `directNavigate` 两个字段：

```js
{
  id: 'apparel-swap',
  label: '服装短视频爆款换装复刻',
  nativeHref: '/production',   // 指向你们线上真实功能路由（如 /production、/talking-workflow、/viral-library、/image-generate 等）
  directNavigate: true,        // 设为 true 后，点击该卡片将直接跳转到 nativeHref 对应线上功能页；设为 false 则在站内展开三步专属工作流视图
}
```

> 无论 `directNavigate` 是 `true` 还是 `false`，在访问 `/free-creation?conversation=...`、`?draft=...`、`?remix=...`、`?view=canvas` 或作品详情页时，脚本都会自动隐藏 2×2 卡片大厅并 **100% 原样放行原版会话与画布视图**。

---

## 四、合入后的必验清单（3 分钟验收）

1. **官网首页（`/` 或 `/login`）**：
   - 浏览器标签页显示紫橙通透版 `m` 图标；4 份本地 `.woff2` 字体全部 HTTP `200`；
   - 顶栏左置无框纯净 `miraduo` 标志，右置仅 `浅色模式/深色模式` 与 `登录`（无「免费体验」）；
   - 中间主标题呈现珠光渐变 5 句上下滚动大字 + **`用`** + **紫橙流光渐变官方 `miraduo` Logo** + **`以变现为目标的AI内容智能体`**；
   - 背景视频点开即自动播放，点击左右毛玻璃箭头（`‹` / `›`）丝滑无黑屏切换 6 条原片；桌面鼠标仅在官网首页变为紫橙 `m` 品牌标志，进入工作台与各后台页面后恢复系统原生鼠标；
   - 点击 `登录` 正常弹出原版手机号验证码 / 密码 / 微信登录弹窗。
2. **工作台（`/free-creation`）与线上既有路由**：
   - 左侧栏展示 `AI电商图片`、`AI短视频带货`、`AI颜值变现`、`AI微短剧带货`、`资产与主体`（原站通知铃铛、历史对话/画布、后台管理与计费菜单 100% 保留）；
   - 打开 `AI短视频带货` 展示等高 `520×280px` 的 **2×2 四大独立工作流卡片**（`服装短视频爆款换装复刻`、`口播视频`、`爆款复刻`、`直播间`），点击可进入独立三步工作流或直跳线上真实页面；
   - 打开已有对话（`?conversation=`）、画布（`?view=canvas`）、`/production`、`/viral-library`、`/assets`、`/announcements`、`/points#admin`、`/credits`、`/admin/billing` 均正常可用，深浅双模式无任何白底白字。
3. **后续防退化门禁**：
   - 将仓库根目录的 `MIRADUO_UI_RULES.md` 接入团队 `CLAUDE.md` / `.cursorrules` / `AGENTS.md`；
   - 每次新增页面提 PR 前执行：`node scripts/check_miraduo_vi.mjs <新增文件>`，退出码为 `0` 即合标。

---

## 五、无损回滚

将合入时自动生成的 `.vi-backup-<时间戳>/` 覆盖回仓库，或执行 `git checkout -- app/ MIRADUO_UI_RULES.md design-model.yaml scripts/` 即可瞬间还原。
