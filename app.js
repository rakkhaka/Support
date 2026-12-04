/* =============================================================================
 * 多产品技术支持站 · 内容配置
 * -----------------------------------------------------------------------------
 * 新增一个 App 只需两步，不用改 HTML / CSS / 渲染逻辑：
 *   1. 在 PRODUCTS 数组里加一个对象（照下面的模板，补齐三语内容）。
 *   2. 在 LANGUAGES 里确认语言代码已存在（一般不用动）。
 * 页面顶部会自动出现产品切换按钮，URL 会带上 ?product=xxx&lang=xxx，
 * 选择会被记住。每个产品的 i18n 结构必须和现有产品保持一致。
 * ============================================================================= */

// 换成你自己的技术支持邮箱（所有产品共用）。
const SUPPORT_EMAIL = "support@yakkha.net";

// 支持的语言：代码 -> 切换按钮上的短标签。
const LANGUAGES = {
  "zh-Hans": "简体",
  "zh-Hant": "繁體",
  "en": "English",
};

// ---------------------------------------------------------------------------
// 产品内容配置。
// 单个产品的字段说明：
//   id        URL 里的标识，例如 ?product=palette，必须唯一、用英文小写。
//   nav       顶部产品切换按钮在各语言下显示的短名。
//   brand     页面左上角 logo 的方块字 + 名称。
//   i18n      三种语言各自的完整页面文案，结构见下方 lifememo 示例。
//             metaDesc/pageTitle/heroKicker/heroTitle/heroDesc/version/cta*
//             heroCard.dot         迷你摘要卡每行的圆点颜色（CSS 颜色值）
//             heroCard.rows        迷你摘要卡的行 [{label, value, dot}]
//             heroCard.foot        迷你摘要卡底部一句话
//             features             [{title, desc}]，建议 3 个
//             faqKicker/faqTitle/faqDesc
//             faq                  [{q, a}]
//             privacyKicker/privacyTitle/privacyDesc
//             policies             [{title, body}]，建议 4 个
//             contactKicker/contactTitle/contactDesc/contactNote
//             footerLeft           页脚左侧文字
// ---------------------------------------------------------------------------
const PRODUCTS = [
  {
    id: "lifememo",
    nav: { "zh-Hans": "日迹", "zh-Hant": "日跡", en: "Lifememo" },
    brand: {
      "zh-Hans": { mark: "日", name: "日迹" },
      "zh-Hant": { mark: "日", name: "日跡" },
      en: { mark: "L", name: "Lifememo" },
    },
    // 主题色：切换产品时整站强调色会跟着变（明/暗各一套）。
    theme: {
      light: { accent: "#a9845e", accentDeep: "#8a6a47", accentShadow: "rgba(169, 132, 94, .28)" },
      dark: { accent: "#c79a6b", accentDeep: "#d8ad7d", accentShadow: "rgba(0, 0, 0, .32)" },
    },
    i18n: {
      "zh-Hans": {
        metaDesc: "日迹技术支持与隐私说明：常见问题、数据存放、iCloud 同步、健康权限与联系方式。",
        pageTitle: "日迹 · 技术支持",
        navSupport: "技术支持",
        heroKicker: "关于日迹",
        heroTitle: "把每天的小事，稳稳记下来。",
        heroDesc: "喝水、吃饭、便便、运动、用药、身体指标，六类记录一触即达。这里整理了最常见的问题，以及我们如何处理你的数据。",
        version: "适用 iOS 17 及以上 · 版本 0.15",
        ctaFaq: "常见问题",
        ctaContact: "联系我们",
        heroCard: {
          rows: [
            { label: "喝水", value: "750 ml", dot: "#7fa8b8" },
            { label: "运动", value: "30 min", dot: "#a8b58a" },
            { label: "便便", value: "2", dot: "#b9a58e" },
            { label: "身体指标", value: "61.5 kg", dot: "#c09086" },
          ],
          foot: "今天记得不错",
        },
        features: [
          { title: "随手就记", desc: "首页六大类，点一下打开面板。常用量、自定义食物与药品都在手边。" },
          { title: "趋势看得见", desc: "近 7 天、30 天、12 周自由切换，概览、曲线、分布和打卡日历一起看。" },
          { title: "数据在你手里", desc: "默认只存本机；登录 iCloud 后同步到你自己的私人数据库，开发者看不到。" },
        ],
        faqKicker: "FAQ",
        faqTitle: "常见问题",
        faqDesc: "点开你想了解的问题。",
        faq: [
          { q: "我的记录存在哪里？开发者能看到吗？", a: "默认存在这台设备的 App 私有目录，只有日迹自己能读。登录 iCloud 后会同步到你自己的私人数据库；开发者没有服务器，也看不到任何一条记录。" },
          { q: "怎么开启 iCloud 同步？", a: "在 iOS「设置 → 顶部 Apple ID → iCloud」里开启 iCloud Drive 即可，App 会自动使用你的私人数据库，不需要另外注册账号。首次同步需要联网。" },
          { q: "日迹会读取健康 App 的数据吗？", a: "不会。日迹只把饮水、运动、体重、心率、血糖和血压写入健康 App；Apple 要求 HealthKit 应用同时声明读和写的用途，所以设置里会看到两个说明。你可以在「健康 → 数据访问与设备 → 日迹」逐项关闭。" },
          { q: "桌面小组件不更新怎么办？", a: "先打开一次日迹，今日摘要会立刻刷新。小组件也会在跨天后 00:01 和每 30 分钟尝试更新。若仍然空白，删除小组件后重新添加即可。" },
          { q: "如何导出我的记录？", a: "进入「设置 → 导出数据 → CSV」，通过 iOS 分享菜单存到「文件」或发送到电脑。" },
          { q: "提醒没有响？", a: "检查「系统设置 → 通知 → 日迹」是否允许通知，并在 App 内确认「每日提醒」已开启。专注模式也可能暂时拦截通知。" },
          { q: "可以切换语言或深浅主题吗？", a: "可以。在「设置」里选择简体中文、繁体中文或 English；外观可选跟随系统、浅色或深色。切换语言后，通知和小组件也会跟着更新。" },
          { q: "记错了能修改吗？", a: "在时间线里点那条记录就能编辑。删除后 4.5 秒内点「撤销」可以恢复。" },
          { q: "支持哪些系统？", a: "需要 iOS 17 及以上、iPhone。健康同步和 iCloud 同步分别依赖你在系统里授予的权限。" },
          { q: "如何反馈问题？", a: "用下方邮箱联系我们，附上机型、iOS 版本、App 版本和操作步骤，通常 1–2 个工作日内回复。" },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "隐私与数据",
        privacyDesc: "本页同时作为日迹的隐私政策。我们尽量用大白话写清楚。",
        policies: [
          { title: "我们收集什么", body: "不收集你的个人信息，也不要求注册账号。你记下的内容只存在这台设备的 App 私有目录；如果你登录 iCloud，则同步到你自己账户下的私人数据库。开发者没有服务器，也读不到这些内容。" },
          { title: "健康数据", body: "日迹不会读取健康 App 里的任何历史数据。开启健康同步后，只会把饮水、运动、体重、心率、血糖和血压写入健康 App，每一项都能在系统设置里单独关闭。" },
          { title: "第三方与跟踪", body: "没有广告 SDK，没有第三方统计 SDK，不读取通讯录、位置或相册，也不会拿你的数据做画像或推荐。通知、iCloud 和健康同步都由你自己决定开不开。" },
          { title: "删除数据", body: "删除单条记录可在时间线里操作；卸载 App 会移除本机数据。iCloud 私人数据库里的内容可以在系统设置的 iCloud 存储管理中处理。需要协助时请通过下方邮箱联系我们。" },
        ],
        contactKicker: "CONTACT",
        contactTitle: "还需要帮忙？",
        contactDesc: "把问题发给我们，附上机型、iOS 版本和 App 版本，描述得越具体越好。请不要附带不想外传的隐私内容。",
        contactNote: "这是技术支持与隐私政策页面。",
        footerLeft: "日迹 · 把小事记下来",
      },

      "zh-Hant": {
        metaDesc: "日跡技術支援與隱私說明：常見問題、資料存放、iCloud 同步、健康權限與聯絡方式。",
        pageTitle: "日跡 · 技術支援",
        navSupport: "技術支援",
        heroKicker: "關於日跡",
        heroTitle: "把每天的小事，穩穩記下來。",
        heroDesc: "喝水、吃飯、便便、運動、用藥、身體指標，六類記錄一觸即達。這裡整理了最常見的問題，以及我們如何處理你的資料。",
        version: "適用 iOS 17 及以上 · 版本 0.15",
        ctaFaq: "常見問題",
        ctaContact: "聯絡我們",
        heroCard: {
          rows: [
            { label: "喝水", value: "750 ml", dot: "#7fa8b8" },
            { label: "運動", value: "30 min", dot: "#a8b58a" },
            { label: "便便", value: "2", dot: "#b9a58e" },
            { label: "身體指標", value: "61.5 kg", dot: "#c09086" },
          ],
          foot: "今天記得不錯",
        },
        features: [
          { title: "隨手就記", desc: "首頁六大類，點一下開啟面板。常用量、自訂食物與藥品都在手邊。" },
          { title: "趨勢看得見", desc: "近 7 天、30 天、12 週自由切換，概覽、曲線、分布和打卡日曆一起看。" },
          { title: "資料在你手裡", desc: "預設只存本機；登入 iCloud 後同步到你自己的私人資料庫，開發者看不到。" },
        ],
        faqKicker: "FAQ",
        faqTitle: "常見問題",
        faqDesc: "點開你想了解的問題。",
        faq: [
          { q: "我的記錄存在哪裡？開發者能看到嗎？", a: "預設存在這臺設備的 App 私有目錄，只有日跡自己能讀。登入 iCloud 後會同步到你自己的私人資料庫；開發者沒有伺服器，也看不到任何一條記錄。" },
          { q: "怎麼開啟 iCloud 同步？", a: "在 iOS「設定 → 頂部 Apple ID → iCloud」裡開啟 iCloud Drive 即可，App 會自動使用你的私人資料庫，不需要另外註冊帳號。首次同步需要連網。" },
          { q: "日跡會讀取健康 App 的資料嗎？", a: "不會。日跡只把飲水、運動、體重、心率、血糖和血壓寫入健康 App；Apple 要求 HealthKit 應用程式同時聲明讀和寫的用途，所以設定裡會看到兩個說明。你可以在「健康 → 資料存取與裝置 → 日跡」逐項關閉。" },
          { q: "桌面小工具不更新怎麼辦？", a: "先開啟一次日跡，今日摘要會立刻重新整理。小工具也會在跨天後 00:01 和每 30 分鐘嘗試更新。若仍然空白，刪除小工具後重新加入即可。" },
          { q: "如何匯出我的記錄？", a: "進入「設定 → 匯出資料 → CSV」，透過 iOS 分享選單存到「檔案」或傳送到電腦。" },
          { q: "提醒沒有響？", a: "檢查「系統設定 → 通知 → 日跡」是否允許通知，並在 App 內確認「每日提醒」已開啟。專注模式也可能暫時攔截通知。" },
          { q: "可以切換語言或深淺主題嗎？", a: "可以。在「設定」裡選擇簡體中文、繁體中文或 English；外觀可選跟隨系統、淺色或深色。切換語言後，通知和小工具也會跟著更新。" },
          { q: "記錯了能修改嗎？", a: "在時間軸裡點那條記錄就能編輯。刪除後 4.5 秒內點「撤銷」可以恢復。" },
          { q: "支援哪些系統？", a: "需要 iOS 17 及以上、iPhone。健康同步和 iCloud 同步分別依賴你在系統裡授予的權限。" },
          { q: "如何回饋問題？", a: "用下方郵箱聯絡我們，附上機型、iOS 版本、App 版本和操作步驟，通常 1–2 個工作天內回覆。" },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "隱私與資料",
        privacyDesc: "本頁同時作為日跡的隱私政策。我們盡量用大白話寫清楚。",
        policies: [
          { title: "我們收集什麼", body: "不收集你的個人資訊，也不要求註冊帳號。你記下的內容只存在這臺設備的 App 私有目錄；如果你登入 iCloud，則同步到你自己帳號下的私人資料庫。開發者沒有伺服器，也讀不到這些內容。" },
          { title: "健康資料", body: "日跡不會讀取健康 App 裡的任何歷史資料。開啟健康同步後，只會把飲水、運動、體重、心率、血糖和血壓寫入健康 App，每一項都能在系統設定裡單獨關閉。" },
          { title: "第三方與追蹤", body: "沒有廣告 SDK，沒有第三方統計 SDK，不讀取通訊錄、位置或相簿，也不會拿你的資料做畫像或推薦。通知、iCloud 和健康同步都由你自己決定開不開。" },
          { title: "刪除資料", body: "刪除單條記錄可在時間軸裡操作；卸載 App 會移除本機資料。iCloud 私人資料庫裡的內容可以在系統設定的 iCloud 儲存管理中處理。需要協助時請透過下方郵箱聯絡我們。" },
        ],
        contactKicker: "CONTACT",
        contactTitle: "還需要幫忙？",
        contactDesc: "把問題發給我們，附上機型、iOS 版本和 App 版本，描述得越具體越好。請不要附帶不想外傳的隱私內容。",
        contactNote: "這是技術支援與隱私政策頁面。",
        footerLeft: "日跡 · 把小事記下來",
      },

      en: {
        metaDesc: "Lifememo support and privacy: FAQ, where your data lives, iCloud sync, Health permissions and contact.",
        pageTitle: "Lifememo · Support",
        navSupport: "Support",
        heroKicker: "ABOUT LIFEMEMO",
        heroTitle: "A quiet place for the little things.",
        heroDesc: "Log water, meals, bathroom visits, workouts, medication and vitals in a tap. Here are the questions we hear most, and a plain-language note on how your data is handled.",
        version: "For iOS 17 or later · Version 0.15",
        ctaFaq: "FAQ",
        ctaContact: "Contact us",
        heroCard: {
          rows: [
            { label: "Water", value: "750 ml", dot: "#7fa8b8" },
            { label: "Workout", value: "30 min", dot: "#a8b58a" },
            { label: "Bathroom", value: "2", dot: "#b9a58e" },
            { label: "Vitals", value: "61.5 kg", dot: "#c09086" },
          ],
          foot: "A good day of logging",
        },
        features: [
          { title: "Log in a tap", desc: "Six categories on the home screen. Presets, custom foods and your own meds are always within reach." },
          { title: "See the trend", desc: "Switch between 7 days, 30 days and 12 weeks. Overview, charts, breakdowns and a consistency calendar in one place." },
          { title: "Yours to keep", desc: "Stored on your device by default. Sign in to iCloud and it syncs to your own private database — never ours." },
        ],
        faqKicker: "FAQ",
        faqTitle: "Frequently asked questions",
        faqDesc: "Tap a question to see the answer.",
        faq: [
          { q: "Where is my data stored? Can you see it?", a: "By default, entries live in the app's private directory on your device and only Lifememo can read them. Sign in to iCloud and they sync to your own private database. The developer runs no server and cannot see any entry." },
          { q: "How do I turn on iCloud sync?", a: "Go to iOS Settings → your Apple ID → iCloud and enable iCloud Drive. The app will use your own private database automatically — no separate account needed. The first sync requires an internet connection." },
          { q: "Does Lifememo read my Health app data?", a: "No. Lifememo only writes water, workouts, weight, heart rate, blood glucose and blood pressure to Health. Apple requires HealthKit apps to declare both read and write purposes, which is why you see two descriptions. You can turn each type off in Health → Data Access & Devices → Lifememo." },
          { q: "The home screen widget isn't updating.", a: "Open Lifememo once and today's summary refreshes immediately. The widget also refreshes at 00:01 after a date change and every 30 minutes. If it is still blank, remove the widget and add it again." },
          { q: "How do I export my entries?", a: "Go to Settings → Export data → CSV, then use the iOS share sheet to save it to Files or send it to a computer." },
          { q: "My reminder didn't fire.", a: "Check Settings → Notifications → Lifememo is allowed, and confirm Daily reminder is on inside the app. Focus modes can also temporarily block notifications." },
          { q: "Can I change the language or appearance?", a: "Yes. In Settings choose Simplified Chinese, Traditional Chinese or English. Appearance can follow the system, or stay light or dark. Notifications and widgets update after you switch." },
          { q: "Can I fix a mistaken entry?", a: "Tap the entry in the timeline to edit it. After deleting, tap Undo within 4.5 seconds to restore it." },
          { q: "Which iOS versions are supported?", a: "iPhone with iOS 17 or later. Health writing and iCloud sync depend on the permissions you grant in system settings." },
          { q: "How do I report a problem?", a: "Use the email below and include your device model, iOS version, app version and the steps to reproduce. We usually reply within one to two business days." },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "Privacy and your data",
        privacyDesc: "This page also serves as Lifememo's privacy policy. We wrote it in plain language.",
        policies: [
          { title: "What we collect", body: "We don't collect personal information and there is no account to create. Entries live in the app's private directory on your device, or in your own private iCloud database if you sign in. The developer runs no server and cannot read any of it." },
          { title: "Health data", body: "Lifememo never reads history from the Health app. When you turn on Health writing, it only writes water, workouts, weight, heart rate, blood glucose and blood pressure. Each type can be switched off individually in system settings." },
          { title: "Third parties and tracking", body: "No ad SDKs, no analytics SDKs, and no access to contacts, location or photos. We don't profile your data or use it for recommendations. Notifications, iCloud and Health writing are all optional." },
          { title: "Deleting data", body: "Delete a single entry from the timeline; uninstalling the app removes local data. Anything in your private iCloud database can be managed from iCloud Storage settings. Email us below if you need a hand." },
        ],
        contactKicker: "CONTACT",
        contactTitle: "Still need help?",
        contactDesc: "Email us with your device model, iOS version, app version and the steps to reproduce. The more specific you are, the faster we can help. Please don't include anything private you'd rather not send.",
        contactNote: "This page covers technical support and privacy policy.",
        footerLeft: "Lifememo · the little things, remembered",
      },
    },
  },

  {
    id: "palette",
    nav: { "zh-Hans": "拾色", "zh-Hant": "拾色", en: "PaletteCraft" },
    brand: {
      "zh-Hans": { mark: "色", name: "拾色" },
      "zh-Hant": { mark: "色", name: "拾色" },
      en: { mark: "P", name: "PaletteCraft" },
    },
    // 拾色用带一点紫调的靛蓝，和日迹的暖棕明显区分。
    theme: {
      light: { accent: "#6d7cb5", accentDeep: "#53629c", accentShadow: "rgba(109, 124, 181, .30)" },
      dark: { accent: "#9aa8e0", accentDeep: "#b3bdf0", accentShadow: "rgba(0, 0, 0, .32)" },
    },
    i18n: {
      "zh-Hans": {
        metaDesc: "拾色技术支持与隐私说明：常见问题、配色库、照片取色、iCloud 同步与联系方式。",
        pageTitle: "拾色 · 技术支持",
        navSupport: "技术支持",
        heroKicker: "关于拾色",
        heroTitle: "把好看的颜色，收进钱包里。",
        heroDesc: "1070 套精选配色、1432 种传统色典，拍照就能取色并算出面积占比。这里整理了最常见的问题，以及我们如何处理你的数据。",
        version: "适用 iOS 17.6 及以上 · 版本 1.0.1",
        ctaFaq: "常见问题",
        ctaContact: "联系我们",
        heroCard: {
          rows: [
            { label: "精选配色", value: "1,070 套", dot: "#b48f6a" },
            { label: "传统色典", value: "1,432 种", dot: "#8a6f9e" },
            { label: "照片取色", value: "面积占比", dot: "#7fa8b8" },
            { label: "内置色典", value: "14 个地区", dot: "#a8b58a" },
          ],
          foot: "配色灵感，随手可得",
        },
        features: [
          { title: "海量配色灵感库", desc: "中国传统色、日本传统色、莫兰迪灰、名画典藏等 1070 套配色，支持按色名、色号或风格即时搜索与分类筛选。" },
          { title: "拍照取色与面积分析", desc: "拍摄或从相册选图，K-Means++ 聚类算出主色与面积占比。照片只在内存中运算，不落地、不上传，不保留原图。" },
          { title: "配色实验室与导出", desc: "类似色、互补色、三角色等五种配色法，附 WCAG 对比检查；色票可导出为 HEX、CSS 变量、SwiftUI 代码或 JSON。" },
        ],
        faqKicker: "FAQ",
        faqTitle: "常见问题",
        faqDesc: "点开你想了解的问题。",
        faq: [
          { q: "我的配色存在哪里？开发者能看到吗？", a: "色票与设置默认只存在这台设备的 UserDefaults，不含任何图片。开启 iCloud 同步后会写入你自己的私人 CloudKit 数据库，一条配色一条记录；开发者没有服务器，也读不到。" },
          { q: "怎么开启 iCloud 同步？", a: "在「设置 → iCloud 同步」里打开「同步收藏与自订配色」。同一 iCloud 账号下的设备会自动同步收藏、废纸篓与自订配色。首次同步需要联网。" },
          { q: "拍照取色会保存或上传我的照片吗？", a: "不会。照片只在内存里参与颜色聚类运算，不写入磁盘、不上传、不同步，也不在 App 内展示。保存结果时只写入颜色值和面积占比，不含原图。" },
          { q: "没有相机或不想用照片怎么体验取色？", a: "取色器内置「日落海岸」「高山晨雾」「东京霓虹」「雪山晴空」四张渐变示例图，模拟器里也能直接体验面积分析。" },
          { q: "一次能提取几个颜色？", a: "默认 5 色，可在「设置 → 使用偏好 → 预设提取色数」里改成 3 到 8 色。相机取色时会以 6×4 色格实时预览。" },
          { q: "删除的配色还能恢复吗？", a: "自订与照片配色删除后会进废纸篓，可以恢复或永久删除；内置配色库不会受影响。" },
          { q: "配色能导出给设计或开发用吗？", a: "可以。在实验室里可导出 HEX 清单、CSS 变数、SwiftUI Color 阵列，或含名称、面积占比与角色指定的 JSON。" },
          { q: "对比度检查是怎么算的？", a: "按 WCAG 相对亮度计算，提供 AA 4.5:1、AA 大字 3:1、AAA 7:1 三档判定，并附中文说明页与 W3C 原文链接。" },
          { q: "字太小或太大怎么办？", a: "拾色支持系统动态字体，会在 iOS「设置 → 显示与亮度 → 文字大小」调整时自动跟随；辅助字级下卡片会改为上下排列，避免色码被截断。" },
          { q: "可以切换语言或深浅主题吗？", a: "可以。在「设置」里选择跟随系统、简体中文、繁体中文或 English；外观可选跟随系统、浅色或深色。" },
          { q: "支持哪些系统？", a: "需要 iOS 17.6 及以上、iPhone，仅供直向使用。iCloud 同步依赖你在系统里登录的账号。" },
          { q: "如何反馈问题？", a: "用下方邮箱联系我们，附上机型、iOS 版本、App 版本和操作步骤；同步失败时可在设置里长按复制诊断信息一并附上，通常 1–2 个工作日内回复。" },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "隐私与数据",
        privacyDesc: "本页同时作为拾色的隐私政策。我们尽量用大白话写清楚。",
        policies: [
          { title: "我们处理什么", body: "不收集个人信息，也没有账号系统。色票与设置只存在这台设备的 UserDefaults；开启同步后会写入你自己的 iCloud 私人 CloudKit 数据库。开发者没有服务器，也读不到。" },
          { title: "照片与相机", body: "只有你主动拍照或从相册选图取色时才会访问相机和相册。照片只在内存中参与聚类运算，不写盘、不上传、不同步、不在 App 内展示；保存结果只留颜色值与面积占比，不含原图。" },
          { title: "第三方与跟踪", body: "没有广告、统计或追踪 SDK，不使用 App Tracking Transparency、不获取广告标识符（IDFA），不出售或分享你的信息。" },
          { title: "删除数据", body: "自订与照片配色删除后进废纸篓，可恢复或永久删除；卸载 App 会移除本机数据。iCloud 记录可在「设置 → iCloud 同步 → 清除云端资料」中清除。" },
        ],
        contactKicker: "CONTACT",
        contactTitle: "还需要帮忙？",
        contactDesc: "把问题发给我们，附上机型、iOS 版本和 App 版本，描述得越具体越好。请不要附带不想外传的隐私内容。",
        contactNote: "这是技术支持与隐私政策页面。",
        footerLeft: "拾色 · 把好看的颜色收进钱包",
      },

      "zh-Hant": {
        metaDesc: "拾色技術支援與隱私說明：常見問題、配色庫、照片取色、iCloud 同步與聯絡方式。",
        pageTitle: "拾色 · 技術支援",
        navSupport: "技術支援",
        heroKicker: "關於拾色",
        heroTitle: "把好看的顏色，收進錢包裡。",
        heroDesc: "1,070 套精選配色、1,432 種傳統色典，拍照就能取色並算出面積占比。這裡整理了最常見的問題，以及我們如何處理你的資料。",
        version: "適用 iOS 17.6 及以上 · 版本 1.0.1",
        ctaFaq: "常見問題",
        ctaContact: "聯絡我們",
        heroCard: {
          rows: [
            { label: "精選配色", value: "1,070 套", dot: "#b48f6a" },
            { label: "傳統色典", value: "1,432 種", dot: "#8a6f9e" },
            { label: "照片取色", value: "面積占比", dot: "#7fa8b8" },
            { label: "內建色典", value: "14 個地區", dot: "#a8b58a" },
          ],
          foot: "配色靈感，隨手可得",
        },
        features: [
          { title: "海量配色靈感庫", desc: "中國傳統色、日本傳統色、莫蘭迪灰、名畫典藏等 1,070 套配色，支援按色名、色碼或風格即時搜尋與分類篩選。" },
          { title: "拍照取色與面積分析", desc: "拍攝或從相簿選圖，K-Means++ 聚類算出主色與面積占比。照片只在記憶體中運算，不落地、不上傳，不保留原圖。" },
          { title: "配色實驗室與匯出", desc: "類似色、互補色、三角色等五種配色法，附 WCAG 對比檢查；色票可匯出為 HEX、CSS 變數、SwiftUI 程式碼或 JSON。" },
        ],
        faqKicker: "FAQ",
        faqTitle: "常見問題",
        faqDesc: "點開你想了解的問題。",
        faq: [
          { q: "我的配色存在哪裡？開發者能看到嗎？", a: "色票與設定預設只存在這臺設備的 UserDefaults，不含任何圖片。開啟 iCloud 同步後會寫入你自己的私人 CloudKit 資料庫，一筆配色一筆紀錄；開發者沒有伺服器，也讀不到。" },
          { q: "怎麼開啟 iCloud 同步？", a: "在「設定 → iCloud 同步」裡開啟「同步收藏與自訂配色」。同一 iCloud 帳號下的裝置會自動同步收藏、廢紙簍與自訂配色。首次同步需要連網。" },
          { q: "拍照取色會儲存或上傳我的照片嗎？", a: "不會。照片只在記憶體裡參與顏色聚類運算，不寫入磁碟、不上傳、不同步，也不在 App 內展示。儲存結果時只寫入顏色值和面積占比，不含原圖。" },
          { q: "沒有相機或不想用照片怎麼體驗取色？", a: "取色器內建「日落海岸」「高山晨霧」「東京霓虹」「雪山晴空」四張漸層範例圖，模擬器裡也能直接體驗面積分析。" },
          { q: "一次能提取幾個顏色？", a: "預設 5 色，可在「設定 → 使用偏好 → 預設提取色數」裡改成 3 到 8 色。相機取色時會以 6×4 色格即時預覽。" },
          { q: "刪除的配色還能恢復嗎？", a: "自訂與照片配色刪除後會進廢紙簍，可以恢復或永久刪除；內建配色庫不會受影響。" },
          { q: "配色能匯出給設計或開發用嗎？", a: "可以。在實驗室裡可匯出 HEX 清單、CSS 變數、SwiftUI Color 陣列，或含名稱、面積占比與角色指定的 JSON。" },
          { q: "對比度檢查是怎麼算的？", a: "按 WCAG 相對亮度計算，提供 AA 4.5:1、AA 大字 3:1、AAA 7:1 三檔判定，並附中文說明頁與 W3C 原文連結。" },
          { q: "字太小或太大怎麼辦？", a: "拾色支援系統動態字型，會在 iOS「設定 → 顯示與亮度 → 文字大小」調整時自動跟隨；輔助字級下卡片會改為上下排列，避免色碼被截斷。" },
          { q: "可以切換語言或深淺主題嗎？", a: "可以。在「設定」裡選擇跟隨系統、簡體中文、繁體中文或 English；外觀可選跟隨系統、淺色或深色。" },
          { q: "支援哪些系統？", a: "需要 iOS 17.6 及以上、iPhone，僅供直向使用。iCloud 同步依賴你在系統裡登入的帳號。" },
          { q: "如何回饋問題？", a: "用下方郵箱聯絡我們，附上機型、iOS 版本、App 版本和操作步驟；同步失敗時可在設定裡長按複製診斷資訊一併附上，通常 1–2 個工作天內回覆。" },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "隱私與資料",
        privacyDesc: "本頁同時作為拾色的隱私政策。我們盡量用大白話寫清楚。",
        policies: [
          { title: "我們處理什麼", body: "不收集個人資訊，也沒有帳號系統。色票與設定只存在這臺設備的 UserDefaults；開啟同步後會寫入你自己的 iCloud 私人 CloudKit 資料庫。開發者沒有伺服器，也讀不到。" },
          { title: "照片與相機", body: "只有你主動拍照或從相簿選圖取色時才會存取相機和相簿。照片只在記憶體中參與聚類運算，不寫盤、不上傳、不同步、不在 App 內展示；儲存結果只留顏色值與面積占比，不含原圖。" },
          { title: "第三方與追蹤", body: "沒有廣告、統計或追蹤 SDK，不使用 App Tracking Transparency、不取得廣告識別碼（IDFA），不出售或分享你的資訊。" },
          { title: "刪除資料", body: "自訂與照片配色刪除後進廢紙簍，可恢復或永久刪除；卸載 App 會移除本機資料。iCloud 紀錄可在「設定 → iCloud 同步 → 清除雲端資料」中清除。" },
        ],
        contactKicker: "CONTACT",
        contactTitle: "還需要幫忙？",
        contactDesc: "把問題發給我們，附上機型、iOS 版本和 App 版本，描述得越具體越好。請不要附帶不想外傳的隱私內容。",
        contactNote: "這是技術支援與隱私政策頁面。",
        footerLeft: "拾色 · 把好看的顏色收進錢包",
      },

      en: {
        metaDesc: "PaletteCraft support and privacy: FAQ, curated palettes, photo extraction, iCloud sync and contact.",
        pageTitle: "PaletteCraft · Support",
        navSupport: "Support",
        heroKicker: "ABOUT PALETTECRAFT",
        heroTitle: "Keep the colors you love.",
        heroDesc: "1,070 curated palettes, 1,432 traditional colors, and color extraction from photos with area breakdowns. Here are the questions we hear most, and a plain-language note on how your data is handled.",
        version: "For iOS 17.6 or later · Version 1.0.1",
        ctaFaq: "FAQ",
        ctaContact: "Contact us",
        heroCard: {
          rows: [
            { label: "Curated palettes", value: "1,070", dot: "#b48f6a" },
            { label: "Traditional colors", value: "1,432", dot: "#8a6f9e" },
            { label: "Photo extraction", value: "Area ratios", dot: "#7fa8b8" },
            { label: "Included regions", value: "14", dot: "#a8b58a" },
          ],
          foot: "Inspiration, always at hand",
        },
        features: [
          { title: "A library of inspiration", desc: "1,070 palettes from Chinese and Japanese traditional colors to Morandi greys and famous paintings. Search by name, hex code or style, and filter by category." },
          { title: "Extract colors from photos", desc: "Shoot or pick a photo; K-Means++ clustering finds dominant colors and their area ratios. Photos are processed in memory only — never saved, uploaded, or kept." },
          { title: "Color lab and export", desc: "Five harmony schemes with WCAG contrast checks. Export palettes as HEX lists, CSS variables, SwiftUI code or JSON." },
        ],
        faqKicker: "FAQ",
        faqTitle: "Frequently asked questions",
        faqDesc: "Tap a question to see the answer.",
        faq: [
          { q: "Where are my palettes stored? Can you see them?", a: "Palettes and settings live in UserDefaults on your device by default, with no images. Turn on iCloud sync and they are written to your own private CloudKit database, one record per palette. The developer runs no server and cannot read any of it." },
          { q: "How do I turn on iCloud sync?", a: "Go to Settings → iCloud Sync and switch on Sync favorites and custom palettes. Favorites, the trash and custom palettes then sync across devices using the same iCloud account. The first sync requires an internet connection." },
          { q: "Does photo extraction save or upload my photos?", a: "No. Photos are processed in memory only: never written to disk, uploaded, synced, or displayed in the app. Saving a result keeps only color values and area ratios, never the original image." },
          { q: "Can I try extraction without a camera?", a: "Yes. The extractor includes four sample gradients — Sunset Coast, Alpine Mist, Tokyo Neon and Snowy Peak — so you can try area analysis in the simulator too." },
          { q: "How many colors does it extract at once?", a: "Five by default. You can set it to 3–8 in Settings → Preferences → Default color count. The camera shows a live 6×4 color grid while extracting." },
          { q: "Can I recover a deleted palette?", a: "Yes. Custom and photo palettes go to the trash, where you can restore or permanently delete them. Built-in palettes are unaffected." },
          { q: "Can I export palettes for design or code?", a: "Yes. The Color Lab can export a HEX list, CSS variables, a SwiftUI Color array, or JSON with names, area ratios and role assignments." },
          { q: "How is contrast calculated?", a: "Using WCAG relative luminance, with checks for AA 4.5:1, AA large text 3:1 and AAA 7:1, plus a Chinese explainer page and a link to the W3C source." },
          { q: "The text is too small or too large.", a: "PaletteCraft supports Dynamic Type and follows the text size in iOS Settings → Display & Brightness → Text Size. At accessibility sizes, cards stack vertically so color codes stay readable." },
          { q: "Can I change the language or appearance?", a: "Yes. In Settings choose Follow System, Simplified Chinese, Traditional Chinese or English. Appearance can follow the system, or stay light or dark." },
          { q: "Which iOS versions are supported?", a: "iPhone with iOS 17.6 or later, in portrait orientation. iCloud sync depends on the account you sign in with." },
          { q: "How do I report a problem?", a: "Use the email below and include your device model, iOS version and app version. If sync failed, long-press the diagnostics in Settings to copy them as well. We usually reply within one to two business days." },
        ],
        privacyKicker: "PRIVACY",
        privacyTitle: "Privacy and your data",
        privacyDesc: "This page also serves as PaletteCraft's privacy policy. We wrote it in plain language.",
        policies: [
          { title: "What we handle", body: "We don't collect personal information and there is no account. Palettes and settings live in UserDefaults on your device, or in your own private CloudKit database if you enable sync. We run no server and cannot read any of it." },
          { title: "Camera and photos", body: "Camera and photo library are accessed only when you actively extract colors. Photos are processed in memory: never saved, uploaded, synced or shown in the app. Saved results keep only color values and area ratios, never the original image." },
          { title: "Third parties and tracking", body: "No advertising, analytics or tracking SDKs. We don't use App Tracking Transparency, don't request the advertising identifier (IDFA), and don't sell or share your information." },
          { title: "Deleting data", body: "Deleted palettes go to the trash and can be restored or permanently removed; uninstalling the app clears local data. Cloud records can be cleared in Settings → iCloud Sync → Clear cloud data." },
        ],
        contactKicker: "CONTACT",
        contactTitle: "Still need help?",
        contactDesc: "Email us with your device model, iOS version and app version. The more specific you are, the faster we can help. Please don't include anything private you'd rather not send.",
        contactNote: "This page covers technical support and privacy policy.",
        footerLeft: "PaletteCraft · keep the colors you love",
      },
    },
  },
];

/* =============================================================================
 * 渲染逻辑：下面不用为新产品改，新增产品只需改上面的 PRODUCTS。
 * ============================================================================= */

const STORAGE_LANG = "support-site-lang";
const STORAGE_PRODUCT = "support-site-product";

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

function detectLanguage() {
  const fromUrl = getParam("lang");
  if (fromUrl && I18N_LANG_KEYS.includes(fromUrl)) return fromUrl;
  const saved = localStorage.getItem(STORAGE_LANG);
  if (saved && I18N_LANG_KEYS.includes(saved)) return saved;
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("zh")) return /hant|tw|hk|mo/.test(nav) ? "zh-Hant" : "zh-Hans";
  return "en";
}

function detectProduct() {
  const fromUrl = getParam("product");
  if (fromUrl && PRODUCTS.some((p) => p.id === fromUrl)) return fromUrl;
  const saved = localStorage.getItem(STORAGE_PRODUCT);
  if (saved && PRODUCTS.some((p) => p.id === saved)) return saved;
  return PRODUCTS[0].id;
}

const I18N_LANG_KEYS = Object.keys(LANGUAGES);
let currentLang = detectLanguage();
let currentProduct = detectProduct();

function currentProductData() {
  return PRODUCTS.find((p) => p.id === currentProduct) || PRODUCTS[0];
}

function text(node, value) {
  if (node) node.textContent = value;
}

function renderFaq(items, container) {
  container.replaceChildren();
  items.forEach(({ q, a }) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    const summary = document.createElement("summary");
    summary.textContent = q;
    const answer = document.createElement("p");
    answer.className = "faq-answer";
    answer.textContent = a;
    details.append(summary, answer);
    container.appendChild(details);
  });
}

function renderHeroCard(config) {
  const wrap = document.getElementById("hero-card");
  wrap.replaceChildren();
  config.rows.forEach(({ label, value, dot }) => {
    const row = document.createElement("div");
    row.className = "mini-row";
    const dotEl = document.createElement("span");
    dotEl.className = "dot";
    dotEl.style.background = dot;
    const labelEl = document.createElement("span");
    labelEl.textContent = label;
    const valueEl = document.createElement("strong");
    valueEl.textContent = value;
    row.append(dotEl, labelEl, valueEl);
    wrap.appendChild(row);
  });
  const foot = document.createElement("div");
  foot.className = "mini-foot";
  foot.textContent = config.foot;
  wrap.appendChild(foot);
}

function renderCards(items, containerId, className) {
  const container = document.getElementById(containerId);
  container.replaceChildren();
  items.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = className;
    if (className === "feature") {
      const idx = document.createElement("span");
      idx.className = "feature-index";
      idx.textContent = String(index + 1).padStart(2, "0");
      const h = document.createElement("h2");
      h.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.desc;
      article.append(idx, h, p);
    } else {
      const h = document.createElement("h3");
      h.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.body;
      article.append(h, p);
    }
    container.appendChild(article);
  });
}

function renderProductSwitch(product) {
  const container = document.getElementById("product-switch");
  container.replaceChildren();
  PRODUCTS.forEach((p) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.product = p.id;
    button.textContent = p.nav[currentLang];
    button.setAttribute("aria-pressed", String(p.id === product.id));
    button.addEventListener("click", () => switchProduct(p.id));
    container.appendChild(button);
  });
}

