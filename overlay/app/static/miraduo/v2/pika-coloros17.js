/* finesse · register=brand · A=amethyst-violet+gradient-orange · B=archivo+pingfang · C=pika-editorial-bento · D=coloros17-fluid-cloud-motion · E=luminous-frosted-glass · SOUL=9 SPECTACLE=8 DENSITY=5 */
/* ==========================================================================
   miraduo v2.6 · 4 Official Business Modules × 2×2 Independent Workflows × Kinetic Cursor
   Official Modules (Locked):
     01. ecommerce  -> AI电商图片
     02. shortvideo -> AI短视频带货（服装短视频爆款换装复刻 / 口播视频 / 爆款复刻 / 直播间）
     03. beauty     -> AI颜值变现（一键九宫格 / 颜值转场）
     04. drama      -> AI微短剧带货（微短剧工坊）
   ========================================================================== */
(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  const HERO_FILMS = [
    {
      id: 'city',
      short: '样片 · 都市街拍',
      name: '都市街头高定商拍',
      sub: 'AI电商图片 · 锁脸批量出图与跟拍',
      video: '/static/mira/cover/film-city-original.mp4',
      poster: '/static/mira/cover/still-city-original.png',
    },
    {
      id: 'runway',
      short: '样片 · 未来秀场',
      name: '未来秀场氛围转场',
      sub: 'AI颜值变现 · 氛围感转场与九宫格大片',
      video: '/static/mira/cover/film-06-original.mp4',
      poster: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
    },
    {
      id: 'editorial',
      short: '样片 · 高定动态',
      name: '高定成衣动态秀场',
      sub: 'AI短视频带货 · 服装短视频爆款换装复刻',
      video: '/static/mira/cover/film-05-original.mp4',
      poster: '/static/miraduo/v2/media/creative-cover.jpg',
    },
    {
      id: 'studio',
      short: '样片 · 质感跟拍',
      name: '商业质感跟拍大片',
      sub: 'AI短视频带货 · 57 套爆款复刻',
      video: '/static/mira/cover/film-04-original.mp4',
      poster: '/static/miraduo/v2/media/camera-first.jpg',
    },
    {
      id: 'floating',
      short: '样片 · 悬浮穿搭',
      name: '悬浮穿搭动态演绎',
      sub: 'AI电商图片 · 平铺人台上身',
      video: '/static/mira/cover/film-03-original.mp4',
      poster: '/static/miraduo/v2/media/floating-outfit-poster.jpg',
    },
    {
      id: 'dusk',
      short: '样片 · 暮色微短剧',
      name: '暮色氛围定制短剧',
      sub: 'AI微短剧带货 · 影视级软植',
      video: '/static/mira/cover/film-dusk-original.mp4',
      poster: '/static/mira/cover/still-dusk-original.png',
    },
  ];

  const MEGA_MENUS = {
    ecommerce: {
      cols: [
        {
          title: '批量出图核心',
          items: [
            { label: 'Seedream 5.5 锁人脸', href: '/free-creation?module=ecommerce-vision' },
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
      cap: 'AI电商图片 · 传平铺或人台图，批量直出商拍大片与海报',
    },
    shortvideo: {
      cols: [
        {
          title: '四大带货工作流',
          items: [
            { label: '服装短视频爆款换装复刻', href: '/free-creation?module=shortvideo-hub&workflow=apparel-swap' },
            { label: '口播视频', href: '/free-creation?module=shortvideo-hub&workflow=talking-video' },
            { label: '爆款复刻（57 套动作）', href: '/free-creation?module=shortvideo-hub&workflow=viral-clone' },
            { label: '直播间', href: '/free-creation?module=shortvideo-hub&workflow=live-room' },
          ],
        },
        {
          title: '商业带货场景',
          items: [
            { label: '9:16 挂车投流短视频', href: '/free-creation?module=shortvideo-hub' },
            { label: '美妆口红高反光微距', href: '/free-creation?module=shortvideo-hub' },
            { label: '直播间虚拟人带货素材', href: '/free-creation?module=shortvideo-hub' },
          ],
        },
        {
          title: '底层视频引擎',
          items: [
            { label: 'Seedance 2.5 4K 视频', href: '#pm-models', badge: '4K', tone: 'amber' },
            { label: '57 套高转化运镜动作库', href: '#pm-apps' },
            { label: '口播与直播音画同步', href: '#pm-models' },
          ],
        },
      ],
      img: '/static/mira/cover/still-city-original.png',
      cap: 'AI短视频带货 · 服装短视频爆款换装复刻、口播视频、爆款复刻、直播间',
    },
    beauty: {
      cols: [
        {
          title: '颜值变现核心',
          items: [
            { label: '一键九宫格大片', href: '/free-creation?module=beauty-agent&workflow=nine-grid' },
            { label: '颜值转场 / 氛围复刻', href: '/free-creation?module=beauty-agent&workflow=beauty-transition' },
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
            { label: '零门槛出片流程', href: '/free-creation?module=beauty-agent' },
          ],
        },
      ],
      img: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
      cap: 'AI颜值变现 · 极简一键出九宫格大片与氛围转场',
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
      cap: 'AI微短剧带货 Beta · 街拍成本做影视级 AI 定制短剧与品牌软植',
    },
  };

  const BIZ_DATA = {
    ecommerce: {
      tag: '01 · AI电商图片（批量出图）',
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
      label: 'AI电商图片样片 · 成衣批量商拍与上身拟合',
      ctaHref: '/free-creation?module=ecommerce-vision',
      ctaLabel: '进入 AI电商图片 →',
    },
    shortvideo: {
      tag: 'AI短视频带货',
      title: '服装短视频爆款换装复刻、口播视频、爆款复刻、直播间独立成流',
      desc: '四大高频短视频带货工作流各自独立，点击任一入口直接进入专属流程，一键生成爆款挂车带货成片。',
      bullets: [
        ['服装短视频爆款换装复刻', '找对标参考视频，一键换成自家衣服，直出爆款挂车视频'],
        ['口播视频', '信息流真人讲解与美妆口红高反光微距同步直出'],
        ['爆款复刻', '内置 57 套高转化商业动作，一键替换自家商品'],
        ['直播间', 'AI 虚拟人与实景直播间搭建、脚本及高转化切片'],
      ],
      video: '/static/mira/cover/film-city-original.mp4',
      poster: '/static/mira/cover/still-city-original.png',
      label: 'AI短视频带货样片 · 服装短视频爆款换装复刻直出',
      ctaHref: '/free-creation?module=shortvideo-hub',
      ctaLabel: '进入 AI短视频带货 →',
    },
    beauty: {
      tag: 'AI颜值变现',
      title: '极简操作，一键生成九宫格大片与颜值转场',
      desc: '专为高颜值博主与素人起号打造的独立变现模块。无需复杂提示词与参数调试，上传一张自拍即可一键直出高质感九宫格美学大片与爆款氛围感转场视频。',
      bullets: [
        ['一键九宫格大片', '同套光影与风格连出 9 张社媒高赞精修大片'],
        ['颜值转场 / 氛围复刻', '一键复刻热门卡点变装与高级氛围运镜'],
        ['零门槛快速上手', '选风格、传照片、一键出片，素人也能轻松起号'],
        ['独立模块清晰聚焦', '专注个人形象与高转化主页打造'],
      ],
      video: '/static/mira/cover/film-06-original.mp4',
      poster: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
      label: 'AI颜值变现样片 · 氛围感颜值转场',
      ctaHref: '/free-creation?module=beauty-agent',
      ctaLabel: '进入 AI颜值变现 →',
    },
    drama: {
      tag: 'AI微短剧带货',
      title: '用拍街拍的成本，做影视级 AI 定制短剧与品牌软植',
      desc: '面向品牌方与头部 IP 的旗舰定制短剧工作流。整合多集人物锁脸与影视级表演管线，让产品在沉浸剧情中自然入戏，实现从定制微短剧曝光到矩阵挂车的商业闭环。',
      bullets: [
        ['街拍成本做影视级短剧', '大幅压缩传统剧组置景、档期与后期周期'],
        ['多集角色锁脸连贯', '跨多集剧情保持艺人或虚拟人 IP 面容稳定'],
        ['品牌定制剧情自然软植', '产品卖点融入高光桥段，种草丝滑不跳戏'],
        ['全流程分镜可控', '支持脚本拆解、角色设定与样片即时预览'],
      ],
      video: '/static/mira/cover/film-dusk-original.mp4',
      poster: '/static/mira/cover/still-dusk-original.png',
      label: 'AI微短剧带货 · 品牌定制影视级微短剧',
      ctaHref: '/free-creation?module=drama-studio',
      ctaLabel: '进入 AI微短剧带货 →',
    },
  };

  /* Studio (/free-creation) 2×2 Independent Workflow Hub + Dedicated Per-Workflow Screens */
  const STUDIO_MODULES = {
    'ecommerce-vision': {
      name: 'AI电商图片',
      subtabs: [
        {
          id: 'lockface-shoot',
          label: '锁脸商拍',
          desc: '上传成衣图并锁定品牌专属模特面容，批量生成统一风格的高定男女装商拍大片。',
          steps: ['上传成衣图', '锁定品牌模特', '批量出商拍大片'],
          mode: 'image',
          img: '/static/miraduo/v2/media/creative-cover.jpg',
          slots: [
            { step: '01', title: '上传服装图', hint: '支持平铺、挂拍或人台成衣原图', action: 'upload' },
            { step: '02', title: '选择锁脸模特', hint: '从主体库选择品牌固定人像 ID', action: 'assets' },
            { step: '03', title: '拍摄棚景与光影', hint: '棚拍白底 / 都市街拍 / 暖调自然光', action: 'prompt' },
          ],
          prompt: '【AI电商图片 · 锁脸商拍】上传女装/男装平铺图，锁定品牌固定模特面容，生成 4 张自然棚拍与街拍商拍大片，100% 保留面料肌理与版型剪裁。',
        },
        {
          id: 'flatlay-fit',
          label: '平铺人台上身',
          desc: '上传档口平铺或人台实拍图，自动拟合版型上身，彻底省去外拍基地与摄影棚。',
          steps: ['传平铺/人台图', '智能拟合上身', '导出上架主图'],
          mode: 'image',
          img: '/static/miraduo/v2/media/floating-outfit-poster.jpg',
          slots: [
            { step: '01', title: '批量导入平铺图', hint: '单次支持多件男装/女装成衣导入', action: 'upload' },
            { step: '02', title: '设定身材与姿态', hint: '自然站姿、半身展示或正面全身', action: 'assets' },
            { step: '03', title: '主图比例与分辨率', hint: '3:4 电商主图 · 2K/4K 高清直出', action: 'prompt' },
          ],
          prompt: '【AI电商图片 · 平铺人台上身】导入档口平铺或人台成衣图，自动拟合上身并批量输出男装/女装高转化电商主图，省去外拍基地与模特档期。',
        },
        {
          id: 'category-set',
          label: '14 类目详情组图',
          desc: '选定商品类目并上传主图，一键生成全身、侧面、面料微距与氛围完整详情页组图。',
          steps: ['选商品类目', '上传单件主图', '一键出全套组图'],
          mode: 'image',
          img: '/static/miraduo/v2/media/pale-stone-v3.png',
          slots: [
            { step: '01', title: '上传商品原图', hint: '系统自动识别领口、剪裁与面料纹理', action: 'upload' },
            { step: '02', title: '选择 14 类目模板', hint: '大衣 / 针织 / 连衣裙 / 男装夹克等', action: 'assets' },
            { step: '03', title: '勾选输出机位', hint: '正面全身 + 侧面轮廓 + 面料微距特写', action: 'prompt' },
          ],
          prompt: '【AI电商图片 · 14 类目详情组图】一键输出电商详情页完整组图：正面全身、侧面轮廓、面料微距细节与场景氛围图，统一商业白棚与暖调光影。',
        },
        {
          id: 'commerce-poster',
          label: '12 类商业海报',
          desc: '上传商品主图并输入活动主题，自动生成大促首图与主视觉海报，预留干净排版区。',
          steps: ['传商品主图', '选海报版式', '直出 4K 主视觉'],
          mode: 'image',
          img: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
          slots: [
            { step: '01', title: '上传核心单品图', hint: '自动抠图融合光影与空间景深', action: 'upload' },
            { step: '02', title: '选 12 类海报模板', hint: '季节焕新 / 限时满减 / 旗舰首屏', action: 'assets' },
            { step: '03', title: '排版留白与文案', hint: '自动预留标题区，避免遮挡主体', action: 'prompt' },
          ],
          prompt: '【AI电商图片 · 12 类商业海报】基于服装主图自动生成春季焕新电商主视觉海报与大促首图，预留干净排版留白，直出 4K 高清图。',
        },
      ],
    },
    'shortvideo-hub': {
      name: 'AI短视频带货',
      subtabs: [
        {
          id: 'apparel-swap',
          label: '服装短视频爆款换装复刻',
          desc: '找对标爆款参考视频，一键换成自家衣服，自动贴合面料版型，直出爆款挂车带货视频。',
          steps: ['找对标参考', '一键换自家衣服', '直出爆款带货视频'],
          mode: 'video',
          nativeHref: '/production',
          img: '/static/mira/cover/still-city-original.png',
          slots: [
            { step: '01', title: '上传对标爆款参考视频', hint: '导入想复刻的同行爆款服装视频或动作运镜', action: 'upload' },
            { step: '02', title: '上传自家衣服图', hint: '支持平铺、挂拍、人台或实拍成衣，一键替换上身', action: 'upload' },
            { step: '03', title: '选定出镜人物 / 模特', hint: '锁定品牌固定模特形象，直出爆款挂车带货视频', action: 'assets' },
          ],
          prompt: '【服装短视频爆款换装复刻】以对标爆款参考视频的动作与运镜为蓝本，一键换成自家新款成衣，精准贴合面料垂坠感与真实肤色，直出爆款挂车带货视频。',
        },
        {
          id: 'talking-video',
          label: '口播视频',
          desc: '输入卖点脚本并选定出镜人与音色，唇形精准同步，支持信息流带货与美妆微距特写。',
          steps: ['写卖点脚本', '选人像音色', '生成口播成片'],
          mode: 'video',
          nativeHref: '/talking-workflow',
          img: '/static/miraduo/v2/media/lipstick-poster.jpg',
          slots: [
            { step: '01', title: '上传产品特写 / 卖点图', hint: '支持美妆口红、护肤品与日用好物素材', action: 'upload' },
            { step: '02', title: '选定口播人物与音色', hint: '匹配真人自然情绪语调，音画唇形同步', action: 'assets' },
            { step: '03', title: '口播脚本与节奏', hint: '前 3 秒痛点钩子 + 核心卖点 + 引导下单', action: 'prompt' },
          ],
          prompt: '【口播视频】高反光丝绒口红微距特写衔接真人自然口播讲解核心卖点，音画唇形精准同步，直接输出信息流挂车带货成片。',
        },
        {
          id: 'viral-clone',
          label: '爆款复刻',
          desc: '选用 57 套高转化商业动作与运镜模板，一键替换为自家商品与模特，快速复刻爆量视频。',
          steps: ['选 57 套动作', '换自家商品', '1:1 复刻出片'],
          mode: 'video',
          nativeHref: '/viral-library',
          img: '/static/miraduo/v2/media/camera-first.jpg',
          slots: [
            { step: '01', title: '上传自家商品素材', hint: '服装、包袋、美妆或配饰均可一键替换', action: 'upload' },
            { step: '02', title: '锁定 57 套动作模板', hint: '按品类筛选高完播率爆款镜头与运镜节奏', action: 'assets' },
            { step: '03', title: '风格微调与投流比例', hint: '9:16 竖屏高清，适配抖音/小红书/视频号', action: 'prompt' },
          ],
          prompt: '【爆款复刻】调用 57 套高转化爆款动作库中的热门转身与悬浮展示运镜模板，1:1 替换为自家商品成衣，前 3 秒强吸睛直出投流视频。',
        },
        {
          id: 'live-room',
          label: '直播间',
          desc: '选定实景或虚拟带货直播间，配置挂车商品与循环话术，一键输出 24H 高清直播切片。',
          steps: ['选直播布景', '配商品主播', '生成直播切片'],
          mode: 'video',
          img: '/static/miraduo/v2/media/creative-cover.jpg',
          slots: [
            { step: '01', title: '上传挂车商品与主图', hint: '支持多款服饰/单品轮播展示细节', action: 'upload' },
            { step: '02', title: '选主播形象与直播景别', hint: '暖调实景棚 / 极简档口 / 品牌旗舰直播间', action: 'assets' },
            { step: '03', title: '循环讲解脚本与切片', hint: '自然展示面料版型并输出高转化切片视频', action: 'prompt' },
          ],
          prompt: '【直播间】搭建高质感暖调实景服装带货直播间，主播自然展示版型细节并配合挂车卖点讲解，输出可 24 小时循环播出的高清直播片段与切片。',
        },
      ],
    },
    'beauty-agent': {
      name: 'AI颜值变现',
      subtabs: [
        {
          id: 'nine-grid',
          label: '一键九宫格',
          desc: '上传一张本人自拍，自动锁定真实五官特征，一键连出 9 张统一高奢杂志光影的社媒大片。',
          steps: ['上传一张自拍', '锁定真实五官', '连出 9 张质感大片'],
          mode: 'image',
          img: '/static/miraduo/v2/media/mira-fashion-city-v1.png',
          slots: [
            { step: '01', title: '上传本人清晰自拍', hint: '正面自然光人像，高度保留本人辨识度', action: 'upload' },
            { step: '02', title: '选择大片光影风格', hint: '杂志棚拍 / 胶片街拍 / 暮色氛围感', action: 'assets' },
            { step: '03', title: '生成九宫格成套构图', hint: '远中近景自动搭配，直出小红书高赞组图', action: 'prompt' },
          ],
          prompt: '【一键九宫格】上传一张本人自拍，自动锁定五官特征，一键连出 9 张统一高奢杂志光影与氛围感构图的九宫格大片。',
        },
        {
          id: 'beauty-transition',
          label: '颜值转场',
          desc: '选定热门卡点变装与氛围感运镜，零参数门槛一键复刻吸睛短视频，助力博主与素人快速起号。',
          steps: ['传照片或片段', '选热门变装运镜', '直出氛围感视频'],
          mode: 'video',
          img: '/static/miraduo/v2/media/lipstick-poster.jpg',
          slots: [
            { step: '01', title: '上传人像照片或素材', hint: '支持单张照片或前后两套造型图对比', action: 'upload' },
            { step: '02', title: '选定氛围转场节奏', hint: '蓝调回眸 / 霓虹卡点 / 复古电影慢门', action: 'assets' },
            { step: '03', title: '一键输出 9:16 视频', hint: '丝滑光影衔接，自带爆款完播节奏', action: 'prompt' },
          ],
          prompt: '【颜值转场】一键复刻热门蓝调霓虹回眸变装转场，丝滑光影衔接，零参数调校直接输出高赞吸睛短视频。',
        },
      ],
    },
    'drama-studio': {
      name: 'AI微短剧带货',
      subtabs: [
        {
          id: 'drama-showcase',
          label: '标杆短剧展厅',
          desc: '预览影视级 AI 定制微短剧样片，体验街拍成本拍出的电影宽容度与商品自然入戏效果。',
          steps: ['预览标杆样片', '拆解镜头与节奏', '复用同款微短剧风格'],
          mode: 'video',
          img: '/static/mira/cover/still-dusk-original.png',
          slots: [
            { step: '01', title: '上传品牌植入单品', hint: '让商品自然融入剧情高光桥段', action: 'upload' },
            { step: '02', title: '选择主角虚拟人/艺人', hint: '跨日景夜景稳定锁脸不漂移', action: 'assets' },
            { step: '03', title: '设定剧情情绪与景别', hint: '35mm 电影光影、微表情对手戏直出', action: 'prompt' },
          ],
          prompt: '【标杆短剧展厅】生成影视级品牌定制微短剧片段：暮色天际线双人对手戏，自然切入品牌核心单品特写，以街拍成本呈现电影级质感。',
        },
        {
          id: 'drama-storyboard',
          label: '定制短剧分镜',
          desc: '输入品牌核心卖点与人物设定，自动拆解多集高钩子剧情分镜，锁定角色面容并自然软植商品。',
          steps: ['定角色与卖点', '自动拆多集分镜', '连贯锁脸出片'],
          mode: 'video',
          img: '/static/miraduo/v2/media/floating-outfit-poster.jpg',
          slots: [
            { step: '01', title: '上传角色定妆与商品', hint: '建立多集统一的人物与商品资产', action: 'upload' },
            { step: '02', title: '选择剧集集数与钩子', hint: '支持 3-16 集连载结构与软植节点规划', action: 'assets' },
            { step: '03', title: '生成分镜脚本与样片', hint: '逐镜可控，直接进入成片渲染', action: 'prompt' },
          ],
          prompt: '【定制短剧分镜】输入品牌核心卖点与人物设定，自动拆解 3 集高钩子短剧分镜，锁定多集角色面容一致性与自然软植入桥段。',
        },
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
    /* 1. Single-rAF Scroll Engine (Display-Matched 60Hz/120Hz Parallax) */
    const scrollBeam = document.getElementById('cos-scroll-beam');
    const heroMedia = [...document.querySelectorAll('main.cover .cos-cover-stage')];
    const heroCenter = document.querySelector('.cos-hero-center');
    const bentoCards = [...document.querySelectorAll('.cos-pb-card')].map((card) => ({
      card,
      media: card.querySelector('.cos-pb-media'),
    }));

    /* 1a. Dual-Buffer Display-Synced HD Cover Video Engine + Left/Right Arrows */
    const vidA = document.getElementById('cos-film-a');
    const vidB = document.getElementById('cos-film-b');
    const coverPrev = document.getElementById('cos-cover-prev');
    const coverNext = document.getElementById('cos-cover-next');
    if (vidA && vidB) {
      let filmIdx = 0;
      let activeBuf = vidA;
      let standbyBuf = vidB;
      let switching = false;

      const ensurePlay = (v) => {
        if (!v) return;
        v.muted = true;
        v.playsInline = true;
        v.loop = true;
        const p = v.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      };

      const prewarmStandby = (nextIndex) => {
        const nextFilm = HERO_FILMS[(nextIndex + HERO_FILMS.length) % HERO_FILMS.length];
        if (!nextFilm) return;
        if (standbyBuf.dataset.filmSrc !== nextFilm.video) {
          standbyBuf.dataset.filmSrc = nextFilm.video;
          standbyBuf.poster = nextFilm.poster;
          standbyBuf.src = nextFilm.video;
          standbyBuf.load();
        }
      };

      activeBuf.dataset.filmSrc = HERO_FILMS[0].video;
      ensurePlay(activeBuf);
      activeBuf.addEventListener('canplay', () => ensurePlay(activeBuf), { once: true });
      prewarmStandby(1);

      /* Prevent legacy hidden #film (if touched by mira-cover.js) from double-decoding GPU frames */
      const legacyFilm = document.getElementById('film');
      if (legacyFilm) {
        legacyFilm.pause();
        legacyFilm.addEventListener('play', () => legacyFilm.pause());
      }

      const switchCoverFilm = (delta) => {
        if (switching) return;
        switching = true;
        filmIdx = (filmIdx + delta + HERO_FILMS.length) % HERO_FILMS.length;
        const target = HERO_FILMS[filmIdx];
        const incoming = standbyBuf;
        const outgoing = activeBuf;

        if (incoming.dataset.filmSrc !== target.video) {
          incoming.dataset.filmSrc = target.video;
          incoming.poster = target.poster;
          incoming.src = target.video;
          incoming.load();
        }
        incoming.currentTime = 0;

        let committed = false;
        const commitSwap = () => {
          if (committed) return;
          committed = true;
          requestAnimationFrame(() => {
            incoming.classList.add('is-active');
            outgoing.classList.remove('is-active');
            activeBuf = incoming;
            standbyBuf = outgoing;
            window.setTimeout(() => {
              outgoing.pause();
              switching = false;
              prewarmStandby(filmIdx + 1);
            }, 640);
          });
        };

        ensurePlay(incoming);
        if (typeof incoming.requestVideoFrameCallback === 'function') {
          incoming.requestVideoFrameCallback(() => commitSwap());
        } else if (incoming.readyState >= 2) {
          commitSwap();
        } else {
          incoming.addEventListener('playing', commitSwap, { once: true });
          incoming.addEventListener('canplay', commitSwap, { once: true });
        }
        window.setTimeout(commitSwap, 340);
      };

      coverPrev?.addEventListener('click', () => switchCoverFilm(-1));
      coverNext?.addEventListener('click', () => switchCoverFilm(1));
      document.addEventListener('keydown', (e) => {
        if (e.target?.closest?.('input, textarea, select')) return;
        if (e.key === 'ArrowLeft') switchCoverFilm(-1);
        else if (e.key === 'ArrowRight') switchCoverFilm(1);
      });
    }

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

    /* 1b. Hero Vertical Rolling Headline (5 Hooks + 用 miraduo) */
    const rotTrack = document.getElementById('cos-hero-rotator-track');
    if (rotTrack && !RM) {
      const SLIDES = 5;
      let idx = 0;
      let rotPaused = false;
      const stepRotator = () => {
        if (rotPaused) return;
        idx += 1;
        rotTrack.classList.remove('is-instant');
        rotTrack.style.transform = `translate3d(0, calc(${-idx} * var(--rot-h)), 0)`;
      };
      rotTrack.addEventListener('transitionend', () => {
        if (idx >= SLIDES) {
          idx = 0;
          rotTrack.classList.add('is-instant');
          rotTrack.style.transform = 'translate3d(0, 0, 0)';
          void rotTrack.offsetHeight;
          rotTrack.classList.remove('is-instant');
        }
      });
      const heroWrap = rotTrack.closest('.cos-hero-h1-wrap');
      heroWrap?.addEventListener('mouseenter', () => { rotPaused = true; });
      heroWrap?.addEventListener('mouseleave', () => { rotPaused = false; });
      window.setInterval(stepRotator, 2600);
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
        showFluidToast(`已切换样片「${f.name}」`, '正在播放');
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

          const magEl = lastE.target?.closest?.('.cos-cta-pill, .cos-prompt-go, .cos-glass-pill, #creation-send');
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

  /* 6b. Always-On Brand m Logo Cursor (Homepage Cover ONLY; interior workspace keeps native OS pointer) */
      if (document.body.classList.contains('mira-cover-page') && !document.getElementById('cos-cursor-aura')) {
        const aura = document.createElement('div');
        aura.id = 'cos-cursor-aura';
        aura.className = 'cos-cursor-aura';
        aura.setAttribute('aria-hidden', 'true');
        aura.innerHTML = '<svg class="cos-cursor-m" viewBox="0 0 120 72" aria-hidden="true"><defs><linearGradient id="cos-cm-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E5D1FF"/><stop offset="46%" stop-color="#9A6BFF"/><stop offset="76%" stop-color="#FF7828"/><stop offset="100%" stop-color="#FFD076"/></linearGradient></defs><path fill="url(#cos-cm-grad)" stroke="#FAF8FF" stroke-opacity="0.72" stroke-width="2.2" d="M81.67 5.94C73.82 6.93 67.33 11.15 60.61 19.63 58.73 22 58.21 22.14 57.69 20.42 55.12 11.78 46.47 8.15 35.18 10.97 24.9 13.55 17.64 19.94 16.6 27.34 15.81 32.96 14.22 37.07 9.46 45.81 2.08 59.37 3.91 65.72 15.18 65.67 23.11 65.65 26.47 62.83 28.51 54.49 28.92 52.78 29.2 51.25 29.98 46.34 32.11 32.91 36.66 25.34 42.26 25.91 47.24 26.42 47.31 32.32 42.47 44.76 39.74 51.81 39.15 53.95 39.04 57.2 38.84 63.68 42.69 66.6 50.29 65.72 57.82 64.84 60.36 60.78 61.21 48.28 61.95 37.17 63.54 31.73 67.44 26.9 71.04 22.43 76.25 21.25 78.36 24.42 80.06 26.96 79.64 30.75 76.68 39.81 72.69 52.02 72.61 56.64 76.29 61.32 81 67.3 94.4 67.9 103.03 62.51 112.23 56.77 118.63 44.23 112.56 43.85 111.19 43.76 110.39 44.14 107.47 46.26 102.96 49.53 99.81 50.18 97.68 48.26 95.54 46.33 95.5 43 97.52 35.21 100.01 25.67 100.45 21.96 99.61 17.74 97.98 9.53 90.79 4.8 81.67 5.94Z"/></svg>';
        document.body.appendChild(aura);

        let tx = -120;
        let ty = -120;
        let cursorVisible = false;
        let cursorRaf = false;

        const paintCursor = () => {
          cursorRaf = false;
          if (cursorVisible) {
            aura.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          }
        };

        document.addEventListener('pointermove', (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          tx = e.clientX;
          ty = e.clientY;
          if (!cursorVisible) {
            cursorVisible = true;
            aura.classList.add('is-visible');
            document.documentElement.classList.add('has-brand-cursor');
          }
          if (!cursorRaf) {
            cursorRaf = true;
            requestAnimationFrame(paintCursor);
          }
          const cardHit = e.target?.closest?.('.cos-subtab-card, .cos-quick-card, .cos-news-card, .cos-app-card, .cos-pb-card, .cos-gal-item, .cos-wf-slot');
          const btnHit = e.target?.closest?.('a, button, [role="button"], select, summary');
          const nativeCursorHit = e.target?.closest?.('input[type="text"], input[type="search"], input[type="tel"], input[type="password"], textarea, canvas, #free-creation-canvas');
          aura.classList.toggle('is-card', Boolean(!nativeCursorHit && cardHit));
          aura.classList.toggle('is-link', Boolean(!nativeCursorHit && !cardHit && btnHit));
          aura.classList.toggle('is-text', Boolean(nativeCursorHit));
        }, { passive: true });

        document.addEventListener('pointerdown', () => aura.classList.add('is-down'), { passive: true });
        document.addEventListener('pointerup', () => aura.classList.remove('is-down'), { passive: true });
        document.addEventListener('pointerleave', () => {
          cursorVisible = false;
          aura.classList.remove('is-visible');
        });
      }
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
      'vo-caustic': '当前光影：紫橙凝光 · 紫晶冷阴影与落日渐变橙轮廓光',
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

    /* 11. /free-creation 2×2 Independent Workflow Hub <-> Dedicated Per-Workflow Screen */
    const fcInput = document.getElementById('creation-input');
    const fcMode = document.getElementById('creation-mode');
    const fcGenerateWrap = document.getElementById('free-creation-generate');
    const fcEmptyWelcome = document.getElementById('creation-empty');
    const pageTitleEl = document.getElementById('cos-page-title');
    const subtabsBox = document.getElementById('cos-module-subtabs');
    const subtabsList = document.getElementById('cos-subtab-list');
    const wfStage = document.getElementById('cos-workflow-stage');
    const wfBackBtn = document.getElementById('cos-wf-back');
    const wfTitleEl = document.getElementById('cos-wf-title');
    const wfDescEl = document.getElementById('cos-wf-desc');
    const wfNativeEl = document.getElementById('cos-wf-native');
    const wfSlotsEl = document.getElementById('cos-wf-slots');
    let currentModKey = 'ecommerce-vision';

    function showWorkflowHub(modKey) {
      const cfg = STUDIO_MODULES[modKey] || STUDIO_MODULES['ecommerce-vision'];
      currentModKey = modKey;
      if (pageTitleEl) pageTitleEl.textContent = cfg.name;
      document.title = `${cfg.name} · miraduo`;
      if (subtabsBox) subtabsBox.hidden = false;
      if (wfStage) wfStage.hidden = true;
      if (fcEmptyWelcome) fcEmptyWelcome.hidden = true;
      if (fcGenerateWrap) fcGenerateWrap.hidden = true;
      const url = new URL(location.href);
      url.searchParams.set('module', modKey);
      url.searchParams.delete('workflow');
      history.replaceState(null, '', url);
    }

    function openWorkflow(modKey, wfId) {
      const cfg = STUDIO_MODULES[modKey] || STUDIO_MODULES['ecommerce-vision'];
      const wf = cfg.subtabs.find((item) => item.id === wfId) || cfg.subtabs[0];
      if (!wf) return;
      currentModKey = modKey;
      if (pageTitleEl) pageTitleEl.textContent = `${cfg.name} · ${wf.label}`;
      document.title = `${wf.label} · miraduo`;
      if (subtabsBox) subtabsBox.hidden = true;
      if (fcEmptyWelcome) fcEmptyWelcome.hidden = true;
      if (wfStage) wfStage.hidden = false;
      if (fcGenerateWrap) fcGenerateWrap.hidden = false;
      if (wfBackBtn) wfBackBtn.textContent = `← 返回 ${cfg.name}`;
      if (wfTitleEl) wfTitleEl.textContent = wf.label;
      if (wfDescEl) wfDescEl.textContent = wf.desc;
      if (wfNativeEl) {
        if (wf.nativeHref) {
          wfNativeEl.href = wf.nativeHref;
          wfNativeEl.hidden = false;
        } else {
          wfNativeEl.hidden = true;
        }
      }
      if (wfSlotsEl && Array.isArray(wf.slots)) {
        wfSlotsEl.innerHTML = wf.slots.map((slot) => `
          <button type="button" class="cos-wf-slot cos-glass cos-tilt cos-ripple-host" data-wf-action="${slot.action}">
            <span class="cos-wf-step">${slot.step}</span>
            <strong class="cos-wf-slot-title">${slot.title}</strong>
            <span class="cos-wf-slot-hint">${slot.hint}</span>
          </button>
        `).join('');
        wfSlotsEl.querySelectorAll('.cos-wf-slot').forEach((slotBtn) => {
          slotBtn.addEventListener('click', () => {
            const act = slotBtn.dataset.wfAction;
            if (act === 'upload') document.getElementById('creation-add')?.click();
            else if (act === 'assets') document.getElementById('creation-assets')?.click();
            else if (fcInput) fcInput.focus();
          });
        });
      }
      if (fcMode && wf.mode) {
        fcMode.value = wf.mode;
        fcMode.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (fcInput) {
        fcInput.value = wf.prompt;
        fcInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const url = new URL(location.href);
      url.searchParams.set('module', modKey);
      url.searchParams.set('workflow', wf.id);
      history.replaceState(null, '', url);
    }

    wfBackBtn?.addEventListener('click', () => showWorkflowHub(currentModKey));

    function activateStudioModule(modKey, openWfId = '') {
      const cfg = STUDIO_MODULES[modKey] || STUDIO_MODULES['ecommerce-vision'];
      currentModKey = modKey;
      if (pageTitleEl) pageTitleEl.textContent = cfg.name;
      document.title = `${cfg.name} · miraduo`;
      if (subtabsList) {
        subtabsList.dataset.count = String(cfg.subtabs.length);
        subtabsList.innerHTML = cfg.subtabs.map((st) => `
          <button type="button" role="listitem" class="cos-subtab-card cos-glass cos-tilt cos-ripple-host" data-wf-id="${st.id}">
            <div class="cos-subtab-thumb">
              <img src="${st.img}" alt="${st.label}" loading="lazy">
            </div>
            <div class="cos-subtab-body">
              <div class="cos-subtab-head-row">
                <strong class="cos-subtab-name">${st.label}</strong>
                <span class="cos-subtab-enter" aria-hidden="true">进入工作流 →</span>
              </div>
              <span class="cos-subtab-desc">${st.desc}</span>
              ${Array.isArray(st.steps) ? `<div class="cos-subtab-steps">${st.steps.map((s) => `<span>${s}</span>`).join('<i>→</i>')}</div>` : ''}
            </div>
          </button>
        `).join('');
        subtabsList.querySelectorAll('.cos-subtab-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            const wf = cfg.subtabs.find((item) => item.id === btn.dataset.wfId);
            if (wf && wf.directNavigate && wf.nativeHref) {
              window.location.assign(wf.nativeHref);
              return;
            }
            openWorkflow(modKey, btn.dataset.wfId);
          });
        });
      }
      if (openWfId) {
        openWorkflow(modKey, openWfId);
      } else {
        showWorkflowHub(modKey);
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
          <span data-theme-label>${isDark ? '浅色模式' : '深色模式'}</span>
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
      const params = new URLSearchParams(location.search);
      const urlMod = params.get('module');
      const urlWf = params.get('workflow') || '';
      const qPrompt = params.get('prompt') || '';
      const isAssetDetailPage = /^\/assets\/[^/]+/.test(location.pathname);
      const isNativeDeepLink = Boolean(
        params.get('conversation')
        || params.get('draft')
        || params.get('remix')
        || params.get('view') === 'canvas'
        || isAssetDetailPage
      );
      const initMod = STUDIO_MODULES[urlMod] ? urlMod : 'ecommerce-vision';

      function syncSidebarActive(mk) {
        document.querySelectorAll('#workspace-sidebar .workspace-nav a[aria-current="page"]').forEach((a) => {
          a.removeAttribute('aria-current');
        });
        const hit = document.querySelector(`#workspace-sidebar [data-module-link="${mk}"]`);
        if (hit) hit.setAttribute('aria-current', 'page');
      }

      if (isNativeDeepLink) {
        /* Preserve native conversation / draft / remix / canvas / asset_detail views 100% untouched */
        subtabsBox.hidden = true;
        if (wfStage) wfStage.hidden = true;
      } else {
        activateStudioModule(initMod, qPrompt && !urlWf ? STUDIO_MODULES[initMod].subtabs[0].id : urlWf);
        syncSidebarActive(initMod);
      }

      document.querySelectorAll('#workspace-sidebar [data-module-link]').forEach((link) => {
        link.addEventListener('click', (e) => {
          if (isNativeDeepLink) return;
          e.preventDefault();
          const mk = link.dataset.moduleLink;
          activateStudioModule(mk, '');
          syncSidebarActive(mk);
        });
      });
    }

    if (fcInput) {
      const qPrompt = new URLSearchParams(location.search).get('prompt');
      if (qPrompt) {
        fcInput.value = qPrompt;
        fcInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
