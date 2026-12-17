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

echo "==> 1/3 备份将被覆盖的现有文件至: $BACKUP_DIR"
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

echo "==> 2/3 合入 Miraduo ColorOS 17 第二套 VI 标准包至: $TARGET_REPO"
cp -R "$OVERLAY_DIR/." "$TARGET_REPO/"

echo "==> 3/3 执行自动质检与对比度门禁校验..."
if command -v node >/dev/null 2>&1; then
  node "$TARGET_REPO/scripts/check_miraduo_vi.mjs" \
    "$TARGET_REPO/app/static/miraduo/v2/design-system.css" \
    "$TARGET_REPO/app/static/miraduo/v2/design-system-portal.css" \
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
echo "✅ 合入完成！原文件已备份在: $BACKUP_DIR"
echo "👉 如需在 FastAPI 开放 /design-system 规范页，请按 README_合并指南.md 追加 4 行路由即可。"
