// 换成你自己的技术支持邮箱。
const SUPPORT_EMAIL = "support@yakkha.net";

const I18N = {
  "zh-Hans": {
    metaDesc: "日迹技术支持与隐私说明：常见问题、数据存放、iCloud 同步、健康权限与联系方式。",
    pageTitle: "日迹 · 技术支持",
    brandMark: "日",
    brand: "日迹",
    navSupport: "技术支持",
    heroKicker: "关于日迹",
    heroTitle: "把每天的小事，稳稳记下来。",
    heroDesc: "喝水、吃饭、便便、运动、用药、身体指标，六类记录一触即达。这里整理了最常见的问题，以及我们如何处理你的数据。",
    version: "适用 iOS 17 及以上 · 版本 0.15",
    ctaFaq: "常见问题",
    ctaContact: "联系我们",
    miniWater: "喝水",
    miniMove: "运动",
    miniPoop: "便便",
    miniVitals: "身体指标",
    miniFoot: "今天记得不错",
    feature1Title: "随手就记",
    feature1Desc: "首页六大类，点一下打开面板。常用量、自定义食物与药品都在手边。",
    feature2Title: "趋势看得见",
    feature2Desc: "近 7 天、30 天、12 周自由切换，概览、曲线、分布和打卡日历一起看。",
    feature3Title: "数据在你手里",
    feature3Desc: "默认只存本机；登录 iCloud 后同步到你自己的私人数据库，开发者看不到。",
    faqKicker: "FAQ",
    faqTitle: "常见问题",
    faqDesc: "点开你想了解的问题。",
    privacyKicker: "PRIVACY",
    privacyTitle: "隐私与数据",
    privacyDesc: "本页同时作为日迹的隐私政策。我们尽量用大白话写清楚。",
    policy1Title: "我们收集什么",
    policy1Body: "不收集你的个人信息，也不要求注册账号。你记下的内容只存在这台设备的 App 私有目录；如果你登录 iCloud，则同步到你自己账户下的私人数据库。开发者没有服务器，也读不到这些内容。",
    policy2Title: "健康数据",
    policy2Body: "日迹不会读取健康 App 里的任何历史数据。开启健康同步后，只会把饮水、运动、体重、心率、血糖和血压写入健康 App，每一项都能在系统设置里单独关闭。",
    policy3Title: "第三方与跟踪",
    policy3Body: "没有广告 SDK，没有第三方统计 SDK，不读取通讯录、位置或相册，也不会拿你的数据做画像或推荐。通知、iCloud 和健康同步都由你自己决定开不开。",
    policy4Title: "删除数据",
    policy4Body: "删除单条记录可在时间线里操作；卸载 App 会移除本机数据。iCloud 私人数据库里的内容可以在系统设置的 iCloud 存储管理中处理。需要协助时请通过下方邮箱联系我们。",
    contactKicker: "CONTACT",
    contactTitle: "还需要帮忙？",
    contactDesc: "把问题发给我们，附上机型、iOS 版本和 App 版本，描述得越具体越好。请不要附带不想外传的隐私内容。",
    contactNote: "这是技术支持与隐私政策页面。",
    footerLeft: "日迹 · 把小事记下来",
    footerRight: "Microsoft Fluent Emoji 图标依据 MIT 许可使用",
    faq: [
      {
        q: "我的记录存在哪里？开发者能看到吗？",
        a: "默认存在这台设备的 App 私有目录，只有日迹自己能读。登录 iCloud 后会同步到你自己的私人数据库；开发者没有服务器，也看不到任何一条记录。"
      },
      {
        q: "怎么开启 iCloud 同步？",
        a: "在 iOS「设置 → 顶部 Apple ID → iCloud」里开启 iCloud Drive 即可，App 会自动使用你的私人数据库，不需要另外注册账号。首次同步需要联网。"
      },
      {
        q: "日迹会读取健康 App 的数据吗？",
        a: "不会。日迹只把饮水、运动、体重、心率、血糖和血压写入健康 App；Apple 要求 HealthKit 应用同时声明读和写的用途，所以设置里会看到两个说明。你可以在「健康 → 数据访问与设备 → 日迹」逐项关闭。"
      },
      {
        q: "桌面小组件不更新怎么办？",
        a: "先打开一次日迹，今日摘要会立刻刷新。小组件也会在跨天后 00:01 和每 30 分钟尝试更新。若仍然空白，删除小组件后重新添加即可。"
      },
      {
        q: "如何导出我的记录？",
        a: "进入「设置 → 导出数据 → CSV」，通过 iOS 分享菜单存到「文件」或发送到电脑。"
      },
      {
        q: "提醒没有响？",
        a: "检查「系统设置 → 通知 → 日迹」是否允许通知，并在 App 内确认「每日提醒」已开启。专注模式也可能暂时拦截通知。"
      },
      {
        q: "可以切换语言或深浅主题吗？",
        a: "可以。在「设置」里选择简体中文、繁体中文或 English；外观可选跟随系统、浅色或深色。切换语言后，通知和小组件也会跟着更新。"
      },
      {
        q: "记错了能修改吗？",
        a: "在时间线里点那条记录就能编辑。删除后 4.5 秒内点「撤销」可以恢复。"
      },
      {
        q: "支持哪些系统？",
        a: "需要 iOS 17 及以上、iPhone。健康同步和 iCloud 同步分别依赖你在系统里授予的权限。"
      },
      {
        q: "如何反馈问题？",
        a: "用下方邮箱联系我们，附上机型、iOS 版本、App 版本和操作步骤，通常 1–2 个工作日内回复。"
      }
    ]
  },

  "zh-Hant": {
    metaDesc: "日跡技術支援與隱私說明：常見問題、資料存放、iCloud 同步、健康權限與聯絡方式。",
    pageTitle: "日跡 · 技術支援",
    brandMark: "日",
    brand: "日跡",
    navSupport: "技術支援",
    heroKicker: "關於日跡",
    heroTitle: "把每天的小事，穩穩記下來。",
    heroDesc: "喝水、吃飯、便便、運動、用藥、身體指標，六類記錄一觸即達。這裡整理了最常見的問題，以及我們如何處理你的資料。",
    version: "適用 iOS 17 及以上 · 版本 0.15",
    ctaFaq: "常見問題",
    ctaContact: "聯絡我們",
    miniWater: "喝水",
    miniMove: "運動",
    miniPoop: "便便",
    miniVitals: "身體指標",
    miniFoot: "今天記得不錯",
    feature1Title: "隨手就記",
    feature1Desc: "首頁六大類，點一下開啟面板。常用量、自訂食物與藥品都在手邊。",
    feature2Title: "趨勢看得見",
    feature2Desc: "近 7 天、30 天、12 週自由切換，概覽、曲線、分布和打卡日曆一起看。",
    feature3Title: "資料在你手裡",
    feature3Desc: "預設只存本機；登入 iCloud 後同步到你自己的私人資料庫，開發者看不到。",
    faqKicker: "FAQ",
    faqTitle: "常見問題",
    faqDesc: "點開你想了解的問題。",
    privacyKicker: "PRIVACY",
    privacyTitle: "隱私與資料",
    privacyDesc: "本頁同時作為日跡的隱私政策。我們盡量用大白話寫清楚。",
    policy1Title: "我們收集什麼",
    policy1Body: "不收集你的個人資訊，也不要求註冊帳號。你記下的內容只存在這臺設備的 App 私有目錄；如果你登入 iCloud，則同步到你自己帳號下的私人資料庫。開發者沒有伺服器，也讀不到這些內容。",
    policy2Title: "健康資料",
    policy2Body: "日跡不會讀取健康 App 裡的任何歷史資料。開啟健康同步後，只會把飲水、運動、體重、心率、血糖和血壓寫入健康 App，每一項都能在系統設定裡單獨關閉。",
    policy3Title: "第三方與追蹤",
    policy3Body: "沒有廣告 SDK，沒有第三方統計 SDK，不讀取通訊錄、位置或相簿，也不會拿你的資料做畫像或推薦。通知、iCloud 和健康同步都由你自己決定開不開。",
    policy4Title: "刪除資料",
    policy4Body: "刪除單條記錄可在時間軸裡操作；卸載 App 會移除本機資料。iCloud 私人資料庫裡的內容可以在系統設定的 iCloud 儲存管理中處理。需要協助時請透過下方郵箱聯絡我們。",
    contactKicker: "CONTACT",
    contactTitle: "還需要幫忙？",
    contactDesc: "把問題發給我們，附上機型、iOS 版本和 App 版本，描述得越具體越好。請不要附帶不想外傳的隱私內容。",
    contactNote: "這是技術支援與隱私政策頁面。",
    footerLeft: "日跡 · 把小事記下來",
    footerRight: "Microsoft Fluent Emoji 圖示依據 MIT 授權使用",
    faq: [
      {
        q: "我的記錄存在哪裡？開發者能看到嗎？",
        a: "預設存在這臺設備的 App 私有目錄，只有日跡自己能讀。登入 iCloud 後會同步到你自己的私人資料庫；開發者沒有伺服器，也看不到任何一條記錄。"
      },
      {
        q: "怎麼開啟 iCloud 同步？",
        a: "在 iOS「設定 → 頂部 Apple ID → iCloud」裡開啟 iCloud Drive 即可，App 會自動使用你的私人資料庫，不需要另外註冊帳號。首次同步需要連網。"
      },
      {
        q: "日跡會讀取健康 App 的資料嗎？",
        a: "不會。日跡只把飲水、運動、體重、心率、血糖和血壓寫入健康 App；Apple 要求 HealthKit 應用程式同時聲明讀和寫的用途，所以設定裡會看到兩個說明。你可以在「健康 → 資料存取與裝置 → 日跡」逐項關閉。"
      },
      {
        q: "桌面小工具不更新怎麼辦？",
        a: "先開啟一次日跡，今日摘要會立刻重新整理。小工具也會在跨天後 00:01 和每 30 分鐘嘗試更新。若仍然空白，刪除小工具後重新加入即可。"
      },
      {
        q: "如何匯出我的記錄？",
        a: "進入「設定 → 匯出資料 → CSV」，透過 iOS 分享選單存到「檔案」或傳送到電腦。"
      },
      {
        q: "提醒沒有響？",
        a: "檢查「系統設定 → 通知 → 日跡」是否允許通知，並在 App 內確認「每日提醒」已開啟。專注模式也可能暫時攔截通知。"
      },
      {
        q: "可以切換語言或深淺主題嗎？",
        a: "可以。在「設定」裡選擇簡體中文、繁體中文或 English；外觀可選跟隨系統、淺色或深色。切換語言後，通知和小工具也會跟著更新。"
      },
      {
        q: "記錯了能修改嗎？",
        a: "在時間軸裡點那條記錄就能編輯。刪除後 4.5 秒內點「撤銷」可以恢復。"
      },
      {
        q: "支援哪些系統？",
        a: "需要 iOS 17 及以上、iPhone。健康同步和 iCloud 同步分別依賴你在系統裡授予的權限。"
      },
      {
        q: "如何回饋問題？",
        a: "用下方郵箱聯絡我們，附上機型、iOS 版本、App 版本和操作步驟，通常 1–2 個工作天內回覆。"
      }
    ]
  },

  "en": {
    metaDesc: "Lifememo support and privacy: FAQ, where your data lives, iCloud sync, Health permissions and contact.",
    pageTitle: "Lifememo · Support",
    brandMark: "L",
    brand: "Lifememo",
    navSupport: "Support",
    heroKicker: "ABOUT LIFEMEMO",
    heroTitle: "A quiet place for the little things.",
    heroDesc: "Log water, meals, bathroom visits, workouts, medication and vitals in a tap. Here are the questions we hear most, and a plain-language note on how your data is handled.",
    version: "For iOS 17 or later · Version 0.15",
    ctaFaq: "FAQ",
    ctaContact: "Contact us",
    miniWater: "Water",
    miniMove: "Workout",
    miniPoop: "Bathroom",
    miniVitals: "Vitals",
    miniFoot: "A good day of logging",
    feature1Title: "Log in a tap",
    feature1Desc: "Six categories on the home screen. Presets, custom foods and your own meds are always within reach.",
    feature2Title: "See the trend",
    feature2Desc: "Switch between 7 days, 30 days and 12 weeks. Overview, charts, breakdowns and a consistency calendar in one place.",
    feature3Title: "Yours to keep",
    feature3Desc: "Stored on your device by default. Sign in to iCloud and it syncs to your own private database — never ours.",
    faqKicker: "FAQ",
    faqTitle: "Frequently asked questions",
    faqDesc: "Tap a question to see the answer.",
    privacyKicker: "PRIVACY",
    privacyTitle: "Privacy and your data",
    privacyDesc: "This page also serves as Lifememo's privacy policy. We wrote it in plain language.",
    policy1Title: "What we collect",
    policy1Body: "We don't collect personal information and there is no account to create. Entries live in the app's private directory on your device, or in your own private iCloud database if you sign in. The developer runs no server and cannot read any of it.",
    policy2Title: "Health data",
    policy2Body: "Lifememo never reads history from the Health app. When you turn on Health writing, it only writes water, workouts, weight, heart rate, blood glucose and blood pressure. Each type can be switched off individually in system settings.",
    policy3Title: "Third parties and tracking",
    policy3Body: "No ad SDKs, no analytics SDKs, and no access to contacts, location or photos. We don't profile your data or use it for recommendations. Notifications, iCloud and Health writing are all optional.",
    policy4Title: "Deleting data",
    policy4Body: "Delete a single entry from the timeline; uninstalling the app removes local data. Anything in your private iCloud database can be managed from iCloud Storage settings. Email us below if you need a hand.",
    contactKicker: "CONTACT",
    contactTitle: "Still need help?",
    contactDesc: "Email us with your device model, iOS version, app version and the steps to reproduce. The more specific you are, the faster we can help. Please don't include anything private you'd rather not send.",
    contactNote: "This page covers technical support and privacy policy.",
    footerLeft: "Lifememo · the little things, remembered",
    footerRight: "Emoji icons by Microsoft Fluent Emoji (MIT License)",
    faq: [
      {
        q: "Where is my data stored? Can you see it?",
        a: "By default, entries live in the app's private directory on your device and only Lifememo can read them. Sign in to iCloud and they sync to your own private database. The developer runs no server and cannot see any entry."
      },
      {
        q: "How do I turn on iCloud sync?",
        a: "Go to iOS Settings → your Apple ID → iCloud and enable iCloud Drive. The app will use your own private database automatically — no separate account needed. The first sync requires an internet connection."
      },
      {
        q: "Does Lifememo read my Health app data?",
        a: "No. Lifememo only writes water, workouts, weight, heart rate, blood glucose and blood pressure to Health. Apple requires HealthKit apps to declare both read and write purposes, which is why you see two descriptions. You can turn each type off in Health → Data Access & Devices → Lifememo."
      },
      {
        q: "The home screen widget isn't updating.",
        a: "Open Lifememo once and today's summary refreshes immediately. The widget also refreshes at 00:01 after a date change and every 30 minutes. If it is still blank, remove the widget and add it again."
      },
      {
        q: "How do I export my entries?",
        a: "Go to Settings → Export data → CSV, then use the iOS share sheet to save it to Files or send it to a computer."
      },
      {
        q: "My reminder didn't fire.",
        a: "Check Settings → Notifications → Lifememo is allowed, and confirm Daily reminder is on inside the app. Focus modes can also temporarily block notifications."
      },
      {
        q: "Can I change the language or appearance?",
        a: "Yes. In Settings choose Simplified Chinese, Traditional Chinese or English. Appearance can follow the system, or stay light or dark. Notifications and widgets update after you switch."
      },
      {
        q: "Can I fix a mistaken entry?",
        a: "Tap the entry in the timeline to edit it. After deleting, tap Undo within 4.5 seconds to restore it."
      },
      {
        q: "Which iOS versions are supported?",
        a: "iPhone with iOS 17 or later. Health writing and iCloud sync depend on the permissions you grant in system settings."
      },
      {
        q: "How do I report a problem?",
        a: "Use the email below and include your device model, iOS version, app version and the steps to reproduce. We usually reply within one to two business days."
      }
    ]
  }
};

const STORAGE_KEY = "lifememo-support-lang";

function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl && I18N[fromUrl]) return fromUrl;

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && I18N[saved]) return saved;

  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("zh")) {
    return /hant|tw|hk|mo/.test(nav) ? "zh-Hant" : "zh-Hans";
  }
  return "en";
}

let currentLang = detectLanguage();

function renderFaq(items) {
  const list = document.getElementById("faq-list");
  list.replaceChildren();

  items.forEach(({ q, a }) => {
    const details = document.createElement("details");
    details.className = "faq-item";

    const summary = document.createElement("summary");
    summary.textContent = q;

    const answer = document.createElement("p");
    answer.className = "faq-answer";
    answer.textContent = a;

    details.append(summary, answer);
    list.appendChild(details);
  });
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.title = t.pageTitle;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = t.metaDesc;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  renderFaq(t.faq);

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });

  const mail = document.getElementById("contact-email");
  mail.href = `mailto:${SUPPORT_EMAIL}`;
  mail.textContent = SUPPORT_EMAIL;

  localStorage.setItem(STORAGE_KEY, lang);
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage(currentLang);
