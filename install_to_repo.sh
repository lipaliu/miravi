#!/usr/bin/env bash
set -euo pipefail

if [ "${1:-}" = "" ]; then
  echo "用法: ./install_to_repo.sh /path/to/ark-workflow-agent"
  exit 1
fi

KIT_DIR="$(cd "$(dirname "$0")" && pwd)"
OVERLAY_DIR="$KIT_DIR/overlay"
TARGET_REPO="$(cd "$1" && pwd)"

if [ ! -d "$TARGET_REPO/app/templates" ] || [ ! -d "$TARGET_REPO/app/static" ]; then
  echo "[ERROR] 目标路径似乎不是 ark-workflow-agent 仓库（未找到 app/templates 或 app/static）: $TARGET_REPO"
  exit 1
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP_DIR="$TARGET_REPO/.vi-backup-$STAMP"
mkdir -p "$BACKUP_DIR"

echo "==> 1/4 备份将被修改的原仓库文件至: $BACKUP_DIR"
(
  cd "$OVERLAY_DIR"
  find . -type f | while IFS= read -r rel; do
    clean="${rel#./}"
    if [ -f "$TARGET_REPO/$clean" ]; then
      mkdir -p "$BACKUP_DIR/$(dirname "$clean")"
      cp -p "$TARGET_REPO/$clean" "$BACKUP_DIR/$clean"
    fi
  done
)
for pyf in app/main.py app/access_control.py; do
  if [ -f "$TARGET_REPO/$pyf" ]; then
    mkdir -p "$BACKUP_DIR/$(dirname "$pyf")"
    cp -p "$TARGET_REPO/$pyf" "$BACKUP_DIR/$pyf"
  fi
done

echo "==> 2/4 合入 Miraduo v2.5 ColorOS 17 紫橙凝光全站 VI 标准包至: $TARGET_REPO"
cp -R "$OVERLAY_DIR/." "$TARGET_REPO/"

echo "==> 3/4 幂等挂载 /design-system 在线 VI 规范站路由与访问白名单..."
if command -v python3 >/dev/null 2>&1; then
  TARGET_REPO="$TARGET_REPO" python3 - <<'PY'
import os
from pathlib import Path

repo = Path(os.environ["TARGET_REPO"])

main_py = repo / "app" / "main.py"
if main_py.is_file():
    src = main_py.read_text(encoding="utf-8")
    if "'/design-system'" not in src and '"/design-system"' not in src:
        anchor = '@app.get("/studio", response_class=HTMLResponse)'
        route = (
            '@app.get("/design-system", response_class=HTMLResponse)\n'
            'async def miraduo_design_system(request: Request):\n'
            '    return templates.TemplateResponse(request=request, name="design_system.html", context={})\n\n\n'
        )
        if anchor in src:
            main_py.write_text(src.replace(anchor, route + anchor, 1), encoding="utf-8")
            print("  ✓ 已在 app/main.py 自动注册 GET /design-system")
        else:
            print("  ! 未找到默认锚点，请按 README_合并指南.md 手动在 app/main.py 添加 3 行 /design-system 路由")
    else:
        print("  ✓ app/main.py 已包含 /design-system 路由，跳过")

acl_py = repo / "app" / "access_control.py"
if acl_py.is_file():
    src = acl_py.read_text(encoding="utf-8")
    if "'/design-system'" not in src and '"/design-system"' not in src:
        anchor = "'/login','/register'"
        if anchor in src:
            acl_py.write_text(src.replace(anchor, "'/login','/register','/design-system'", 1), encoding="utf-8")
            print("  ✓ 已在 app/access_control.py 放行公开访问 /design-system")
        else:
            print("  ! 未找到默认锚点，请在 app/access_control.py 的 public_request 中加入 '/design-system'")
    else:
        print("  ✓ app/access_control.py 已放行 /design-system，跳过")
PY
fi

echo "==> 4/4 执行自动质检与对比度门禁校验..."
if command -v node >/dev/null 2>&1; then
  node "$TARGET_REPO/scripts/check_miraduo_vi.mjs" \
    "$TARGET_REPO/app/static/miraduo/v2/design-system.css" \
    "$TARGET_REPO/app/static/miraduo/v2/design-system-portal.css" \
    "$TARGET_REPO/app/static/miraduo/v2/workspace-coloros17-all.css" \
    "$TARGET_REPO/app/templates/design_system.html" \
    "$TARGET_REPO/app/templates/login.html" \
    "$TARGET_REPO/app/templates/free_creation.html" \
    "$TARGET_REPO/app/templates/workspace_sidebar.html"
else
  echo "[WARN] 未检测到 node，跳过 check_miraduo_vi.mjs（CI 环境可运行）"
fi

if command -v python3 >/dev/null 2>&1; then
  python3 "$TARGET_REPO/scripts/check_v2_audit.py"
fi

echo ""
echo "✅ Miraduo v2.5 ColorOS 17 全站 VI 合入完成！原文件已完整备份在: $BACKUP_DIR"
echo "👉 重启 FastAPI 服务后强制刷新浏览器（Cmd+Shift+R），访问 /login、/、/free-creation、/viral-library、/announcements、/design-system 即可看到完全一致的紫橙凝光双模式效果。"
