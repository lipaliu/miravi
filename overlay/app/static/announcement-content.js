/* finesse · register=product · A=amethyst-violet+gradient-orange · B=pingfang+archivo · C=m-changelog-feed · D=fluid-spring-micro · E=luminous-frosted-glass · SOUL=8 SPECTACLE=2 DENSITY=6 */
(() => {
  'use strict';

  const sectionHeading = /^(新增功能|体验优化|优化体验|问题修复|使用提示)[ \t]*(?:\n|$)/;
  const sectionBreak = /\n(?=(?:新增功能|体验优化|优化体验|问题修复|使用提示)[ \t]*(?:\n|$))/;
  const bullet = /^•[ \t]+/;
  const bulletBreak = /\n(?=•[ \t]+)/;
  // Detect raw programmer-pasted lines like "首页与动态  「自由创作」更名为「首页」..."
  const inlineSplit = /^([^\n。！？!?；;：:]{2,26})(?:[ \t]{2,}|\u3000+|\t+)([\s\S]+)$/;

  const CATEGORY_RULES = [
    { re: /反馈|昵称|登录|评价|结单|关联.*任务/, label: '账号反馈', tone: 'slate' },
    { re: /首页|动态|导航|侧边|入口/, label: '导航体验', tone: 'violet' },
    { re: /下载|打包|原图|预览|缩放/, label: '下载预览', tone: 'teal' },
    { re: /服装|筛选|积分|明细|资产/, label: '资产计费', tone: 'gold' },
    { re: /进度|排队|批次|Midjourney|Kling|模型|参考图|首尾帧|口播|复刻/, label: '创作能力', tone: 'orange' },
  ];

  function inferCategory(title, desc) {
    const t = String(title || '');
    for (const rule of CATEGORY_RULES) {
      if (rule.re.test(t)) return rule;
    }
    const sample = `${t} ${desc || ''}`;
    for (const rule of CATEGORY_RULES) {
      if (rule.re.test(sample)) return rule;
    }
    return { label: '版本更新', tone: 'violet' };
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  // Highlight 「...」 UI labels automatically using .m-ui-ref spans (safe DOM nodes, zero innerHTML XSS)
  function appendRichDescription(parent, text) {
    const p = element('p', '', 'm-cl-desc');
    const parts = String(text || '').split(/(「[^」]{1,24}」)/g);
    for (const part of parts) {
      if (!part) continue;
      if (part.startsWith('「') && part.endsWith('」')) {
        p.append(element('span', part, 'm-ui-ref'));
      } else {
        p.append(document.createTextNode(part));
      }
    }
    parent.append(p);
  }

  function appendEntry(parent, title, description) {
    const entry = element('li', '', 'announcement-entry m-changelog-item');
    const cat = inferCategory(title, description);
    entry.dataset.clCat = cat.label;

    const head = element('div', '', 'm-cl-head');
    head.append(element('strong', title, 'announcement-entry-title m-cl-title'));
    head.append(element('span', cat.label, `m-pill is-${cat.tone}`));
    entry.append(head);

    if (description) appendRichDescription(entry, description);
    parent.append(entry);
  }

  window.renderAnnouncementContent = function (text) {
    const body = element('div', '', 'announcement-copy');
    const content = String(text || '').replace(/\r\n?/g, '\n').trim();
    for (const block of content.split(sectionBreak)) {
      const heading = block.match(sectionHeading);
      const copy = (heading ? block.slice(heading[0].length) : block).trim();
      const section = heading ? element('section', '', 'announcement-copy-section m-changelog-group') : body;
      if (heading) section.append(element('h3', heading[1], 'announcement-section-label'));

      if (bullet.test(copy)) {
        const list = element('ul', '', 'announcement-changes m-changelog-feed');
        for (const part of copy.split(bulletBreak)) {
          const [title, ...description] = part.replace(bullet, '').split('\n');
          appendEntry(list, title.trim(), description.join('\n').trim());
        }
        section.append(list);
      } else {
        let list = null;
        for (const rawParagraph of copy.split(/\n[ \t]*\n+/)) {
          const paragraph = rawParagraph.trim();
          if (!paragraph) continue;

          // Case 1: Programmer pasted "标题  正文" (2+ spaces / full-width space / tab)
          const singleLineJoined = paragraph.replace(/\n+/g, '');
          const inlineMatch = singleLineJoined.match(inlineSplit);
          if (inlineMatch) {
            if (!list) {
              list = element('ul', '', 'announcement-changes m-changelog-feed');
              section.append(list);
            }
            appendEntry(list, inlineMatch[1].trim(), inlineMatch[2].trim());
            continue;
          }

          // Case 2: Title line + description line
          const [title, description, ...rest] = paragraph.split('\n');
          const entryTitle = title.trim();
          if (description?.trim() && !rest.length && entryTitle && entryTitle.length <= 40 &&
              !/[。！？!?；;：:.]$/.test(entryTitle)) {
            if (!list) {
              list = element('ul', '', 'announcement-changes m-changelog-feed');
              section.append(list);
            }
            appendEntry(list, entryTitle, description.trim());
          } else {
            const p = element('p', '', 'm-type-body');
            p.textContent = paragraph;
            section.append(p);
            list = null;
          }
        }
      }
      if (heading) body.append(section);
    }
    return body;
  };
})();
