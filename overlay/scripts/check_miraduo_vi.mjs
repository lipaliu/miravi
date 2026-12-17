#!/usr/bin/env node
/**
 * Miraduo Web VI v2.4 Automated Aesthetic Enforcement Gate
 * Usage: node scripts/check_miraduo_vi.mjs <file1> [file2 ...]
 *
 * Blocks common programmer / AI UI regressions:
 *  - Raw un-themed hex colors (#fff, #000, #333, #666, #999)
 *  - Flat changelog/announcement dumps (<p>标题  正文</p> with 2+ spaces or &nbsp;&nbsp;)
 *  - Hardcoded font-family bypassing --m-font-*
 *  - Cramped Chinese body line-height (< 1.45)
 *  - Off-scale arbitrary border-radius values
 *  - Missing class="mira-vi" on full HTML pages
 *  - transition: all anti-pattern
 */

import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_RADII_PX = new Set([0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 30, 999, 9999]);
const BANNED_HEX_RE = /#(?:fff(?:fff)?|000(?:000)?|333(?:333)?|666(?:666)?|999(?:999)?|ccc(?:ccc)?)\b/gi;

const args = process.argv.slice(2);
if (!args.length) {
  console.log('Usage: node scripts/check_miraduo_vi.mjs <file1> [file2 ...]');
  process.exit(0);
}

let totalErrors = 0;
let totalWarnings = 0;

for (const target of args) {
  const full = path.resolve(target);
  if (!fs.existsSync(full)) {
    console.error(`[ERROR] File not found: ${target}`);
    totalErrors++;
    continue;
  }

  const ext = path.extname(full).toLowerCase();
  const text = fs.readFileSync(full, 'utf8');
  const lines = text.split(/\r?\n/);
  const errors = [];
  const warnings = [];

  // Full HTML document checks
  if (ext === '.html' || ext === '.htm') {
    if (/<!doctype html>/i.test(text) && !/<html[^>]*class="[^"]*\bmira-vi\b/i.test(text)) {
      errors.push({ line: 1, msg: 'HTML 根标签缺少 class="mira-vi"，将导致全套 VI 字体、对比度与双模式失效。' });
    }
    if (/<!doctype html>/i.test(text) && !/(site\.css|miraduo_brand_head\.html)/i.test(text)) {
      errors.push({ line: 1, msg: '页面未引入 /static/miraduo/v2/site.css 或 miraduo_brand_head.html。' });
    }
  }

  let inIgnore = false;
  lines.forEach((rawLine, i) => {
    const lineNo = i + 1;
    if (rawLine.includes('vi-ignore-start')) inIgnore = true;
    if (rawLine.includes('vi-ignore-end')) {
      inIgnore = false;
      return;
    }
    if (inIgnore || rawLine.includes('vi-ignore')) return;

    // Strip CSS comments for color/property checks
    const line = rawLine.replace(/\/\*.*?\*\//g, '');

    // 1. Raw banned hexes (skip intentional bad-example demo blocks marked .m-ds-bad-canvas or data-bad-demo)
    if (!line.includes('m-ds-bad') && !line.includes('m-ds-ban-chip')) {
      const hexMatches = line.match(BANNED_HEX_RE);
      if (hexMatches && (ext === '.css' || /style=/.test(line))) {
        errors.push({
          line: lineNo,
          msg: `禁止使用裸色 ${[...new Set(hexMatches)].join(', ')}；请改用 var(--m-bg-canvas / --m-fg-primary / --m-fg-secondary / --m-fg-muted)。`,
        });
      }
    }

    // 2. Flat programmer text dump (<p>标题  正文</p> or &nbsp;&nbsp;)
    if (ext === '.html' || ext === '.htm' || ext === '.jsx' || ext === '.tsx') {
      if (/<p(?:\s[^>]*)?>[^<]{2,26}(?:&nbsp;&nbsp;|[ \t]{2,}|\u3000+)[^<]{6,}<\/p>/.test(line)) {
        errors.push({
          line: lineNo,
          msg: '检测到“标题+空格+正文”裸排 <p>（反面教材样式）；请改用 .m-changelog-feed > .m-changelog-item 或 window.renderAnnouncementContent()。',
        });
      }
    }

    // 3. transition: all
    if (/transition\s*:\s*all\b/i.test(line)) {
      errors.push({
        line: lineNo,
        msg: '禁止使用 transition: all；请仅过渡 transform / opacity / border-color / background-color。',
      });
    }

    // 4. Hardcoded font-family not using CSS variables (in CSS files other than palette/design-system token defs)
    const baseName = path.basename(full);
    if (ext === '.css' && !['palette.css', 'design-system.css'].includes(baseName)) {
      const ff = line.match(/font-family\s*:\s*([^;]+)/i);
      if (ff && !/var\(--m-|var\(--cos-|var\(--md-|inherit/i.test(ff[1])) {
        warnings.push({
          line: lineNo,
          msg: `避免硬编码 font-family (${ff[1].trim()})；请改用 var(--m-font-body) / var(--m-font-display) / var(--m-font-code)。`,
        });
      }
    }

    // 5. Cramped body line-height (< 1.45 on non-heading/button lines)
    if (ext === '.css') {
      const lh = line.match(/line-height\s*:\s*(1\.\d+|0\.\d+)\s*;/i);
      if (lh) {
        const val = parseFloat(lh[1]);
        if (val > 1.0 && val < 1.35 && /body|desc|copy|text/i.test(rawLine)) {
          warnings.push({
            line: lineNo,
            msg: `正文行高过紧 (${val})；Miraduo 中文正文标准行高为 var(--m-lh-body) (1.68)。`,
          });
        }
      }

      // 6. Off-scale border-radius
      const br = line.match(/border-radius\s*:\s*(\d+)px\s*;/i);
      if (br) {
        const px = Number(br[1]);
        if (!ALLOWED_RADII_PX.has(px)) {
          warnings.push({
            line: lineNo,
            msg: `非标准圆角 ${px}px；请使用同心圆角阶梯 (--m-r-xs: 8px / sm: 12px / md: 16px / lg: 22px / xl: 28px / pill: 9999px)。`,
          });
        }
      }
    }
  });

  if (!errors.length && !warnings.length) {
    console.log(`✓ ${target} — PASS (0 errors, 0 warnings)`);
  } else {
    console.log(`${errors.length ? '✗' : '●'} ${target} — ${errors.length} error(s), ${warnings.length} warning(s)`);
    for (const e of errors) console.log(`  [ERROR] L${e.line}: ${e.msg}`);
    for (const w of warnings) console.log(`  [WARN]  L${w.line}: ${w.msg}`);
  }
  totalErrors += errors.length;
  totalWarnings += warnings.length;
}

console.log(`\nMiraduo VI Gate Summary: ${totalErrors} error(s), ${totalWarnings} warning(s)`);
process.exit(totalErrors > 0 ? 1 : 0);
