(() => {
  const REPO = 'foreversimon/Chatalorie';
  const REPO_URL = `https://github.com/${REPO}`;
  const FALLBACK_VERSION = 'v0.2.1';
  const FALLBACK_APK_URL = `${REPO_URL}/releases/download/v0.2.1/Chatalorie-v0.2.1-android-arm64.apk`;
  const CACHE_KEY = 'chatalorie_gh_cache_v3';
  const CACHE_TTL_MS = 10 * 60 * 1000;

  let currentLang = 'zh';
  let currentScreen = 'home';
  let currentUsageStep = 0;
  let draftConfirmed = false;
  let planWeekly = false;
  let latestVersion = FALLBACK_VERSION;
  let latestApkUrl = FALLBACK_APK_URL;

  const i18n = {
    zh: {
      navScreens: '界面一览',
      navFeatures: '核心功能',
      navUsage: '主要用法',
      navDownload: '下载安装',
      badge: '开源 · 本地优先 · Flutter 跨端',
      heroTitle1: '拍照、小票或说一句，',
      heroTitle2: '把饮食与训练记成日志',
      heroDesc:
        'Chatalorie 是一款以 AI 对话为入口的健身与营养日志 App。拍餐食或外卖小票、文字或离线语音记录饮食、训练和体重；所有数据保存在本机，AI 模型由你自带 Key 自由配置。',
      ctaStar: 'GitHub 开源仓库',
      starBannerBadge: '开源共建 · 当前',
      starBannerTitle: '如果用着顺手，欢迎留颗 Star',
      starBannerDesc:
        'Chatalorie 完全免费开源、本地存储无广告。觉得它有帮到你的话，在 GitHub 留一颗 Star 或分享你的使用想法，就是对持续维护最好的鼓励。',
      starBannerCta: '顺手留颗 Star',
      starBannerIssue: '提个想法 / Issue',
      heroSubHint1: 'Android ARM64 直链下载 · ',
      heroSubHint2: '查看全部版本与源码运行',
      statStarsLabel: 'GitHub Stars',
      statVersionLabel: '最新版本',
      statLocalValue: '100% 本地',
      statLocalLabel: 'SQLite 存储 · 无自建后端',
      statLangValue: '简 / 繁 / EN',
      statLangLabel: '三语界面与离线语音',
      tabHome: '首页看板',
      tabChat: '拍照记餐',
      tabRecords: '记录明细',
      tabPlans: '摄入方案',
      showEyebrow: '界面功能一览',
      showTitle: '还原真实 App 交互结构的每一页',
      showDesc: '以下均基于 Chatalorie 实际页面结构构建（使用虚构演示数据），完整展现各核心模块。',
      featEyebrow: '核心功能',
      featTitle: '为真实健身与控卡场景打磨的每个细节',
      featDesc: '告别繁琐的逐项搜索与表单录入，同时保留结构化数据的准确性与可控性。',
      usageEyebrow: '主要用法',
      usageTitle: '四步上手，像聊天一样完成全天记录',
      usageDesc: '点击左侧步骤，查看 Chatalorie 的完整使用流程与确认机制。',
      privEyebrow: '隐私与开放生态',
      privTitle: '数据归你所有，模型与数据源完全自主',
      privDesc: '没有云端强制同步、没有账号绑定，所有敏感凭证均保存在系统安全存储中。',
      dlEyebrow: '下载与安装',
      dlTitle: '获取 Chatalorie',
      dlDesc: '点击下方按钮直接下载最新版 Android APK，或使用 Flutter 3.50+ 从源码本地构建运行。',
      dlAllReleases: '查看全部发行版',
      sourceTitle: '从源码运行',
      sourceDesc: '需要 Flutter 3.50 或更新的稳定版。初始化脚本会自动生成 Android / iOS 平台目录与权限配置。',
      copy: '复制',
      copied: '已复制',
      footerWechat: '微信交流：windsyouarethehero',
      footerWechatCopied: '已复制微信号：windsyouarethehero',
    },
    en: {
      navScreens: 'UI Tour',
      navFeatures: 'Features',
      navUsage: 'How to Use',
      navDownload: 'Download',
      badge: 'Open Source · Local-First · Flutter',
      heroTitle1: 'Snap a meal, receipt, or say it,',
      heroTitle2: 'log nutrition & training in chat',
      heroDesc:
        'Chatalorie is a local-first, chat-based nutrition and training journal. Snap food or takeout receipts, type, or use offline voice to log meals, workouts, and weight—stored privately on your device with your own AI API key.',
      ctaStar: 'GitHub Repo',
      starBannerBadge: 'Open Source ·',
      starBannerTitle: 'Enjoying Chatalorie? Leave a Star on GitHub',
      starBannerDesc:
        'Chatalorie is free, open-source, local-first, and ad-free. If it helps with your daily logs, a Star or idea on GitHub means a lot.',
      starBannerCta: 'Leave a Star',
      starBannerIssue: 'Share an Idea / Issue',
      heroSubHint1: 'Direct Android ARM64 APK · ',
      heroSubHint2: 'All releases & build from source',
      statStarsLabel: 'GitHub Stars',
      statVersionLabel: 'Latest Release',
      statLocalValue: '100% Local',
      statLocalLabel: 'SQLite · Zero Backend',
      statLangValue: '简 / 繁 / EN',
      statLangLabel: 'Trilingual & Offline Voice',
      tabHome: 'Dashboard',
      tabChat: 'Photo Log',
      tabRecords: 'Records',
      tabPlans: 'Plans',
      showEyebrow: 'Interface Tour',
      showTitle: 'Every module, faithfully modeled with demo data',
      showDesc: 'Interactive previews reflecting the actual Chatalorie app architecture using fictional sample data.',
      featEyebrow: 'Features',
      featTitle: 'Crafted for real-world nutrition and training logs',
      featDesc: 'Skip tedious database forms while keeping structured accuracy and full confirmation.',
      usageEyebrow: 'Workflow',
      usageTitle: 'Four steps to log your entire day effortlessly',
      usageDesc: 'Select a step on the left to inspect each workflow and confirmation safeguard.',
      privEyebrow: 'Privacy & Open Ecosystem',
      privTitle: 'Your data stays on your device, your model stays your choice',
      privDesc: 'No mandatory cloud accounts. API keys live in system secure storage and never leave in JSON backups.',
      dlEyebrow: 'Download',
      dlTitle: 'Get Chatalorie',
      dlDesc: 'Download the latest Android APK directly, or build from source with Flutter 3.50+.',
      dlAllReleases: 'All Releases',
      sourceTitle: 'Run from Source',
      sourceDesc: 'Requires Flutter 3.50+ stable. The bootstrap script configures Android & iOS platform directories and permissions.',
      copy: 'Copy',
      copied: 'Copied',
      footerWechat: 'WeChat: windsyouarethehero',
      footerWechatCopied: 'Copied: windsyouarethehero',
    },
  };

  const usageStepsData = [
    {
      num: '01',
      titleZh: '填写身体资料，自动估算代谢与连接模型',
      titleEn: 'Set Body Profile & Connect Your AI Model',
      subZh: '自动计算基础代谢（BMR）与日常消耗（TDEE），在设置中填入 DeepSeek 或自定义 API Key。',
      subEn: 'Auto-calculates BMR & TDEE; add your DeepSeek or custom OpenAI-compatible API key in Settings.',
      tagZh: '身体资料 · 模型连接',
      tagEn: 'Body Profile · Model Setup',
      promptLabelZh: '示例代谢估算（Mifflin–St Jeor）',
      promptLabelEn: 'Sample Metabolism Estimate (Mifflin–St Jeor)',
      promptZh: '示例：基础代谢 1680 kcal · 日常消耗 2350 kcal → 建议摄入 2100 kcal\n随后在「设置 → 模型连接」填入 API Key，点击测试连接通过即可开始对话。',
      promptEn: 'Sample: BMR 1680 kcal · Daily TDEE 2350 kcal → Target 2100 kcal\nThen configure your API key in Settings → Model Connection and verify connectivity.',
      rowsZh: [
        ['目标模式', '减脂 / 维持 / 增肌 一键切换'],
        ['模型连接', 'DeepSeek 预设或自定义 OpenAI 兼容 URL'],
        ['凭证安全', 'API Key 存系统安全存储，不随备份导出'],
      ],
      rowsEn: [
        ['Goal Presets', 'Cut / Maintain / Bulk'],
        ['AI Providers', 'DeepSeek preset or custom HTTPS URL'],
        ['Key Security', 'Stored in system Keystore/Keychain'],
      ],
      noteZh: '未配置 AI 模型或离线状态下，仍可通过记录页手动补录饮食、训练与体重。',
      noteEn: 'Manual logging remains available anytime even without an AI key or internet.',
    },
    {
      num: '02',
      titleZh: '拍食物 / 外卖小票，或离线语音记饮食',
      titleEn: 'Snap Food or Receipts, or Speak to Log Meals',
      subZh: '支持文字、拍照、外卖小票与离线语音，生成「待确认草稿卡」，核对后再写入日志。',
      subEn: 'Recognizes meals, takeout receipts, text, or offline voice into a draft card before saving.',
      tagZh: '对话记账 → 确认卡防误写',
      tagEn: 'Chat Logging → Confirmation Card',
      promptLabelZh: '演示示例：发送餐食或外卖小票照片',
      promptLabelEn: 'Demo Example: Sending a Meal or Receipt Photo',
      promptZh: '已发送照片 → AI 自动识别餐食明细并估算份量：\n• 香煎鸡胸肉 (160g) · 260 kcal\n• 糙米杂粮饭 (200g) · 240 kcal\n• 水煮蛋 + 清炒时蔬 · 140 kcal',
      promptEn: 'Photo sent → AI parses items & estimates portions:\n• Grilled Chicken Breast (160g) · 260 kcal\n• Brown Rice (200g) · 240 kcal\n• Boiled Egg + Greens · 140 kcal',
      rowsZh: [
        ['估算合计', '640 kcal（P 52g / C 62g / F 16g）'],
        ['快捷意图', '支持 @记饮食 / @记训练 / @记体重'],
        ['离线语音', '内置 SenseVoiceSmall 本地转写，停说即发'],
      ],
      rowsEn: [
        ['Meal Total', '640 kcal (P 52g / C 62g / F 16g)'],
        ['Quick Mentions', 'Supports @diet / @workout / @weight'],
        ['Offline Voice', 'On-device SenseVoiceSmall + Silero VAD'],
      ],
      noteZh: '点击「确认写入」后实时更新首页热量进度与营养素占比，支持随时编辑修正。',
      noteEn: 'Confirming immediately updates dashboard calories and macro ratios.',
    },
    {
      num: '03',
      titleZh: '日历回看、手动补录与 7 日趋势图表',
      titleEn: 'Calendar Review, Manual Entry & 7-Day Charts',
      subZh: '查看当日剩余热量、三大营养素进度条、7 日热量与宏量堆叠图以及训练容量曲线。',
      subEn: 'Inspect remaining calories, macro progress bars, 7-day charts, and workout volume.',
      tagZh: '记录与趋势 → 确定性统计',
      tagEn: 'Records & Trends → Deterministic Math',
      promptLabelZh: '当日总览与快捷补录',
      promptLabelEn: 'Daily Summary & Quick Logging',
      promptZh: '热量 1,560 / 2,100 kcal（剩余 540）· 支持直接点击「+ 记饮食」「+ 记训练」「+ 记体重」离线补录。',
      promptEn: 'Calories 1,560 / 2,100 kcal (540 left) · Tap + Meal, + Workout, or + Weight anytime offline.',
      rowsZh: [
        ['营养进度', '蛋白质 / 碳水 / 脂肪百分比与克数进度条'],
        ['7 日图表', '热量与目标对比 + 宏量营养 (g) 堆叠柱图'],
        ['训练与体重', '确定性计算负重训练容量 (kg) 与体重变化'],
      ],
      rowsEn: [
        ['Macro Bars', 'Live P / C / F percentages and grams'],
        ['7-Day Charts', 'Calories vs. target & stacked macros'],
        ['Training & Weight', 'Deterministic volume (kg) & weight trend'],
      ],
      noteZh: '所有热量总计、宏量克数与训练容量均由应用内确定性代码计算，避免大模型算术误差。',
      noteEn: 'All calorie sums and training volumes are computed deterministically by the app.',
    },
    {
      num: '04',
      titleZh: '弹性周方案、Token 监控与 JSON 备份',
      titleEn: 'Weekly Plans, Token Cache Stats & JSON Backup',
      subZh: '按星期设置不同热量与碳水比例，监控 API Token 缓存命中率，并随时导出 JSON 备份。',
      subEn: 'Configure weekday-specific macro ratios, monitor API cache hit rates, and export JSON backups.',
      tagZh: '摄入方案 · Token 用量 · 数据包',
      tagEn: 'Plans · Token Usage · Data Packs',
      promptLabelZh: '透明可控的成本与本地数据',
      promptLabelEn: 'Transparent Cost & Local Ownership',
      promptZh: '用量页按今日 / 7 天 / 30 天统计请求次数、缓存命中率、输入输出拆分与按模型消耗；\n数据包页按需下载或浏览 USDA 食材库与 Free Exercise DB 动作库。',
      promptEn: 'Usage tracks requests, prompt cache hit rate, and per-model breakdown;\nPacks lets you download and browse USDA Foods & Free Exercise DB locally.',
      rowsZh: [
        ['摄入方案', '每日相同 / 周一至周日分别设置，多方案切换'],
        ['可选数据包', 'USDA Foundation Foods + Free Exercise DB'],
        ['本地备份', '全量 JSON 导出与合并恢复（自动排除 Key）'],
      ],
      rowsEn: [
        ['Intake Plans', 'Same daily or weekday-specific multi-plan switching'],
        ['Data Packs', 'USDA Foundation Foods + Free Exercise DB'],
        ['Local Backup', 'Full JSON export & transactional merge import'],
      ],
      noteZh: '在对话中也可以查询历史区间记录或提出方案修改建议，修改均需应用内确认生效。',
      noteEn: 'Ask AI to query date ranges or propose plan edits—always confirmed in-app.',
    },
  ];

  function formatBytes(bytes) {
    if (!bytes || Number.isNaN(bytes)) return '';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function renderPhoneScreen() {
    const body = document.getElementById('phoneBody');
    if (!body) return;
    const zh = currentLang === 'zh';

    if (currentScreen === 'home') {
      const kcal = draftConfirmed ? '2,200' : '1,560';
      const pct = draftConfirmed ? '105%' : '74%';
      body.innerHTML = `
        <div class="ui-appbar">
          <div>
            <div class="ui-greeting">${zh ? '下午好' : 'Good afternoon'}</div>
            <div class="ui-title">Chatalorie</div>
          </div>
          <div class="ui-circle-btn" aria-hidden="true">⚙</div>
        </div>

        <div class="ui-chat-card">
          <svg class="ui-sparkle" width="52" height="52" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
            <path d="M32 4L38 26L60 32L38 38L32 60L26 38L4 32L26 26L32 4Z"/>
          </svg>
          <div class="ui-card-head">
            <span class="ui-sub-title">${zh ? '对话' : 'Chat'}</span>
            <span class="ui-pct-badge num">${pct}</span>
          </div>
          <div style="font-size: 11.5px; color: var(--muted); margin-top: 2px;">${zh ? '拍照或说一句，就能记下这一餐' : 'Snap a photo or say a word to log'}</div>
          <div class="ui-kcal-row">
            <span class="ui-kcal-big num">${kcal}</span>
            <span class="ui-kcal-goal num">/ 2,100 kcal</span>
          </div>
          <div class="ui-chat-bottom">
            <div style="flex: 1;">
              <div class="ui-pcf-bar">
                <div style="width: 30%; background: var(--accent);"></div>
                <div style="width: 44%; background: var(--amber);"></div>
                <div style="width: 26%; background: var(--violet);"></div>
              </div>
              <div class="ui-pcf-legend num">
                <span style="color: var(--accent);"><i class="ui-dot" style="background: var(--accent);"></i>P ${draftConfirmed ? '170' : '118'}g</span>
                <span style="color: var(--amber);"><i class="ui-dot" style="background: var(--amber);"></i>C ${draftConfirmed ? '227' : '165'}g</span>
                <span style="color: var(--violet);"><i class="ui-dot" style="background: var(--violet);"></i>F ${draftConfirmed ? '64' : '48'}g</span>
              </div>
            </div>
            <div class="ui-cam-btn" title="${zh ? '拍照记餐' : 'Camera'}">📷</div>
          </div>
        </div>

        <div class="ui-trend-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <div class="ui-card-head">
                <span class="ui-sub-title">${zh ? '趋势' : 'Trend'}</span>
                <span style="font-size: 11px; color: var(--muted);">${zh ? '今日目标 2100' : 'Goal 2100'}</span>
              </div>
              <div class="num" style="font-size: 12px; color: var(--muted); margin-top: 2px;">
                ${zh ? '7日均' : '7d Avg'} <strong style="color: var(--ink);">1,920 kcal</strong>
              </div>
            </div>
            <span style="color: var(--violet); font-size: 18px; font-weight: 800;">↗</span>
          </div>
          <div class="ui-trend-bars">
            ${[
              { d: '11/22', v: '1850', h: 56 },
              { d: '11/23', v: '2040', h: 68 },
              { d: '11/24', v: '1960', h: 62 },
              { d: '11/25', v: '2120', h: 74 },
              { d: '11/26', v: '1890', h: 58 },
              { d: '11/27', v: '2010', h: 66 },
              { d: zh ? '今天' : 'Today', v: draftConfirmed ? '2200' : '1560', h: draftConfirmed ? 80 : 48, today: true },
            ]
              .map(
                (b) => `
              <div class="ui-tbar-col">
                <span class="ui-tbar-val num" style="${b.today ? 'color: var(--amber); font-weight: 700;' : ''}">${b.v}</span>
                <div class="ui-tbar ${b.today ? 'today' : ''}" style="height: ${b.h}%;"></div>
                <span class="ui-tbar-lbl" style="${b.today ? 'color: var(--ink);' : ''}">${b.d}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="ui-mini-grid">
          <div class="ui-mini sky">
            <div>
              <div class="ui-mini-title">${zh ? '用量' : 'Usage'}</div>
              <div class="ui-mini-sub">${zh ? '今日' : 'Today'}</div>
            </div>
            <div class="ui-mini-val num" style="color: var(--sky);">18.6K tokens</div>
            <span class="ui-mini-wm" style="color: var(--sky);">◔</span>
          </div>
          <div class="ui-mini green">
            <div>
              <div class="ui-mini-title">${zh ? '方案' : 'Plan'}</div>
              <div class="ui-mini-sub">${zh ? '每日相同' : 'Daily Same'}</div>
            </div>
            <div class="ui-mini-val num" style="color: #8fe8bd;">2100 kcal</div>
            <span class="ui-mini-wm" style="color: #8fe8bd;">≡</span>
          </div>
          <div class="ui-mini amber">
            <div>
              <div class="ui-mini-title">${zh ? '资料' : 'Profile'}</div>
            </div>
            <div class="ui-mini-val num" style="color: var(--amber);">70 kg</div>
            <span class="ui-mini-wm" style="color: var(--amber);">●</span>
          </div>
          <div class="ui-mini slate">
            <div>
              <div class="ui-mini-title">${zh ? '数据' : 'Packs'}</div>
            </div>
            <div class="ui-mini-val num" style="color: #b7c4bf;">2/2</div>
            <span class="ui-mini-wm" style="color: #b7c4bf;">◫</span>
          </div>
        </div>
      `;
      return;
    }

    if (currentScreen === 'chat') {
      body.innerHTML = `
        <div class="ui-appbar">
          <div class="ui-circle-btn">←</div>
          <div class="ui-pill-switch">
            <span class="active">${zh ? '聊天' : 'Chat'}</span>
            <span>${zh ? '会话' : 'Threads'}</span>
          </div>
          <div class="ui-circle-btn">✎</div>
        </div>

        <div class="ui-chat-wrap">
          <div class="ui-photo-pill">
            <span>🖼</span>
            <span>${zh ? '已发送照片（餐食 / 小票）' : 'Photo sent (Meal / Receipt)'}</span>
          </div>

          <div class="ui-ai-text">
            ${zh ? '已识别照片中的餐食内容，并按常见单人份生成午餐待确认草稿：' : 'Parsed the meal items from your photo into a lunch draft:'}
          </div>

          <div class="ui-draft-card">
            <div class="ui-draft-head">
              <div style="display: flex; align-items: center; gap: 8px;">
                <div class="ui-meal-icon">🍚</div>
                <div>
                  <div style="font-size: 13px; font-weight: 800;">${zh ? '午餐' : 'Lunch'}</div>
                  <div class="num" style="font-size: 10px; color: var(--muted);">2026-11-28</div>
                </div>
              </div>
              <button type="button" class="ui-confirm-btn ${draftConfirmed ? 'confirmed' : ''}" id="mockConfirmBtn">
                ${draftConfirmed ? (zh ? '✓ 已确认' : '✓ Confirmed') : (zh ? '确认写入' : 'Confirm')}
              </button>
            </div>

            <div class="ui-food-item">
              <div>
                <div>${zh ? '香煎鸡胸肉 · 160g' : 'Grilled Chicken · 160g'}</div>
                <div class="ui-food-sub">${zh ? '蛋白质 38g · 碳水 0g · 脂肪 6g · USDA' : 'P 38g · C 0g · F 6g · USDA'}</div>
              </div>
              <strong class="num">260 kcal</strong>
            </div>

            <div class="ui-food-item">
              <div>
                <div>${zh ? '糙米杂粮饭 · 200g' : 'Brown Rice · 200g'}</div>
                <div class="ui-food-sub">${zh ? '蛋白质 6g · 碳水 50g · 脂肪 2g · USDA' : 'P 6g · C 50g · F 2g · USDA'}</div>
              </div>
              <strong class="num">240 kcal</strong>
            </div>

            <div class="ui-food-item">
              <div>
                <div>${zh ? '水煮蛋 + 清炒时蔬' : 'Boiled Egg + Greens'}</div>
                <div class="ui-food-sub">${zh ? '蛋白质 8g · 碳水 12g · 脂肪 8g · AI 估算' : 'P 8g · C 12g · F 8g · AI Est.'}</div>
              </div>
              <strong class="num">140 kcal</strong>
            </div>

            <div class="ui-total-pill num">${zh ? '估算合计 640 kcal' : 'Estimated Total 640 kcal'}</div>
            <div class="num" style="font-size: 10.5px; color: var(--muted);">
              ${zh ? '蛋白质 52g · 碳水 62g · 脂肪 16g' : 'Protein 52g · Carbs 62g · Fat 16g'}
            </div>
          </div>

          <div class="ui-chat-bar">
            <span style="font-size: 16px; color: var(--ink);">+</span>
            <span>${zh ? '记饮食、训练、体重，或直接提问...' : 'Log meal, workout, weight, or ask...'}</span>
            <div class="ui-voice-btn" title="${zh ? '离线语音' : 'Offline Voice'}">ılı</div>
          </div>
        </div>
      `;
      const btn = document.getElementById('mockConfirmBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          draftConfirmed = !draftConfirmed;
          renderPhoneScreen();
        });
      }
      return;
    }

    if (currentScreen === 'records') {
      body.innerHTML = `
        <div class="ui-appbar">
          <div class="ui-appbar-left">
            <div class="ui-circle-btn">←</div>
            <div class="ui-sub-title">${zh ? '记录与趋势' : 'Records & Trends'}</div>
          </div>
        </div>

        <div class="ui-surface">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <strong class="num" style="font-size: 14px;">2026-11</strong>
            <span style="font-size: 11px; padding: 3px 9px; border-radius: 99px; background: var(--raised); color: var(--muted);">${zh ? '今天' : 'Today'}</span>
          </div>
          <div class="ui-cal-row num">
            ${[
              { w: zh ? '一' : 'M', d: 23 },
              { w: zh ? '二' : 'T', d: 24 },
              { w: zh ? '三' : 'W', d: 25 },
              { w: zh ? '四' : 'T', d: 26 },
              { w: zh ? '五' : 'F', d: 27 },
              { w: zh ? '六' : 'S', d: 28, active: true },
              { w: zh ? '日' : 'S', d: 29 },
            ]
              .map(
                (c) => `
              <div class="ui-cal-cell ${c.active ? 'active' : ''}">
                <span>${c.w}</span>
                <strong>${c.d}</strong>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="ui-surface">
          <div class="ui-stat-pair num">
            <div class="ui-stat-tile">
              <div style="font-size: 10.5px; color: var(--muted);">${zh ? '热量' : 'Calories'}</div>
              <div style="font-size: 18px; font-weight: 800; margin: 2px 0;">1,560 <span style="font-size: 11px; color: var(--muted);">/ 2100</span></div>
              <div style="font-size: 10.5px; color: var(--accent);">${zh ? '剩余 540' : '540 left'}</div>
            </div>
            <div class="ui-stat-tile">
              <div style="font-size: 10.5px; color: var(--muted);">${zh ? '当前体重' : 'Weight'}</div>
              <div style="font-size: 18px; font-weight: 800; margin: 2px 0;">70.0 <span style="font-size: 11px; color: var(--muted);">kg</span></div>
              <div style="font-size: 10.5px; color: var(--muted);">${zh ? '记录条数: 3' : 'Entries: 3'}</div>
            </div>
          </div>

          <div class="ui-prog-row num">
            <div style="display: flex; justify-content: space-between;">
              <span>${zh ? '蛋白质' : 'Protein'} <strong style="color: var(--accent);">30.2%</strong></span>
              <span style="color: var(--muted);">118g / 158g</span>
            </div>
            <div class="ui-prog-track"><div class="ui-prog-fill" style="width: 75%; background: var(--accent);"></div></div>
          </div>

          <div class="ui-prog-row num">
            <div style="display: flex; justify-content: space-between;">
              <span>${zh ? '碳水' : 'Carbs'} <strong style="color: var(--amber);">42.3%</strong></span>
              <span style="color: var(--muted);">165g / 236g</span>
            </div>
            <div class="ui-prog-track"><div class="ui-prog-fill" style="width: 70%; background: var(--amber);"></div></div>
          </div>

          <div class="ui-prog-row num">
            <div style="display: flex; justify-content: space-between;">
              <span>${zh ? '脂肪' : 'Fat'} <strong style="color: var(--violet);">27.5%</strong></span>
              <span style="color: var(--muted);">48g / 58g</span>
            </div>
            <div class="ui-prog-track"><div class="ui-prog-fill" style="width: 82%; background: var(--violet);"></div></div>
          </div>

          <div class="ui-quick-actions">
            <div class="ui-qbtn primary">+ ${zh ? '记饮食' : 'Meal'}</div>
            <div class="ui-qbtn">+ ${zh ? '记训练' : 'Workout'}</div>
            <div class="ui-qbtn">+ ${zh ? '记体重' : 'Weight'}</div>
          </div>
        </div>
      `;
      return;
    }

    // Plans Screen
    const kcal = planWeekly ? 2350 : 2100;
    const cPct = planWeekly ? 52 : 45;
    const pPct = planWeekly ? 28 : 30;
    const fPct = planWeekly ? 20 : 25;
    const cG = Math.round((kcal * cPct) / 100 / 4);
    const pG = Math.round((kcal * pPct) / 100 / 4);
    const fG = Math.round((kcal * fPct) / 100 / 9);

    body.innerHTML = `
      <div class="ui-appbar">
        <div class="ui-appbar-left">
          <div class="ui-circle-btn">←</div>
          <div class="ui-sub-title">${zh ? '摄入方案' : 'Intake Plans'}</div>
        </div>
        <span style="padding: 5px 10px; border-radius: 99px; background: var(--accent); color: var(--on-accent); font-size: 11px; font-weight: 800;">+ ${zh ? '新建方案' : 'New'}</span>
      </div>

      <div class="ui-surface">
        <div style="font-size: 11px; color: var(--muted);">${zh ? '执行周期（点击切换示例）' : 'Schedule (tap to toggle)'}</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; background: var(--canvas); padding: 4px; border-radius: 99px;">
          <button type="button" id="planDailyBtn" style="padding: 6px; border-radius: 99px; border: none; font-size: 11px; font-weight: 700; background: ${!planWeekly ? 'var(--raised)' : 'transparent'}; color: ${!planWeekly ? 'var(--ink)' : 'var(--muted)'};">
            ${zh ? '每日相同' : 'Daily Same'}
          </button>
          <button type="button" id="planWeeklyBtn" style="padding: 6px; border-radius: 99px; border: none; font-size: 11px; font-weight: 700; background: ${planWeekly ? 'var(--raised)' : 'transparent'}; color: ${planWeekly ? 'var(--ink)' : 'var(--muted)'};">
            ${zh ? '周一到周日分别设置' : 'By Weekday'}
          </button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 12.5px; font-weight: 700;">${zh ? '三大营养素比例' : 'Macro Ratio'}</span>
          <span class="ui-pct-badge num">100%</span>
        </div>

        <div class="ui-pcf-bar" style="margin: 0;">
          <div style="width: ${cPct}%; background: var(--amber);"></div>
          <div style="width: ${pPct}%; background: var(--accent);"></div>
          <div style="width: ${fPct}%; background: var(--violet);"></div>
        </div>

        <div class="num" style="font-size: 11.5px;">
          <div style="display: flex; justify-content: space-between;"><span><i class="ui-dot" style="background: var(--amber);"></i> ${zh ? '碳水' : 'Carbs'}</span><span>${cPct}% · ${cG}g</span></div>
          <div class="ui-slider-track"><div class="ui-slider-fill" style="width: ${cPct}%; background: var(--amber);"><div class="ui-slider-thumb" style="background: var(--amber);"></div></div></div>
        </div>

        <div class="num" style="font-size: 11.5px;">
          <div style="display: flex; justify-content: space-between;"><span><i class="ui-dot" style="background: var(--accent);"></i> ${zh ? '蛋白质' : 'Protein'}</span><span>${pPct}% · ${pG}g</span></div>
          <div class="ui-slider-track"><div class="ui-slider-fill" style="width: ${pPct}%; background: var(--accent);"><div class="ui-slider-thumb" style="background: var(--accent);"></div></div></div>
        </div>

        <div class="num" style="font-size: 11.5px;">
          <div style="display: flex; justify-content: space-between;"><span><i class="ui-dot" style="background: var(--violet);"></i> ${zh ? '脂肪' : 'Fat'}</span><span>${fPct}% · ${fG}g</span></div>
          <div class="ui-slider-track"><div class="ui-slider-fill" style="width: ${fPct}%; background: var(--violet);"><div class="ui-slider-thumb" style="background: var(--violet);"></div></div></div>
        </div>
      </div>

      <div class="ui-surface">
        <div class="num" style="font-size: 11px; color: var(--muted);">${zh ? `换算克数预览 · ${kcal} kcal` : `Gram Preview · ${kcal} kcal`}</div>
        <div class="ui-gram-grid num">
          <div class="ui-gram-box"><div style="font-size: 10.5px; color: var(--amber);">${zh ? '碳水' : 'Carbs'}</div><strong style="font-size: 15px;">${cG}g</strong></div>
          <div class="ui-gram-box"><div style="font-size: 10.5px; color: var(--accent);">${zh ? '蛋白质' : 'Protein'}</div><strong style="font-size: 15px;">${pG}g</strong></div>
          <div class="ui-gram-box"><div style="font-size: 10.5px; color: var(--violet);">${zh ? '脂肪' : 'Fat'}</div><strong style="font-size: 15px;">${fG}g</strong></div>
        </div>
      </div>
    `;

    const dBtn = document.getElementById('planDailyBtn');
    const wBtn = document.getElementById('planWeeklyBtn');
    if (dBtn) dBtn.addEventListener('click', () => { planWeekly = false; renderPhoneScreen(); });
    if (wBtn) wBtn.addEventListener('click', () => { planWeekly = true; renderPhoneScreen(); });
  }

  function renderShowcaseGrid() {
    const grid = document.getElementById('showcaseGrid');
    if (!grid) return;
    const zh = currentLang === 'zh';

    grid.innerHTML = `
      <!-- 1. Token Usage & Cache Hit Rate -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-pill-switch" style="align-self: center;">
            <span>${zh ? '今日' : '1D'}</span>
            <span class="active">${zh ? '7 天' : '7D'}</span>
            <span>${zh ? '30 天' : '30D'}</span>
            <span>${zh ? '全部' : 'All'}</span>
          </div>
          <div class="ui-token-hero num">
            <div style="font-size: 10.5px; color: var(--muted);">${zh ? '总消耗' : 'Total Usage'}</div>
            <div style="font-size: 24px; font-weight: 800; line-height: 1.1;">18,640 <span style="font-size: 11px; color: var(--muted); font-weight: 500;">tokens</span></div>
            <div style="font-size: 10.5px; color: var(--muted);">${zh ? '请求次数 8 · 缓存命中率 68.5%' : '8 requests · 68.5% cache hit'}</div>
            <div class="ui-pcf-bar" style="margin: 2px 0;">
              <div style="width: 62%; background: var(--sky);"></div>
              <div style="width: 26%; background: var(--violet);"></div>
              <div style="width: 12%; background: var(--amber);"></div>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 11px;">
              <span><i class="ui-dot" style="background: var(--sky);"></i> ${zh ? '输入 · 缓存命中' : 'Input · Cached'}</span>
              <strong>11,556</strong>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 11px;">
              <span><i class="ui-dot" style="background: var(--violet);"></i> ${zh ? '输入 · 未缓存' : 'Input · Uncached'}</span>
              <strong>4,846</strong>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 11px;">
              <span><i class="ui-dot" style="background: var(--amber);"></i> ${zh ? '输出' : 'Output'}</span>
              <strong>2,238</strong>
            </div>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? 'Token 用量与缓存统计' : 'Token & Cache Analytics'}</span><span class="ui-showcase-tag">${zh ? '用量' : 'Usage'}</span></h3>
          <p>${zh ? '按时间区间精准展示缓存命中率、输入输出拆分与按模型消耗，自带 Key 成本清晰可控。' : 'Track prompt cache hit rate, input/output split, and per-model token spend across timeframes.'}</p>
        </div>
      </article>

      <!-- 2. 7-Day Charts -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-surface" style="padding: 11px;">
            <div style="display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700;">
              <span>${zh ? '近 7 日热量与目标对比' : '7-Day Calories vs. Goal'}</span>
              <span class="num" style="color: var(--accent);">2,100</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(7, 1fr); align-items: end; gap: 6px; height: 64px; padding-top: 8px; border-top: 1px dashed rgba(255,255,255,0.12);">
              ${[62, 74, 68, 86, 65, 78, 72]
                .map((h) => `<div style="height: ${h}%; border-radius: 5px; background: linear-gradient(180deg, #25e096, #149964);"></div>`)
                .join('')}
            </div>
          </div>
          <div class="ui-surface" style="padding: 11px;">
            <div style="display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700;">
              <span>${zh ? '近 7 日宏量营养 (g)' : '7-Day Macros (g)'}</span>
              <span style="font-size: 10px; color: var(--muted);">P · C · F</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(7, 1fr); align-items: end; gap: 6px; height: 64px;">
              ${[70, 82, 76, 88, 72, 80, 78]
                .map(
                  (h) => `
                <div style="height: ${h}%; border-radius: 5px; overflow: hidden; display: flex; flex-direction: column;">
                  <div style="flex: 24; background: var(--violet);"></div>
                  <div style="flex: 48; background: var(--amber);"></div>
                  <div style="flex: 28; background: var(--accent);"></div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? '7 日热量与宏量堆叠图' : '7-Day Calorie & Macro Charts'}</span><span class="ui-showcase-tag">${zh ? '趋势' : 'Charts'}</span></h3>
          <p>${zh ? '直观对比每日热量与目标线、蛋白质/碳水/脂肪克数堆叠分布，以及训练容量与体重曲线。' : 'Compare daily calories against target alongside stacked P/C/F grams, training volume, and weight.'}</p>
        </div>
      </article>

      <!-- 3. Metabolism Estimator & Body Profile -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-meta-hero">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="font-size: 12.5px;">🔥 ${zh ? '代谢估算' : 'Metabolism'}</strong>
              <span class="ui-pct-badge">${zh ? '维持' : 'Maintain'}</span>
            </div>
            <div class="ui-gram-grid num">
              <div class="ui-gram-box">
                <div style="font-size: 9.5px; color: var(--muted);">${zh ? '基础代谢' : 'BMR'}</div>
                <strong style="font-size: 14px;">1680</strong>
              </div>
              <div class="ui-gram-box">
                <div style="font-size: 9.5px; color: var(--muted);">${zh ? '日常消耗' : 'TDEE'}</div>
                <strong style="font-size: 14px; color: var(--amber);">2350</strong>
              </div>
              <div class="ui-gram-box">
                <div style="font-size: 9.5px; color: var(--muted);">${zh ? '建议摄入' : 'Target'}</div>
                <strong style="font-size: 14px; color: var(--accent);">2100</strong>
              </div>
            </div>
          </div>
          <div class="ui-surface" style="padding: 10px 12px; gap: 7px; font-size: 11.5px;">
            <div style="display: flex; justify-content: space-between; color: var(--muted);"><span>${zh ? '活动等级' : 'Activity'}</span><span style="color: var(--ink);">${zh ? '每周运动 3-5 天' : '3-5 days/wk'}</span></div>
            <div style="display: flex; gap: 6px;">
              <span style="flex: 1; text-align: center; padding: 5px; border-radius: 99px; background: var(--raised); color: var(--muted);">${zh ? '减脂' : 'Cut'}</span>
              <span style="flex: 1; text-align: center; padding: 5px; border-radius: 99px; background: rgba(30,211,138,0.16); color: var(--accent); font-weight: 700;">${zh ? '维持' : 'Maintain'}</span>
              <span style="flex: 1; text-align: center; padding: 5px; border-radius: 99px; background: var(--raised); color: var(--muted);">${zh ? '增肌' : 'Bulk'}</span>
            </div>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? '身体资料与代谢估算' : 'Profile & Metabolism'}</span><span class="ui-showcase-tag">${zh ? '资料' : 'Profile'}</span></h3>
          <p>${zh ? '基于 Mifflin–St Jeor 静息代谢公式自动估算 BMR、TDEE 及减脂/维持/增肌建议热量。' : 'Calculates BMR, TDEE, and cut/maintain/bulk targets automatically via Mifflin–St Jeor.'}</p>
        </div>
      </article>

      <!-- 4. Optional Data Packs -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-surface" style="padding: 12px; gap: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="font-size: 12.5px;">USDA Foundation Foods</strong>
              <span class="ui-pct-badge">${zh ? '已安装' : 'Installed'}</span>
            </div>
            <div style="font-size: 10.5px; color: var(--muted);">2025-12 · CC0 · ${zh ? '常见食材营养 · 约 0.5 MB' : 'Food Nutrition · ~0.5 MB'}</div>
            <div style="display: flex; gap: 8px; font-size: 11px;">
              <span style="padding: 5px 10px; border-radius: 99px; background: var(--raised);">🔍 ${zh ? '浏览数据' : 'Browse'}</span>
              <span style="padding: 5px 10px; color: var(--rose);">${zh ? '卸载' : 'Remove'}</span>
            </div>
          </div>
          <div class="ui-surface" style="padding: 12px; gap: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="font-size: 12.5px;">Free Exercise DB</strong>
              <span class="ui-pct-badge">${zh ? '已安装' : 'Installed'}</span>
            </div>
            <div style="font-size: 10.5px; color: var(--muted);">Unlicense · ${zh ? '动作步骤、肌群与示范图' : 'Steps, Muscles & Demos'}</div>
            <div style="display: flex; gap: 8px; font-size: 11px;">
              <span style="padding: 5px 10px; border-radius: 99px; background: var(--raised);">🔍 ${zh ? '浏览数据' : 'Browse'}</span>
              <span style="padding: 5px 10px; color: var(--accent);">${zh ? '更新数据包' : 'Update'}</span>
            </div>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? '按需下载开源数据包' : 'Optional Data Packs'}</span><span class="ui-showcase-tag">${zh ? '数据' : 'Packs'}</span></h3>
          <p>${zh ? '安装包不捆绑庞大数据集；可按需下载 USDA 与 Free Exercise DB，支持离线浏览与更新。' : 'Keep installs light; download USDA Foods & Free Exercise DB on demand for offline search.'}</p>
        </div>
      </article>

      <!-- 5. Multi-Session Management -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-pill-switch" style="align-self: center;">
            <span>${zh ? '聊天' : 'Chat'}</span>
            <span class="active">${zh ? '会话' : 'Threads'}</span>
          </div>
          <div style="padding: 10px; border-radius: 99px; background: var(--accent); color: var(--on-accent); text-align: center; font-size: 12.5px; font-weight: 800;">
            + ${zh ? '新建对话' : 'New Conversation'}
          </div>
          <div class="ui-surface" style="padding: 11px 13px; flex-direction: row; justify-content: space-between; align-items: center; font-size: 12px;">
            <span>${zh ? '午餐拍照记录' : 'Lunch Photo Log'}</span>
            <span style="color: var(--muted);">›</span>
          </div>
          <div class="ui-surface" style="padding: 11px 13px; flex-direction: row; justify-content: space-between; align-items: center; font-size: 12px;">
            <span>${zh ? '本周蛋白质达标复盘' : 'Weekly Protein Review'}</span>
            <span style="color: var(--muted);">›</span>
          </div>
          <div class="ui-surface" style="padding: 11px 13px; flex-direction: row; justify-content: space-between; align-items: center; font-size: 12px;">
            <span>${zh ? '练腿日高碳方案调整' : 'Leg Day Carb Adjustment'}</span>
            <span style="color: var(--muted);">›</span>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? '多会话与离线语音' : 'Multi-Thread & Voice'}</span><span class="ui-showcase-tag">${zh ? '会话' : 'Chat'}</span></h3>
          <p>${zh ? '顶部「聊天 / 会话」胶囊快速切换主题对话；集成 SenseVoiceSmall 本地离线语音转写。' : 'Switch seamlessly between active chats and past threads with on-device offline voice input.'}</p>
        </div>
      </article>

      <!-- 6. Local Backup & BYOK -->
      <article class="ui-showcase-card">
        <div class="ui-showcase-stage">
          <div class="ui-surface" style="padding: 12px; gap: 7px;">
            <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700;">
              <span>${zh ? '模型连接' : 'Model Connection'}</span>
              <span style="color: var(--accent);">✓ ${zh ? '已验证' : 'Verified'}</span>
            </div>
            <div style="font-size: 11px; color: var(--muted);">DeepSeek / ${zh ? '自定义 OpenAI 兼容 HTTPS' : 'Custom OpenAI-Compatible'}</div>
          </div>
          <div class="ui-surface" style="padding: 12px; gap: 8px;">
            <div style="font-size: 12px; font-weight: 700;">${zh ? '本地备份（SQLite → JSON）' : 'Local Backup (SQLite → JSON)'}</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px; text-align: center;">
              <div style="padding: 7px; border-radius: 99px; background: var(--raised);">${zh ? '导出 JSON' : 'Export JSON'}</div>
              <div style="padding: 7px; border-radius: 99px; background: var(--raised);">${zh ? '导入恢复' : 'Import JSON'}</div>
            </div>
          </div>
          <div class="ui-surface" style="padding: 10px 12px; flex-direction: row; justify-content: space-between; font-size: 11.5px;">
            <span style="color: var(--muted);">${zh ? '界面语言' : 'Language'}</span>
            <strong>简体中文 · 繁體 · EN</strong>
          </div>
        </div>
        <div class="ui-showcase-meta">
          <h3><span>${zh ? '自带 Key 与本地 JSON 备份' : 'BYOK & JSON Backup'}</span><span class="ui-showcase-tag">${zh ? '设置' : 'Settings'}</span></h3>
          <p>${zh ? 'API Key 存系统安全存储不随备份导出；支持三语切换与全量日志一键导出/合并恢复。' : 'API keys stay in secure storage; export or merge-restore your full local journal anytime.'}</p>
        </div>
      </article>
    `;
  }

  function renderUsagePreview() {
    const step = usageStepsData[currentUsageStep];
    const zh = currentLang === 'zh';
    const stepsEl = document.getElementById('usageSteps');
    const previewEl = document.getElementById('usagePreview');
    if (!stepsEl || !previewEl) return;

    stepsEl.innerHTML = usageStepsData
      .map(
        (s, idx) => `
      <button type="button" class="usage-step ${idx === currentUsageStep ? 'active' : ''}" data-step="${idx}">
        <div class="usage-step-head">
          <span class="step-num num">${s.num}</span>
          <h3>${zh ? s.titleZh : s.titleEn}</h3>
        </div>
        <p>${zh ? s.subZh : s.subEn}</p>
      </button>`
      )
      .join('');

    stepsEl.querySelectorAll('.usage-step').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentUsageStep = Number(btn.dataset.step);
        renderUsagePreview();
      });
    });

    const rows = zh ? step.rowsZh : step.rowsEn;
    previewEl.innerHTML = `
      <div class="usage-preview-tag">● ${zh ? step.tagZh : step.tagEn}</div>
      <h3>${zh ? step.titleZh : step.titleEn}</h3>
      <div class="usage-prompt-box">
        <div class="usage-prompt-label">${zh ? step.promptLabelZh : step.promptLabelEn}</div>
        <div style="white-space: pre-line;">${zh ? step.promptZh : step.promptEn}</div>
      </div>
      <div class="usage-result-card">
        ${rows
          .map(
            ([k, v]) => `
          <div class="usage-kv">
            <span style="color: var(--muted);">${k}</span>
            <strong class="num" style="text-align: right;">${v}</strong>
          </div>`
          )
          .join('')}
      </div>
      <div class="usage-note">${zh ? step.noteZh : step.noteEn}</div>
    `;
  }

  function updateDirectDownloadButtons() {
    const zh = currentLang === 'zh';
    document.querySelectorAll('.js-direct-download').forEach((btn) => {
      btn.href = latestApkUrl;
      const label = btn.querySelector('.js-dl-label');
      if (label) {
        label.textContent = zh
          ? `立即下载 (${latestVersion})`
          : `Download Latest (${latestVersion})`;
      }
    });
  }

  function applyLanguage() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
    updateDirectDownloadButtons();
    renderPhoneScreen();
    renderShowcaseGrid();
    renderUsagePreview();
  }

  function applyGitHubData(data) {
    const starText = typeof data.stars === 'number' ? data.stars.toLocaleString() : '0';
    document.querySelectorAll('.js-star-count').forEach((el) => {
      el.textContent = starText;
    });

    latestVersion = data.tag || FALLBACK_VERSION;
    document.querySelectorAll('.js-latest-version').forEach((el) => {
      el.textContent = latestVersion;
    });

    const dateEl = document.getElementById('releaseDate');
    if (dateEl) {
      dateEl.textContent = data.publishedAt
        ? `${currentLang === 'zh' ? '发布于 ' : 'Released '}${formatDate(data.publishedAt)}`
        : 'Android ARM64 · Flutter 3.50+';
    }

    const assetContainer = document.getElementById('releaseAssets');
    const assets = Array.isArray(data.assets) && data.assets.length > 0
      ? data.assets
      : [{ name: `Chatalorie-${FALLBACK_VERSION}-android-arm64.apk`, size: 69457793, url: FALLBACK_APK_URL }];

    const apk = assets.find((a) => /\.apk$/i.test(a.name));
    latestApkUrl = apk ? apk.url : FALLBACK_APK_URL;
    updateDirectDownloadButtons();

    if (assetContainer) {
      assetContainer.innerHTML = assets
        .slice(0, 5)
        .map(
          (a) => `
        <a class="asset-item" href="${a.url}" download>
          <span class="asset-name">⬇ ${a.name}</span>
          <span class="asset-size num">${formatBytes(a.size)}</span>
        </a>`
        )
        .join('');
    }
  }

  async function loadGitHubInfo() {
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.ts < CACHE_TTL_MS) {
          applyGitHubData(cached.data);
          return;
        }
      }
    } catch (_) {
      // ignore storage errors
    }

    const result = {
      stars: 0,
      tag: FALLBACK_VERSION,
      publishedAt: '2026-11-28T05:47:56Z',
      assets: [{ name: `Chatalorie-${FALLBACK_VERSION}-android-arm64.apk`, size: 69457793, url: FALLBACK_APK_URL }],
    };

    try {
      const [repoRes, relRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${REPO}`, { headers: { Accept: 'application/vnd.github+json' } }),
        fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } }),
      ]);

      if (repoRes.ok) {
        const repoJson = await repoRes.json();
        if (typeof repoJson.stargazers_count === 'number') {
          result.stars = repoJson.stargazers_count;
        }
      }

      if (relRes.ok) {
        const relJson = await relRes.json();
        if (relJson.tag_name) result.tag = relJson.tag_name;
        if (relJson.published_at) result.publishedAt = relJson.published_at;
        if (Array.isArray(relJson.assets) && relJson.assets.length > 0) {
          result.assets = relJson.assets.map((a) => ({
            name: a.name,
            size: a.size,
            url: a.browser_download_url,
          }));
        }
      }

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: result }));
      } catch (_) {
        // ignore
      }
    } catch (_) {
      // offline or rate limited; fallback values stay intact
    }
    applyGitHubData(result);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.screen-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.screen-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        currentScreen = tab.dataset.screen;
        renderPhoneScreen();
      });
    });

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'zh' ? 'en' : 'zh';
        applyLanguage();
      });
    }

    const copyBtn = document.getElementById('copyCmdBtn');
    const codeEl = document.getElementById('buildCommands');
    if (copyBtn && codeEl) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(codeEl.textContent.trim());
          copyBtn.textContent = i18n[currentLang].copied;
          setTimeout(() => {
            copyBtn.textContent = i18n[currentLang].copy;
          }, 1600);
        } catch (_) {
          // clipboard unavailable
        }
      });
    }

    const wechatBtn = document.getElementById('copyWechatBtn');
    if (wechatBtn) {
      wechatBtn.addEventListener('click', async () => {
        const span = wechatBtn.querySelector('span');
        try {
          await navigator.clipboard.writeText('windsyouarethehero');
          if (span) {
            span.textContent = i18n[currentLang].footerWechatCopied;
            setTimeout(() => {
              span.textContent = i18n[currentLang].footerWechat;
            }, 1800);
          }
        } catch (_) {
          // clipboard unavailable
        }
      });
    }

    applyLanguage();
    loadGitHubInfo();
  });
})();