// 按「当前产品 + 系统深浅模式」把主题色写进根元素，CSS 里所有强调色都引用这些变量。
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme() {
  const product = currentProductData();
  const theme = product.theme || PRODUCTS[0].theme;
  const palette = colorSchemeQuery.matches ? theme.dark : theme.light;
  const root = document.documentElement;
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--accent-deep", palette.accentDeep);
  root.style.setProperty("--accent-shadow", palette.accentShadow);
  root.dataset.product = product.id;
}

colorSchemeQuery.addEventListener("change", applyTheme);

function applyState() {
  const product = currentProductData();
  const t = product.i18n[currentLang];
  if (!t) return;

  applyTheme();
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = t.metaDesc;

  const brand = product.brand[currentLang] || product.brand["zh-Hans"];
  text(document.querySelector(".brand-mark"), brand.mark);
  text(document.querySelector(".brand-name"), brand.name);
  text(document.getElementById("header-tag"), t.navSupport);

  renderProductSwitch(product);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  renderHeroCard(t.heroCard);
  renderCards(t.features, "feature-grid", "feature");
  renderCards(t.policies, "policy-grid", "policy");
  renderFaq(t.faq, document.getElementById("faq-list"));

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === currentLang));
  });

  const mail = document.getElementById("contact-email");
  mail.href = `mailto:${SUPPORT_EMAIL}`;
  mail.textContent = SUPPORT_EMAIL;

  text(document.getElementById("footer-left"), t.footerLeft);
  text(document.getElementById("footer-right"), SITE_FOOTER_RIGHT[currentLang]);

  localStorage.setItem(STORAGE_LANG, currentLang);
  localStorage.setItem(STORAGE_PRODUCT, currentProduct);
  const url = new URL(location.href);
  url.searchParams.set("lang", currentLang);
  url.searchParams.set("product", currentProduct);
  history.replaceState(null, "", url);
}

function switchLanguage(lang) {
  if (!I18N_LANG_KEYS.includes(lang)) return;
  currentLang = lang;
  applyState();
}

function switchProduct(id) {
  if (!PRODUCTS.some((p) => p.id === id)) return;
  currentProduct = id;
  applyState();
}

// 页脚右侧是全站共用的授权说明，不属于任何单个产品。
const SITE_FOOTER_RIGHT = {
  "zh-Hans": "Microsoft Fluent Emoji 图标依据 MIT 许可使用",
  "zh-Hant": "Microsoft Fluent Emoji 圖示依據 MIT 授權使用",
  en: "Emoji icons by Microsoft Fluent Emoji (MIT License)",
};

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => switchLanguage(button.dataset.lang));
});

applyState();
