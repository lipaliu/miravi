/* finesse · register=brand · A=amethyst-violet+gradient-orange · B=archivo+pingfang · C=pika-editorial-bento · D=coloros17-fluid-cloud-motion · E=luminous-frosted-glass · SOUL=9 SPECTACLE=8 DENSITY=5 */
/* ==========================================================================
   miraduo v2.4 · 4 Official Business Modules × Pika Art × ColorOS 17 Motion
   Official Modules (Locked):
     01. ecommerce  -> AI 电商视觉（批量出图）
     02. shortvideo -> AI 短视频带货（制片中心：穿搭换衣 / 爆款复刻57套 / 智能口播）
     03. beauty     -> AI 颜值变现（惊艳 Agent：一键九宫格大片 / 颜值转场氛围感复刻）
     04. drama      -> AI 短剧带货（微短剧工坊 · Beta 标杆展厅）
   ========================================================================== */
(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  const HERO_FILMS = [
    {
      id: 'city',
      short: '流体云 · 电商视觉',
      name: '都市街头高定商拍',
      sub: 'AI 电商视觉 · 锁脸批量出图与跟拍',
      video: '/static/mira/cover/film-city-original.mp4',
      poster: '/static/mira/cover/still-city-original.png',
    },
    {
      id: 'dusk',
      short: '流体云 · 微短剧',
      name: '暮色氛围定制短剧',
      sub: 'AI 短剧带货 Beta · 影视级软植展厅',
      video: '/static/mira/cover/film-dusk-original.mp4',
      poster: '/static/mira/cover/still-dusk-original.png',
    },
    {
      id: 'runway',
      short: '流体云 · 颜值大片',
      name: '未来秀场氛围转场',
      sub: 'AI 颜值变现 · 惊艳 Agent 氛围感复刻',
      video: '/static/mira/cover/film-06-original.mp4',
      poster: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
    },
  ];

  const MEGA_MENUS = {
    ecommerce: {
      cols: [
        {
          title: '批量出图核心',
          items: [
            { label: 'Seedream 5.5 锁人脸', href: '/free-creation?module=ecommerce-vision', badge: '主推', tone: 'amber' },
            { label: '平铺 / 人台批量商拍', href: '/free-creation?module=ecommerce-vision' },
            { label: '成衣智能上身拟合', href: '/free-creation?module=ecommerce-vision' },
            { label: '女装与男装全系出图', href: '/free-creation?module=ecommerce-vision' },
          ],
        },
        {
          title: '类目组图与海报',
          items: [
            { label: '14 类目组图 Skills', href: '/free-creation?module=ecommerce-vision', badge: '14类', tone: 'teal' },
            { label: '12 类商业海报直出', href: '/free-creation?module=ecommerce-vision', badge: '12类', tone: 'amber' },
            { label: '高并发批量出图引擎', href: '/free-creation?module=ecommerce-vision' },
          ],
        },
        {
          title: '资产与降本',
          items: [
            { label: '省去外拍基地与棚拍', href: '#pm-business' },
            { label: '品牌专属模特锁脸库', href: '/assets' },
            { label: '原色面料保真管线', href: '#pm-models' },
          ],
        },
      ],
      img: '/static/miraduo/v2/media/creative-cover.jpg',
      cap: 'AI 电商视觉 · 传平铺或人台图，批量直出商拍大片与海报',
    },
    shortvideo: {
      cols: [
        {
          title: '三大制片子 Tab',
          items: [
            { label: '① 穿搭换衣（换衣工作室）', href: '/free-creation?module=shortvideo-hub', badge: '主力', tone: 'amber' },
            { label: '② 爆款复刻（57 套动作）', href: '/free-creation?module=shortvideo-hub', badge: '57套', tone: 'teal' },
            { label: '③ 智能口播（含美妆信息流）', href: '/free-creation?module=shortvideo-hub' },
          ],
        },
        {
          title: '商业带货场景',
          items: [
            { label: '9:16 挂车投流短视频', href: '/production' },
            { label: '美妆口红高反光微距', href: '/free-creation?module=shortvideo-hub' },
            { label: '服装动态跟拍与走秀', href: '/viral-library' },
          ],
        },
        {
          title: '底层视频引擎',
          items: [
            { label: 'Seedance 2.5 4K 视频', href: '#pm-models', badge: '4K', tone: 'amber' },
            { label: '57 套高转化运镜动作库', href: '#pm-apps' },
            { label: '口播音画同步引擎', href: '#pm-models' },
          ],
        },
      ],
      img: '/static/mira/cover/still-city-original.png',
      cap: 'AI 短视频带货 · 穿搭换衣、57套爆款复刻、智能口播三合一',
    },
    beauty: {
      cols: [
        {
          title: '惊艳 Agent 核心',
          items: [
            { label: '① 一键九宫格大片', href: '/free-creation?module=beauty-agent', badge: '上新', tone: 'amber' },
            { label: '② 颜值转场 / 氛围感复刻', href: '/free-creation?module=beauty-agent', badge: 'Hot', tone: 'amber' },
            { label: '极简一键起号工作流', href: '/free-creation?module=beauty-agent' },
          ],
        },
        {
          title: '适用变现人群',
          items: [
            { label: '高颜值博主日更出片', href: '#pm-business' },
            { label: '素人账号快速冷启动', href: '#pm-business' },
            { label: '小红书 / 抖音美学图文', href: '#pm-gallery' },
          ],
        },
        {
          title: '美学与锁脸底座',
          items: [
            { label: '自然光影氛围感预设', href: '#pm-mood' },
            { label: '本人高保真锁脸不失真', href: '/assets' },
            { label: '零门槛傻瓜式出片', href: '/free-creation?module=beauty-agent' },
          ],
        },
      ],
      img: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
      cap: 'AI 颜值变现 · 惊艳 Agent 极简一键出九宫格大片与氛围转场',
    },
    drama: {
      cols: [
        {
          title: '微短剧工坊（Beta）',
          items: [
            { label: 'Beta 标杆展厅', href: '/free-creation?module=drama-studio', badge: 'Beta', tone: 'amber' },
            { label: '影视级 AI 定制短剧', href: '#pm-business' },
            { label: '品牌剧情自然软植入', href: '#pm-business' },
          ],
        },
        {
          title: '短剧生产链路',
          items: [
            { label: '多集角色锁脸连贯演绎', href: '#pm-models' },
            { label: 'SkyReels 微表情表演', href: '#pm-models', badge: '影视级', tone: 'teal' },
            { label: '品牌定制大片资产管理', href: '/assets' },
          ],
        },
        {
          title: '商业变现闭环',
          items: [
            { label: '街拍成本拍影视级短剧', href: '#pm-business' },
            { label: '艺人 / 头部达人虚拟 IP', href: '#pm-research' },
            { label: '追剧种草与矩阵挂车', href: '#pm-faq' },
          ],
        },
      ],
      img: '/static/mira/cover/still-dusk-original.png',
      cap: 'AI 短剧带货 Beta · 街拍成本做影视级 AI 定制短剧与品牌软植',
    },
  };

  const BIZ_DATA = {
    ecommerce: {
      tag: '01 · AI 电商视觉（批量出图）',
      title: '传平铺或人台图，直接批量出商拍大片与海报',
      desc: '替服装档口与电商团队省掉外拍基地、模特与摄影棚。整合 Seedream 5.5 锁人脸出图、服装拟合上身、14 类目组图与 12 类商业海报 Skills，覆盖女装与男装全品类高效批量交付。',
      bullets: [
        ['Seedream 5.5 锁人脸出图', '同一模特面容跨上百款成衣稳定一致'],
        ['平铺 / 人台图直出商拍', '省去外拍基地、摄影棚与棚拍排期成本'],
        ['14 类目组图 + 12 类海报', '覆盖详情页主图、氛围组图与促销海报'],
        ['男女装全品类批量并发', '单次上传批量生成可直接上架的高清商拍图'],
      ],
      video: '/static/mira/cover/film-03-original.mp4',
      poster: '/static/miraduo/v2/media/floating-outfit-poster.jpg',
      label: 'AI 电商视觉样片 · 成衣批量商拍与上身拟合',
      ctaHref: '/free-creation?module=ecommerce-vision',
      ctaLabel: '进入 AI 电商视觉 →',
    },
    shortvideo: {
      tag: '02 · AI 短视频带货（制片中心）',
      title: '穿搭换衣、57 套爆款复刻、智能口播三合一',
      desc: '一键生成能挂车、能投流的商业带货视频，将原本分散的 3 个视频工具收编为统一制片中心。无论服装动态换衣、复刻爆款运镜，还是信息流口播与美妆口红微距，一套流程直接出片。',
      bullets: [
        ['子 Tab ① 穿搭换衣', '原换衣工作室升级，100% 保留面料肌理与肤色'],
        ['子 Tab ② 爆款复刻（57套）', '内置 57 套高转化商业动作与爆款镜头节奏'],
        ['子 Tab ③ 智能口播', '整合口播工作流、信息流带货与美妆口红特写'],
        ['挂车投流一键直出', '原生适配 9:16 抖音、小红书与视频号投流'],
      ],
      video: '/static/mira/cover/film-city-original.mp4',
      poster: '/static/mira/cover/still-city-original.png',
      label: 'AI 短视频带货样片 · 制片中心实拍级直出',
      ctaHref: '/free-creation?module=shortvideo-hub',
      ctaLabel: '进入制片中心 →',
    },
    beauty: {
      tag: '03 · AI 颜值变现（惊艳 Agent）',
      title: '极简傻瓜化操作，一键生成九宫格大片与颜值转场',
      desc: '专为高颜值博主与素人起号打造的独立变现模块。无需复杂提示词与参数调试，上传一张自拍即可通过惊艳 Agent 一键直出高质感九宫格美学大片与爆款氛围感转场视频。',
      bullets: [
        ['一键九宫格大片', '同套光影与风格连出 9 张社媒高赞精修大片'],
        ['颜值转场 / 氛围感复刻', '一键复刻热门卡点变装与高级氛围运镜'],
        ['极度傻瓜化零门槛', '选风格、传照片、一键出片，素人也能轻松起号'],
        ['独立模块不冲淡专业感', '与服装大 B 商拍分区清晰隔离，各美其美'],
      ],
      video: '/static/mira/cover/film-06-original.mp4',
      poster: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
      label: 'AI 颜值变现样片 · 惊艳 Agent 氛围感转场',
      ctaHref: '/free-creation?module=beauty-agent',
      ctaLabel: '体验惊艳 Agent →',
    },
    drama: {
      tag: '04 · AI 短剧带货（微短剧工坊 · Beta 标杆展厅）',
      title: '用拍街拍的成本，做影视级 AI 定制短剧与品牌软植',
      desc: '面向品牌方与头部 IP 的旗舰能力标杆展厅。整合多集人物锁脸与影视级表演短剧工作流，让产品在沉浸剧情中自然入戏，实现从定制微短剧曝光到矩阵挂车的商业闭环。',
      bullets: [
        ['街拍成本做影视级短剧', '大幅压缩传统剧组置景、档期与后期周期'],
        ['多集角色锁脸连贯', '跨多集剧情保持艺人或虚拟人 IP 面容稳定'],
        ['品牌定制剧情自然软植', '产品卖点融入高光桥段，种草丝滑不跳戏'],
        ['Beta 标杆展厅开放预览', '支持品牌定制大片预约与共创样片实景体验'],
      ],
      video: '/static/mira/cover/film-dusk-original.mp4',
      poster: '/static/mira/cover/still-dusk-original.png',
      label: 'AI 短剧带货 Beta · 品牌定制影视级微短剧展厅',
      ctaHref: '/free-creation?module=drama-studio',
      ctaLabel: '参观 Beta 标杆展厅 →',
    },
  };

  /* Studio (/free-creation) 4-Module Interactive Sub-Tabs Configuration */
  const STUDIO_MODULES = {
    'ecommerce-vision': {
      badge: '01 · AI 电商视觉（批量出图）',
      subtabs: [
        { label: 'Seedream 5.5 锁人脸出图', prompt: '【AI 电商视觉 · Seedream 5.5 锁人脸】上传女装/男装平铺图，锁定品牌固定模特面容，生成 4 张自然棚拍与街拍商拍大片，100% 保留面料肌理与版型剪裁。' },
        { label: '14 类目商拍组图', prompt: '【AI 电商视觉 · 14 类目组图】一键输出电商详情页完整组图：正面全身、侧面轮廓、面料微距细节与场景氛围图，统一商业白棚与暖调光影。' },
        { label: '12 类商业海报', prompt: '【AI 电商视觉 · 12 类海报 Skills】基于服装主图自动生成春季上新电商主视觉海报与大促首图，预留干净排版留白，直出 4K 高清图。' },
        { label: '平铺 / 人台批量出图', prompt: '【AI 电商视觉 · 批量出图】导入 10 件档口平铺/人台成衣图，自动拟合上身并批量输出男装/女装高转化电商主图，省去外拍基地与模特档期。' },
      ],
    },
    'shortvideo-hub': {
      badge: '02 · AI 短视频带货（制片中心 · 三合一）',
      subtabs: [
        { label: '① 穿搭换衣', prompt: '【AI 短视频带货 · 穿搭换衣】都市街头自然光，模特身着新款剪裁廓形大衣平滑跟拍，精准还原面料垂坠感与真实肤色，9:16 竖屏挂车投流直出。' },
        { label: '② 爆款复刻（57套动作）', prompt: '【AI 短视频带货 · 爆款复刻 57 套】调用热门高转化街拍转身与悬浮穿搭运镜模板，替换为自家商品成衣，前 3 秒黄金吸睛直出投流视频。' },
        { label: '③ 智能口播（含美妆信息流）', prompt: '【AI 短视频带货 · 智能口播】高反光丝绒口红微距特写衔接真人自然口播讲解核心卖点，音画唇形精准同步，直接输出信息流带货成片。' },
      ],
    },
    'beauty-agent': {
      badge: '03 · AI 颜值变现（惊艳 Agent）',
      subtabs: [
        { label: '① 一键九宫格大片', prompt: '【AI 颜值变现 · 一键九宫格大片】上传一张本人自拍，惊艳 Agent 自动锁定五官特征，一键连出 9 张统一高奢杂志光影与氛围感构图的小红书爆款九宫格大片。' },
        { label: '② 颜值转场 / 氛围感复刻', prompt: '【AI 颜值变现 · 颜值转场复刻】一键复刻热门蓝调霓虹回眸变装转场，丝滑光影衔接，零参数调校直接输出高赞吸睛短视频。' },
      ],
    },
    'drama-studio': {
      badge: '04 · AI 短剧带货（微短剧工坊 · Beta 标杆展厅）',
      subtabs: [
        { label: 'Beta 标杆展厅', prompt: '【AI 短剧带货 Beta · 标杆展厅】预览影视级品牌定制微短剧样片：暮色天际线双人对手戏，自然切入品牌核心单品特写，以街拍成本呈现电影级质感。' },
        { label: '品牌定制短剧分镜', prompt: '【AI 短剧带货 Beta · 定制分镜】输入品牌核心卖点与人物设定，自动拆解 3 集高钩子短剧分镜，锁定多集角色面容一致性与自然软植入桥段。' },
      ],
    },
  };

  /* ColorOS 17 Fluid Cloud Toast Helper */
  let toastTimer = 0;
  function showFluidToast(msg, badge) {
    let el = document.getElementById('cos-fluid-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cos-fluid-toast';
      el.className = 'cos-fluid-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.classList.remove('is-show');
    el.innerHTML = `${badge ? `<span class="cos-badge is-orange">${badge}</span>` : ''}<span>${msg}</span>`;
    void el.offsetWidth;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('is-show'), 2600);
  }
  window.cosFluidToast = showFluidToast;

  function attachTabGlider(container, btnSelector) {
    if (!container) return () => {};
    let glider = container.querySelector('.cos-tab-glider');
    if (!glider) {
      glider = document.createElement('span');
      glider.className = 'cos-tab-glider';
      glider.setAttribute('aria-hidden', 'true');
      container.prepend(glider);
    }
    function sync(target) {
      const active = target || container.querySelector(`${btnSelector}.is-active`);
      if (!active) return;
      const cRect = container.getBoundingClientRect();
      const bRect = active.getBoundingClientRect();
      const x = bRect.left - cRect.left;
      glider.style.width = `${Math.round(bRect.width)}px`;
      glider.style.transform = `translate3d(${Math.round(x)}px, 0, 0)`;
      container.classList.add('has-glider');
    }
    requestAnimationFrame(() => sync());
    window.addEventListener('resize', () => sync(), { passive: true });
    return sync;
  }

  function spawnRipple(target, clientX, clientY) {
    if (RM || !target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.85;
    const wave = document.createElement('span');
    wave.className = 'cos-ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${clientX - rect.left}px`;
    wave.style.top = `${clientY - rect.top}px`;
    target.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }

  function boot() {
    /* 1. Single-rAF Scroll Engine */
    const scrollBeam = document.getElementById('cos-scroll-beam');
    const heroMedia = [...document.querySelectorAll('main.cover .media')];
    const heroCenter = document.querySelector('.cos-hero-center');
    const bentoCards = [...document.querySelectorAll('.cos-pb-card')].map((card) => ({
      card,
      media: card.querySelector('.cos-pb-media'),
    }));

    if (!RM) {
      let lastY = -1;
      const tickScroll = () => {
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 0.25) {
          lastY = y;
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const p = clamp(y / maxScroll);
          if (scrollBeam) scrollBeam.style.transform = `scaleX(${p.toFixed(4)})`;

          const vh = window.innerHeight;
          if (y < vh * 1.25) {
            const hp = clamp(y / vh);
            const scale = 1 + hp * 0.085;
            const shift = hp * 42;
            heroMedia.forEach((m) => {
              m.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            });
            if (heroCenter) {
              heroCenter.style.transform = `translate3d(0, ${(-hp * 26).toFixed(1)}px, 0)`;
            }
          }

          for (const item of bentoCards) {
            const rect = item.card.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > vh || !item.media) continue;
            const bp = clamp((vh - rect.top) / (vh + rect.height));
            const py = (bp - 0.5) * 34;
            item.media.style.setProperty('--py', `${py.toFixed(1)}px`);
          }
        }
        requestAnimationFrame(tickScroll);
      };
      requestAnimationFrame(tickScroll);
    }

    /* 2. Staggered Clip-Path & Scale-Settle Reveals */
    const revealEls = [...document.querySelectorAll('.cos-reveal')];
    if (!RM && revealEls.length && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('js-motion');
      const revealIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
      revealEls.forEach((el) => revealIO.observe(el));
    }

    /* 3. Adaptive Frosted Header Scroll-Spy */
    const header = document.getElementById('cos-header');
    const hero = document.querySelector('main.cover');
    if (header && hero && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        const inHero = entries[0]?.isIntersecting;
        header.classList.toggle('is-scrolled', !inHero);
      }, { threshold: 0.12 });
      io.observe(hero);
    }

    /* 4. ColorOS 17 Live Fluid Cloud Pill <-> Spring Expanded Card */
    const cloudBtn = document.getElementById('cos-cloud-trigger');
    const cloudCard = document.getElementById('cos-cloud-card');
    const cloudClose = document.getElementById('cos-cloud-close');
    const cloudLabel = document.getElementById('cos-cloud-label');
    const cloudThumb = document.getElementById('cos-cloud-thumb');
    const cloudTitle = document.getElementById('cos-cloud-title');
    const cloudSub = document.getElementById('cos-cloud-sub');
    const soundBtn = document.getElementById('cos-cloud-sound');

    function setCloudOpen(open) {
      if (!cloudCard || !cloudBtn) return;
      cloudCard.classList.toggle('is-open', open);
      cloudBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    cloudBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setCloudOpen(!cloudCard?.classList.contains('is-open'));
    });
    cloudClose?.addEventListener('click', () => setCloudOpen(false));

    document.querySelectorAll('[data-cos-film]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = HERO_FILMS.find((x) => x.id === btn.dataset.cosFilm) || HERO_FILMS[0];
        document.querySelectorAll('[data-cos-film]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (cloudLabel) cloudLabel.textContent = f.short;
        if (cloudTitle) cloudTitle.textContent = f.name;
        if (cloudSub) cloudSub.textContent = f.sub;
        if (cloudThumb) cloudThumb.src = f.poster;
        const vid = document.getElementById('film');
        const poster = document.getElementById('poster');
        if (poster) poster.src = f.poster;
        if (vid) {
          vid.poster = f.poster;
          vid.src = f.video;
          vid.hidden = false;
          vid.play().catch(() => {});
        }
        showFluidToast(`流体云已切换至「${f.name}」`, 'FLUID CLOUD');
      });
    });

    soundBtn?.addEventListener('click', () => {
      const vid = document.getElementById('film');
      if (!vid) return;
      vid.muted = !vid.muted;
      const muted = vid.muted;
      soundBtn.textContent = muted ? '开启背景原声' : '已开启原声';
      cloudBtn?.classList.toggle('is-muted', muted);
      showFluidToast(muted ? '背景样片已静音' : '已开启背景样片原声', 'AUDIO');
    });

    /* 5. Pika 4-Module Spring Frosted Mega-Menu */
    const mega = document.getElementById('cos-mega');
    const navWrap = document.getElementById('cos-nav-wrap');
    const triggers = [...document.querySelectorAll('[data-pm-mega]')];
    let closeTimer = 0;

    function renderMega(key) {
      const cfg = MEGA_MENUS[key];
      if (!cfg || !mega) return;
      mega.innerHTML = `
        <div class="cos-mega-grid">
          ${cfg.cols.map((col) => `
            <div class="cos-mega-col">
              <h4>${col.title}</h4>
              <ul>
                ${col.items.map((it) => `
                  <li>
                    <a href="${it.href}" data-pm-mega-link="${key}">
                      <span>${it.label}</span>
                      ${it.badge ? `<span class="cos-badge ${it.tone ? 'is-' + it.tone : ''}">${it.badge}</span>` : ''}
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
          <div class="cos-mega-preview">
            <img src="${cfg.img}" alt="${cfg.cap}" />
            <div class="cos-mega-preview-cap">${cfg.cap}</div>
          </div>
        </div>
      `;
      mega.querySelectorAll('[data-pm-mega-link]').forEach((a) => {
        a.addEventListener('click', () => {
          closeMega();
          if (a.getAttribute('href') === '#pm-business') selectBiz(key);
        });
      });
    }

    function openMega(key) {
      clearTimeout(closeTimer);
      setCloudOpen(false);
      renderMega(key);
      mega?.classList.add('is-open');
      triggers.forEach((t) => t.classList.toggle('is-open', t.dataset.pmMega === key));
    }
    function closeMega() {
      mega?.classList.remove('is-open');
      triggers.forEach((t) => t.classList.remove('is-open'));
    }

    triggers.forEach((btn) => {
      if (FINE) btn.addEventListener('mouseenter', () => openMega(btn.dataset.pmMega));
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (btn.classList.contains('is-open')) closeMega();
        else openMega(btn.dataset.pmMega);
      });
    });
    navWrap?.addEventListener('mouseleave', () => { closeTimer = window.setTimeout(closeMega, 180); });
    navWrap?.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    document.addEventListener('click', (e) => {
      if (cloudCard?.classList.contains('is-open') && !e.target.closest('.cos-cloud-anchor')) {
        setCloudOpen(false);
      }
      const rippleHost = e.target.closest('.cos-ripple-host');
      if (rippleHost) spawnRipple(rippleHost, e.clientX, e.clientY);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMega();
        setCloudOpen(false);
      }
    });

    /* 6. Pointer Physics: Dual-Hue Caustic + 3D Tilt + Magnetic CTA */
    if (FINE && !RM) {
      let activeTilt = null;
      let activeMag = null;
      let ptrRaf = false;
      let lastE = null;

      document.addEventListener('pointermove', (e) => {
        lastE = e;
        if (ptrRaf) return;
        ptrRaf = true;
        requestAnimationFrame(() => {
          ptrRaf = false;
          if (!lastE) return;
          const glass = lastE.target?.closest?.('.cos-glass');
          if (glass) {
            const r = glass.getBoundingClientRect();
            glass.style.setProperty('--lx', `${Math.round(lastE.clientX - r.left)}px`);
            glass.style.setProperty('--ly', `${Math.round(lastE.clientY - r.top)}px`);
          }

          const tiltEl = lastE.target?.closest?.('.cos-tilt');
          if (activeTilt && activeTilt !== tiltEl) {
            activeTilt.style.setProperty('--rx', '0deg');
            activeTilt.style.setProperty('--ry', '0deg');
          }
          activeTilt = tiltEl || null;
          if (tiltEl) {
            const r = tiltEl.getBoundingClientRect();
            const nx = ((lastE.clientX - r.left) / Math.max(1, r.width)) - 0.5;
            const ny = ((lastE.clientY - r.top) / Math.max(1, r.height)) - 0.5;
            tiltEl.style.setProperty('--ry', `${(nx * 6.5).toFixed(2)}deg`);
            tiltEl.style.setProperty('--rx', `${(-ny * 6.5).toFixed(2)}deg`);
          }

          const magEl = lastE.target?.closest?.('.cos-cta-pill');
          if (activeMag && activeMag !== magEl) {
            activeMag.style.setProperty('--mx', '0px');
            activeMag.style.setProperty('--my', '0px');
          }
          activeMag = magEl || null;
          if (magEl) {
            const r = magEl.getBoundingClientRect();
            const dx = (lastE.clientX - (r.left + r.width * 0.5)) * 0.14;
            const dy = (lastE.clientY - (r.top + r.height * 0.5)) * 0.22;
            magEl.style.setProperty('--mx', `${clamp(dx, -6, 6).toFixed(1)}px`);
            magEl.style.setProperty('--my', `${clamp(dy, -4, 4).toFixed(1)}px`);
          }
        });
      }, { passive: true });
    }

    /* 7. Promo Card Dismiss & Hero Prompt Form */
    document.getElementById('pm-promo-close')?.addEventListener('click', () => {
      const card = document.getElementById('pm-promo-card');
      if (card) card.hidden = true;
    });

    document.getElementById('pm-hero-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (document.getElementById('pm-hero-input')?.value || '').trim();
      const q = val ? `?prompt=${encodeURIComponent(val)}` : '';
      window.location.assign(`/free-creation${q}`);
    });

    /* 8. 4-Module Interactive Business Stage + Sliding Glider + Caustic Wipe */
    const bizBar = document.querySelector('#pm-business .cos-biz-tabs');
    const syncBizGlider = attachTabGlider(bizBar, '[data-pm-biz]');
    const videoWrap = document.querySelector('.cos-biz-video-wrap');

    function selectBiz(key) {
      const d = BIZ_DATA[key] || BIZ_DATA.ecommerce;
      let activeBtn = null;
      document.querySelectorAll('[data-pm-biz]').forEach((b) => {
        const hit = b.dataset.pmBiz === key;
        b.classList.toggle('is-active', hit);
        if (hit) activeBtn = b;
      });
      if (activeBtn) syncBizGlider(activeBtn);
      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt('pm-biz-tag', d.tag);
      setTxt('pm-biz-title', d.title);
      setTxt('pm-biz-desc', d.desc);
      setTxt('pm-biz-vlabel', d.label);
      const cta = document.getElementById('pm-biz-cta');
      if (cta) {
        cta.href = d.ctaHref;
        cta.textContent = d.ctaLabel;
      }
      const ul = document.getElementById('pm-biz-bullets');
      if (ul) ul.innerHTML = d.bullets.map(([h, s]) => `<li>${h}<span>${s}</span></li>`).join('');
      const vid = document.getElementById('pm-biz-video');
      if (vid && vid.getAttribute('src') !== d.video) {
        if (videoWrap && !RM) {
          videoWrap.classList.remove('is-wiping');
          void videoWrap.offsetWidth;
          videoWrap.classList.add('is-wiping');
        }
        vid.poster = d.poster;
        vid.src = d.video;
        vid.play().catch(() => {});
      }
    }
    document.querySelectorAll('[data-pm-biz]').forEach((btn) => {
      btn.addEventListener('click', () => selectBiz(btn.dataset.pmBiz));
    });
    document.querySelectorAll('[data-jump-biz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectBiz(btn.dataset.jumpBiz);
        document.getElementById('pm-business')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      });
    });

    /* 9. Gallery Filter (Sliding Glider + View Transitions Reflow) */
    const galBar = document.querySelector('#pm-gallery .cos-biz-tabs');
    const syncGalGlider = attachTabGlider(galBar, '[data-pm-gal-filter]');
    document.querySelectorAll('[data-pm-gal-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.pmGalFilter;
        const applyFilter = () => {
          document.querySelectorAll('[data-pm-gal-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
          syncGalGlider(btn);
          document.querySelectorAll('[data-pm-gal-cat]').forEach((card) => {
            card.hidden = !(cat === 'all' || card.dataset.pmGalCat === cat);
          });
        };
        if (!RM && typeof document.startViewTransition === 'function') {
          document.startViewTransition(applyFilter);
        } else {
          applyFilter();
        }
      });
    });

    document.querySelectorAll('[data-pm-open-login]').forEach((btn) => {
      btn.addEventListener('click', () => document.getElementById('open-login')?.click());
    });

    /* 10. Same Shot · 4 Moods Interactive Switcher */
    const moodBar = document.querySelector('.cos-mood-bar');
    const syncMoodGlider = attachTabGlider(moodBar, '[data-pm-mood]');
    const moodStage = document.getElementById('pm-mood-stage');
    const moodCap = document.getElementById('pm-mood-cap');
    const MOOD_CAPS = {
      urban: '当前光影：都市自然日光 · 保留真实肤色与街景反差',
      'vo-caustic': '当前光影：ColorOS 17 紫橙凝光 · 紫晶冷阴影与落日渐变橙轮廓光',
      dusk: '当前光影：暮色胶片黄金时刻 · 35mm 电影宽容度与暖金逆光',
      silver: '当前光影：高定黑白银盐 · 极简杂志影调与立体层次',
    };
    document.querySelectorAll('[data-pm-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.pmMood || 'urban';
        document.querySelectorAll('[data-pm-mood]').forEach((b) => b.classList.toggle('is-active', b === btn));
        syncMoodGlider(btn);
        if (moodStage) moodStage.dataset.mood = m;
        if (moodCap) moodCap.textContent = MOOD_CAPS[m] || MOOD_CAPS.urban;
      });
    });

    /* 11. /free-creation 4 Official Modules Sub-Tabs + Fluid Cloud Run-Stream */
    const fcInput = document.getElementById('creation-input');
    const runCloud = document.getElementById('cos-run-cloud');
    const runBeam = document.getElementById('cos-run-beam');
    const runStateText = document.getElementById('cos-run-state-text');
    const runReceipt = document.getElementById('cos-run-receipt');
    const stopBtn = document.getElementById('cos-run-stop');
    const stepNodes = [...document.querySelectorAll('[data-cos-step]')];
    let runTimers = [];

    function clearRunTimers() {
      runTimers.forEach((t) => clearTimeout(t));
      runTimers = [];
    }

    function setRunProgress(ratio) {
      if (runBeam) runBeam.style.transform = `scaleX(${clamp(ratio, 0.08, 1)})`;
    }

    function startPreviewRun(label) {
      if (!runCloud) return;
      clearRunTimers();
      runCloud.classList.add('is-running');
      setRunProgress(0.36);
      if (stopBtn) stopBtn.disabled = false;
      if (runStateText) runStateText.textContent = `运行中 · ${label}`;
      if (runReceipt) runReceipt.textContent = '1/3 步 · 预计 12 积分';
      stepNodes.forEach((n, idx) => {
        n.dataset.state = idx === 0 ? 'active' : 'queued';
        const tm = n.querySelector('time');
        if (tm) tm.textContent = idx === 0 ? '进行中' : '排队';
      });
      runTimers.push(window.setTimeout(() => {
        setRunProgress(0.72);
        if (stepNodes[0]) {
          stepNodes[0].dataset.state = 'done';
          const tm0 = stepNodes[0].querySelector('time');
          if (tm0) tm0.textContent = '1.2s';
        }
        if (stepNodes[1]) {
          stepNodes[1].dataset.state = 'active';
          const tm1 = stepNodes[1].querySelector('time');
          if (tm1) tm1.textContent = '生成中';
        }
        if (runReceipt) runReceipt.textContent = '2/3 步 · 4.8s · 预计 12 积分';
      }, 900));
      runTimers.push(window.setTimeout(() => {
        setRunProgress(1);
        if (stepNodes[1]) {
          stepNodes[1].dataset.state = 'done';
          const tm1 = stepNodes[1].querySelector('time');
          if (tm1) tm1.textContent = '3.6s';
        }
        if (stepNodes[2]) {
          stepNodes[2].dataset.state = 'done';
          const tm2 = stepNodes[2].querySelector('time');
          if (tm2) tm2.textContent = '已就绪';
        }
        runCloud.classList.remove('is-running');
        if (stopBtn) stopBtn.disabled = true;
        if (runStateText) runStateText.textContent = `流体云已就绪 · ${label}`;
        if (runReceipt) runReceipt.textContent = '3/3 步 · 4.8s · 12 积分';
      }, 2300));
    }

    stopBtn?.addEventListener('click', () => {
      clearRunTimers();
      runCloud?.classList.remove('is-running');
      setRunProgress(0.2);
      stopBtn.disabled = true;
      if (runStateText) runStateText.textContent = '已手动停止 · 保留当前草稿';
      stepNodes.forEach((n) => {
        if (n.dataset.state === 'active' || n.dataset.state === 'queued') {
          n.dataset.state = 'stopped';
          const tm = n.querySelector('time');
          if (tm) tm.textContent = '已停止';
        }
      });
      showFluidToast('任务已立即停止，未继续消耗积分', 'STOPPED');
    });

    /* Interactive 4-Module Sub-Tab Switcher inside /free-creation */
    const subtabsBox = document.getElementById('cos-module-subtabs');
    const subtabsBadge = document.getElementById('cos-module-badge');
    const subtabsList = document.getElementById('cos-subtab-list');

    function activateStudioModule(modKey, fillFirst = false) {
      const cfg = STUDIO_MODULES[modKey] || STUDIO_MODULES['ecommerce-vision'];
      document.querySelectorAll('[data-studio-mod]').forEach((a) => {
        a.classList.toggle('is-active', a.dataset.studioMod === modKey);
      });
      if (subtabsBadge) subtabsBadge.textContent = cfg.badge;
      if (subtabsList) {
        subtabsList.innerHTML = cfg.subtabs.map((st, idx) => `
          <button type="button" class="cos-subtab-pill cos-ripple-host${idx === 0 ? ' is-active' : ''}" data-subtab-idx="${idx}">${st.label}</button>
        `).join('');
        subtabsList.querySelectorAll('.cos-subtab-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            const st = cfg.subtabs[Number(btn.dataset.subtabIdx)] || cfg.subtabs[0];
            subtabsList.querySelectorAll('.cos-subtab-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
            if (fcInput) {
              fcInput.value = st.prompt;
              fcInput.focus();
              fcInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
            startPreviewRun(st.label);
            showFluidToast(`已切换至「${st.label}」`, 'MODULE');
          });
        });
      }
      if (fillFirst && fcInput) {
        const first = cfg.subtabs[0];
        fcInput.value = first.prompt;
        fcInput.dispatchEvent(new Event('input', { bubbles: true }));
        startPreviewRun(first.label);
      }
    }

    if (document.body.classList.contains('mira-workspace') && !document.querySelector('.cos-ambient-field')) {
      const field = document.createElement('div');
      field.className = 'cos-ambient-field';
      field.setAttribute('aria-hidden', 'true');
      field.innerHTML = '<span class="cos-orb cos-orb-violet"></span><span class="cos-orb cos-orb-orange"></span><span class="cos-orb cos-orb-fusion"></span>';
      document.body.prepend(field);
    }

    const wsHeader = document.querySelector('body > .production-header, body > .workspace-studio-header, .announcement-page-header');
    if (wsHeader && !wsHeader.querySelector('[data-miraduo-theme-toggle]')) {
      const tools = document.createElement('div');
      tools.className = 'cos-auto-header-tools';
      const isDark = document.documentElement.dataset.appearance === 'dark' || document.documentElement.dataset.appearance === 'media';
      tools.innerHTML = `
        <a class="cos-glass-pill cos-surface-pill" href="/login">← 官网</a>
        <button type="button" class="cos-glass-pill cos-surface-pill cos-ripple-host" data-miraduo-theme-toggle="1">
          <span class="cos-theme-dot" aria-hidden="true"></span>
          <span data-theme-label>${isDark ? '凝光紫橙' : '夜墨紫橙'}</span>
        </button>
      `;
      const actions = wsHeader.querySelector('.workspace-header-actions');
      if (actions) wsHeader.insertBefore(tools, actions);
      else wsHeader.appendChild(tools);
      document.querySelectorAll('#workspace-sidebar .workspace-footer [data-miraduo-theme-toggle]').forEach((dup) => dup.remove());
      if (typeof window.miraBindThemeButtons === 'function') window.miraBindThemeButtons();
    }

    if (document.getElementById('workspace-sidebar') && !subtabsBox) {
      const routeToMod = { '/': 'shortvideo-hub', '/studio': 'shortvideo-hub', '/v1': 'shortvideo-hub', '/production': 'shortvideo-hub', '/talking-workflow': 'shortvideo-hub', '/viral-library': 'shortvideo-hub' };
      const mapped = routeToMod[location.pathname];
      if (mapped) {
        document.querySelectorAll('#workspace-sidebar .workspace-nav a[aria-current="page"]').forEach((a) => a.removeAttribute('aria-current'));
        document.querySelector(`#workspace-sidebar [data-module-link="${mapped}"]`)?.setAttribute('aria-current', 'page');
      }
    }

    if (subtabsBox) {
      const urlMod = new URLSearchParams(location.search).get('module');
      const initMod = STUDIO_MODULES[urlMod] ? urlMod : 'ecommerce-vision';
      activateStudioModule(initMod, false);

      function syncSidebarActive(mk) {
        document.querySelectorAll('#workspace-sidebar .workspace-nav a[aria-current="page"]').forEach((a) => {
          a.removeAttribute('aria-current');
        });
        const hit = document.querySelector(`#workspace-sidebar [data-module-link="${mk}"]`);
        if (hit) hit.setAttribute('aria-current', 'page');
      }
      if (urlMod && STUDIO_MODULES[urlMod]) {
        syncSidebarActive(urlMod);
      }

      document.querySelectorAll('[data-studio-mod]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const mk = el.dataset.studioMod;
          activateStudioModule(mk, true);
          const url = new URL(location.href);
          url.searchParams.set('module', mk);
          history.replaceState(null, '', url);
          syncSidebarActive(mk);
        });
      });

      document.querySelectorAll('#workspace-sidebar [data-module-link]').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const mk = link.dataset.moduleLink;
          activateStudioModule(mk, true);
          const url = new URL(location.href);
          url.searchParams.set('module', mk);
          history.replaceState(null, '', url);
          syncSidebarActive(mk);
        });
      });
    }

    if (fcInput) {
      const qPrompt = new URLSearchParams(location.search).get('prompt');
      if (qPrompt && !fcInput.value) {
        fcInput.value = qPrompt;
        fcInput.dispatchEvent(new Event('input', { bubbles: true }));
        startPreviewRun('来自首页灵感直达');
      }
      document.querySelectorAll('[data-studio-preset]').forEach((tile) => {
        tile.addEventListener('click', () => {
          fcInput.value = tile.dataset.studioPreset || '';
          fcInput.focus();
          fcInput.dispatchEvent(new Event('input', { bubbles: true }));
          const title = tile.dataset.studioTitle || '商业样片复刻';
          if (tile.dataset.studioTileMod && STUDIO_MODULES[tile.dataset.studioTileMod]) {
            const mk = tile.dataset.studioTileMod;
            activateStudioModule(mk, false);
            const url = new URL(location.href);
            url.searchParams.set('module', mk);
            history.replaceState(null, '', url);
            document.querySelectorAll('#workspace-sidebar .workspace-nav a[aria-current="page"]').forEach((a) => {
              a.removeAttribute('aria-current');
            });
            document.querySelector(`#workspace-sidebar [data-module-link="${mk}"]`)?.setAttribute('aria-current', 'page');
          }
          startPreviewRun(title);
          showFluidToast(`已装入「${title}」提示词并预检流程`, 'STUDIO');
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
