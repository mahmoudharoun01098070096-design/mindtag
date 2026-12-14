const STORAGE_KEY = "mindtag-state";

const copy = {
  eg: {
    settingsEyebrow: "إدارة حسابك",
    settingsTitle: "الإعدادات",
    settingsSubtitle: "تحكم في بيانات حسابك وتفضيلاتك بكل سهولة.",
    scheduleEyebrow: "مهامك",
    scheduleTitle: "جدولي",
    scheduleSubtitle: "المهام اللي عليك النهارده، علّمها لما تخلّصها.",
    assistantEyebrow: "المساعد",
    assistantTitle: "مساعدي",
    assistantSubtitle: "اسأل عن الحساب، الجدول، أو الإعدادات.",
    loggedEyebrow: "الحساب",
    loggedTitle: "تم تسجيل الخروج",
    loggedSubtitle: "بياناتك لسه محفوظة على الجهاز ده.",
    accountPersonal: "حساب شخصي",
    accountWork: "حساب العمل",
    editProfile: "تعديل الملف الشخصي",
    accountSectionTitle: "بيانات الحساب",
    accountSectionSub: "إدارة معلوماتك الشخصية وأمان حسابك",
    personalTitle: "البيانات الشخصية",
    personalSub: "تعديل الاسم، البريد الإلكتروني، رقم الهاتف والصورة",
    securityTitle: "الأمان والخصوصية",
    securitySub: "تغيير كلمة المرور وطرق حماية الحساب",
    notifTitle: "الإشعارات والتنبيهات",
    notifSub: "تحكم في المهام والتنبيهات والملخص اليومي",
    prefsSectionTitle: "التفضيلات والإعدادات",
    prefsSectionSub: "خصص تجربة الاستخدام حسب تفضيلاتك",
    languageTitle: "اللغة",
    themeTitle: "الشكل والألوان",
    themeLight: "الوضع الفاتح مفعل",
    themeDark: "الوضع الداكن مفعل",
    themeToggle: "تبديل الوضع الفاتح والداكن",
    logout: "تسجيل الخروج",
    navAccount: "حسابي",
    navSchedule: "جدولي",
    navAssistant: "مساعدي",
    lang_eg: "مصري (عامية مصرية)",
    lang_ar: "عربي (فصحى)",
    lang_en: "English",
    close: "إغلاق",
    cancel: "إلغاء",
    save: "حفظ",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    currentPassword: "كلمة المرور الحالية",
    newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور",
    passwordHintEmpty: "لسه مفيش كلمة مرور. اكتب الجديدة وأكّدها.",
    passwordHintSet: "اكتب كلمة المرور الحالية عشان تقدر تغيّرها.",
    logoutLead: "متأكد إنك عايز تسجّل خروج من الحساب على الجهاز ده؟",
    logoutConfirm: "تسجيل الخروج",
    loggedOutText: "حسابك لسه محفوظ على الجهاز. سجّل الدخول عشان تكمل.",
    login: "تسجيل الدخول",
    notifTasks: "تنبيهات المهام",
    notifTasksSub: "لما تتضاف مهمة أو معاد يقرب",
    notifAlerts: "التنبيهات",
    notifAlertsSub: "تنبيهات الحساب والنشاط",
    notifDigest: "الملخص اليومي",
    notifDigestSub: "ملخص يومي بمهامك",
    taskProgress: "{done} من {total} مهام خلصت",
    taskPlaceholder: "أضف مهمة جديدة",
    addTask: "إضافة",
    taskEmpty: "مفيش مهام دلوقتي.",
    deleteTask: "حذف المهمة",
    chatPlaceholder: "اكتب رسالتك...",
    send: "إرسال",
    assistantHello: "أهلاً، أنا مساعد Mindtag. اسألني عن الخروج، الإشعارات، اللغة، كلمة المرور، أو جدولك.",
    replyLogout: "عشان تسجّل خروج، ارجع لحسابي واضغط تسجيل الخروج، وبعدين أكّد.",
    replyNotif: "من الإعدادات افتح الإشعارات والتنبيهات، وقدّر تشغّل تنبيهات المهام والتنبيهات والملخص اليومي.",
    replyLang: "غيّر اللغة من قائمة اللغة. فيه مصري، عربي، وإنجليزي.",
    replyTasks: "جدولك في تبويب جدولي. علّم المهمة لما تخلّصها، أو ضيف مهمة جديدة.",
    replyPassword: "من الأمان والخصوصية تقدر تغيّر كلمة المرور. الجديدة لازم تبقى 6 حروف على الأقل وتتأكد منها.",
    replyDefault: "أقدر أساعدك في الإعدادات والجدول والإشعارات. جرّب تسأل عن الخروج أو اللغة أو المهام.",
    errName: "اكتب الاسم.",
    errEmail: "اكتب بريد إلكتروني صحيح.",
    errPhone: "رقم الهاتف محتاج 8 أرقام على الأقل.",
    errCurrent: "كلمة المرور الحالية مش صحيحة.",
    errLength: "كلمة المرور الجديدة لازم تبقى 6 حروف على الأقل.",
    errMatch: "تأكيد كلمة المرور مش مطابق.",
    toastProfile: "تم حفظ البيانات الشخصية.",
    toastPassword: "كلمة المرور اتغيرت.",
    toastNotif: "تم حفظ إعدادات الإشعارات.",
    toastLanguage: "تم تغيير اللغة.",
    toastAccount: "تم التبديل إلى {account}.",
    toastLogout: "تم تسجيل الخروج.",
    toastLogin: "أهلًا بيك تاني.",
    toastTask: "تمت إضافة المهمة.",
    toastNeedLogin: "سجّل الدخول الأول.",
    task1: "مراجعة مشروع Mindtag",
    task2: "اجتماع الفريق",
    task3: "تحديث إعدادات الحساب"
  },
  ar: {
    settingsEyebrow: "إدارة حسابك",
    settingsTitle: "الإعدادات",
    settingsSubtitle: "تحكّم في بيانات حسابك وتفضيلاتك بسهولة.",
    scheduleEyebrow: "مهامك",
    scheduleTitle: "جدولي",
    scheduleSubtitle: "مهام اليوم. علّم المهمة عند إنجازها.",
    assistantEyebrow: "المساعد",
    assistantTitle: "مساعدي",
    assistantSubtitle: "اسأل عن الحساب أو الجدول أو الإعدادات.",
    loggedEyebrow: "الحساب",
    loggedTitle: "تم تسجيل الخروج",
    loggedSubtitle: "بياناتك ما زالت محفوظة على هذا الجهاز.",
    accountPersonal: "حساب شخصي",
    accountWork: "حساب العمل",
    editProfile: "تعديل الملف الشخصي",
    accountSectionTitle: "بيانات الحساب",
    accountSectionSub: "إدارة معلوماتك الشخصية وأمان حسابك",
    personalTitle: "البيانات الشخصية",
    personalSub: "تعديل الاسم والبريد الإلكتروني ورقم الهاتف والصورة",
    securityTitle: "الأمان والخصوصية",
    securitySub: "تغيير كلمة المرور وطرق حماية الحساب",
    notifTitle: "الإشعارات والتنبيهات",
    notifSub: "التحكم في المهام والتنبيهات والملخص اليومي",
    prefsSectionTitle: "التفضيلات والإعدادات",
    prefsSectionSub: "خصّص تجربة الاستخدام حسب تفضيلاتك",
    languageTitle: "اللغة",
    themeTitle: "الشكل والألوان",
    themeLight: "الوضع الفاتح مفعّل",
    themeDark: "الوضع الداكن مفعّل",
    themeToggle: "التبديل بين الوضع الفاتح والداكن",
    logout: "تسجيل الخروج",
    navAccount: "حسابي",
    navSchedule: "جدولي",
    navAssistant: "مساعدي",
    lang_eg: "مصري (عامية مصرية)",
    lang_ar: "عربي (فصحى)",
    lang_en: "English",
    close: "إغلاق",
    cancel: "إلغاء",
    save: "حفظ",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    currentPassword: "كلمة المرور الحالية",
    newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور",
    passwordHintEmpty: "لا توجد كلمة مرور بعد. اكتب الجديدة ثم أكّدها.",
    passwordHintSet: "اكتب كلمة المرور الحالية لتتمكن من تغييرها.",
    logoutLead: "هل تريد تسجيل الخروج من الحساب على هذا الجهاز؟",
    logoutConfirm: "تسجيل الخروج",
    loggedOutText: "حسابك ما زال محفوظًا على الجهاز. سجّل الدخول للمتابعة.",
    login: "تسجيل الدخول",
    notifTasks: "تنبيهات المهام",
    notifTasksSub: "عند إضافة مهمة أو اقتراب موعد",
    notifAlerts: "التنبيهات",
    notifAlertsSub: "تنبيهات الحساب والنشاط",
    notifDigest: "الملخص اليومي",
    notifDigestSub: "ملخص يومي لمهامك",
    taskProgress: "أُنجزت {done} من {total} مهام",
    taskPlaceholder: "أضف مهمة جديدة",
    addTask: "إضافة",
    taskEmpty: "لا توجد مهام الآن.",
    deleteTask: "حذف المهمة",
    chatPlaceholder: "اكتب رسالتك...",
    send: "إرسال",
    assistantHello: "مرحبًا، أنا مساعد Mindtag. اسألني عن تسجيل الخروج أو الإشعارات أو اللغة أو كلمة المرور أو جدولك.",
    replyLogout: "لتسجيل الخروج، ارجع إلى حسابي ثم اضغط تسجيل الخروج وأكّد العملية.",
    replyNotif: "من الإعدادات افتح الإشعارات والتنبيهات، ويمكنك تفعيل تنبيهات المهام والتنبيهات والملخص اليومي.",
    replyLang: "غيّر اللغة من قائمة اللغة. الخيارات: مصري، وعربي، وإنجليزي.",
    replyTasks: "جدولك في تبويب جدولي. علّم المهمة عند إنجازها أو أضف مهمة جديدة.",
    replyPassword: "من الأمان والخصوصية يمكنك تغيير كلمة المرور. يجب أن تكون الجديدة 6 أحرف على الأقل مع التأكيد.",
    replyDefault: "أستطيع مساعدتك في الإعدادات والجدول والإشعارات. جرّب السؤال عن الخروج أو اللغة أو المهام.",
    errName: "اكتب الاسم.",
    errEmail: "اكتب بريدًا إلكترونيًا صحيحًا.",
    errPhone: "رقم الهاتف يحتاج إلى 8 أرقام على الأقل.",
    errCurrent: "كلمة المرور الحالية غير صحيحة.",
    errLength: "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.",
    errMatch: "تأكيد كلمة المرور غير مطابق.",
    toastProfile: "تم حفظ البيانات الشخصية.",
    toastPassword: "تم تغيير كلمة المرور.",
    toastNotif: "تم حفظ إعدادات الإشعارات.",
    toastLanguage: "تم تغيير اللغة.",
    toastAccount: "تم التبديل إلى {account}.",
    toastLogout: "تم تسجيل الخروج.",
    toastLogin: "مرحبًا بعودتك.",
    toastTask: "تمت إضافة المهمة.",
    toastNeedLogin: "يرجى تسجيل الدخول أولًا.",
    task1: "مراجعة مشروع Mindtag",
    task2: "اجتماع الفريق",
    task3: "تحديث إعدادات الحساب"
  },
  en: {
    settingsEyebrow: "Manage your account",
    settingsTitle: "Settings",
    settingsSubtitle: "Control your account details and preferences.",
    scheduleEyebrow: "Your tasks",
    scheduleTitle: "My schedule",
    scheduleSubtitle: "Today's tasks. Check them off when you finish.",
    assistantEyebrow: "Assistant",
    assistantTitle: "My assistant",
    assistantSubtitle: "Ask about your account, schedule, or settings.",
    loggedEyebrow: "Account",
    loggedTitle: "You are signed out",
    loggedSubtitle: "Your details are still saved on this device.",
    accountPersonal: "Personal account",
    accountWork: "Work account",
    editProfile: "Edit profile",
    accountSectionTitle: "Account details",
    accountSectionSub: "Manage your personal information and security",
    personalTitle: "Personal information",
    personalSub: "Edit your name, email, phone number, and photo",
    securityTitle: "Security and privacy",
    securitySub: "Change your password and account protection",
    notifTitle: "Notifications",
    notifSub: "Control tasks, alerts, and the daily summary",
    prefsSectionTitle: "Preferences",
    prefsSectionSub: "Shape the experience around what you prefer",
    languageTitle: "Language",
    themeTitle: "Appearance",
    themeLight: "Light mode is on",
    themeDark: "Dark mode is on",
    themeToggle: "Toggle light and dark mode",
    logout: "Log out",
    navAccount: "Account",
    navSchedule: "Schedule",
    navAssistant: "Assistant",
    lang_eg: "Egyptian Arabic",
    lang_ar: "Arabic (Fusha)",
    lang_en: "English",
    close: "Close",
    cancel: "Cancel",
    save: "Save",
    name: "Name",
    email: "Email",
    phone: "Phone",
    currentPassword: "Current password",
    newPassword: "New password",
    confirmPassword: "Confirm password",
    passwordHintEmpty: "No password yet. Enter a new one and confirm it.",
    passwordHintSet: "Enter your current password to change it.",
    logoutLead: "Log out of this account on this device?",
    logoutConfirm: "Log out",
    loggedOutText: "Your account is still saved on this device. Log in to continue.",
    login: "Log in",
    notifTasks: "Task alerts",
    notifTasksSub: "When a task is added or a time is near",
    notifAlerts: "Alerts",
    notifAlertsSub: "Account and activity alerts",
    notifDigest: "Daily summary",
    notifDigestSub: "A daily summary of your tasks",
    taskProgress: "{done} of {total} tasks done",
    taskPlaceholder: "Add a task",
    addTask: "Add",
    taskEmpty: "No tasks right now.",
    deleteTask: "Delete task",
    chatPlaceholder: "Write a message...",
    send: "Send",
    assistantHello: "Hi, I'm the Mindtag assistant. Ask me about logout, notifications, language, your password, or your schedule.",
    replyLogout: "To log out, go back to Account, press Log out, then confirm.",
    replyNotif: "Open Notifications in Settings to turn task alerts, alerts, and the daily summary on or off.",
    replyLang: "Change the language from the Language menu. Egyptian Arabic, Arabic, and English are available.",
    replyTasks: "Your schedule is in the Schedule tab. Check a task when you finish it, or add a new one.",
    replyPassword: "Open Security and privacy to change your password. The new one needs at least 6 characters and a matching confirmation.",
    replyDefault: "I can help with settings, your schedule, and notifications. Try asking about logout, language, or tasks.",
    errName: "Enter your name.",
    errEmail: "Enter a valid email.",
    errPhone: "The phone number needs at least 8 digits.",
    errCurrent: "The current password is incorrect.",
    errLength: "The new password needs at least 6 characters.",
    errMatch: "The password confirmation does not match.",
    toastProfile: "Personal details saved.",
    toastPassword: "Password updated.",
    toastNotif: "Notification settings saved.",
    toastLanguage: "Language updated.",
    toastAccount: "Switched to {account}.",
    toastLogout: "You are logged out.",
    toastLogin: "Welcome back.",
    toastTask: "Task added.",
    toastNeedLogin: "Log in first.",
    task1: "Review the Mindtag project",
    task2: "Team meeting",
    task3: "Update account settings"
  }
};

const defaults = {
  loggedIn: true,
  theme: "light",
  language: "eg",
  view: "settings",
  accountId: "personal",
  password: "",
  accounts: {
    personal: {
      name: "وليد أحمد",
      email: "waleed@mindtag.app",
      phone: "01012345678"
    },
    work: {
      name: "وليد أحمد",
      email: "waleed.work@mindtag.app",
      phone: "0223456789"
    }
  },
  notifications: { tasks: true, alerts: true, digest: true },
  tasks: [
    { id: "t1", titleKey: "task1", done: false },
    { id: "t2", titleKey: "task2", done: true },
    { id: "t3", titleKey: "task3", done: false }
  ]
};

const $ = (id) => document.getElementById(id);

const els = {
  eyebrow: $("eyebrow"),
  pageTitle: $("pageTitle"),
  pageSubtitle: $("pageSubtitle"),
  accountWrap: $("accountWrap"),
  switchAccount: $("switchAccount"),
  accountMenu: $("accountMenu"),
  accountLabel: $("accountLabel"),
  avatar: $("avatar"),
  profileName: $("profileName"),
  profileEmail: $("profileEmail"),
  editProfileLabel: $("editProfileLabel"),
  themeToggle: $("themeToggle"),
  themeValue: $("themeValue"),
  languageValue: $("languageValue"),
  logoutLabel: $("logoutLabel"),
  viewSettings: $("view-settings"),
  viewSchedule: $("view-schedule"),
  viewAssistant: $("view-assistant"),
  viewLoggedOut: $("view-logged-out"),
  taskProgress: $("taskProgress"),
  taskForm: $("taskForm"),
  taskInput: $("taskInput"),
  taskList: $("taskList"),
  taskEmpty: $("taskEmpty"),
  addTaskButton: $("addTaskButton"),
  chatLog: $("chatLog"),
  chatForm: $("chatForm"),
  chatInput: $("chatInput"),
  sendButton: $("sendButton"),
  loggedOutAvatar: $("loggedOutAvatar"),
  loggedOutName: $("loggedOutName"),
  loggedOutText: $("loggedOutText"),
  loginButton: $("loginButton"),
  overlay: $("overlay"),
  sheetTitle: $("sheetTitle"),
  sheetBody: $("sheetBody"),
  sheetClose: $("sheetClose"),
  toast: $("toast")
};

let state = loadState();
let openPanel = null;
let toastTimer = 0;
let greeted = false;

function t(key) {
  const pack = copy[state.language] || copy.eg;
  return pack[key] ?? copy.eg[key] ?? key;
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return clone(defaults);
    return {
      ...clone(defaults),
      ...parsed,
      accounts: {
        personal: { ...defaults.accounts.personal, ...(parsed.accounts && parsed.accounts.personal) },
        work: { ...defaults.accounts.work, ...(parsed.accounts && parsed.accounts.work) }
      },
      notifications: { ...defaults.notifications, ...(parsed.notifications || {}) },
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : clone(defaults.tasks)
    };
  } catch (error) {
    return clone(defaults);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function currentAccount() {
  return state.accounts[state.accountId] || state.accounts.personal;
}

function initial(name) {
  const letter = String(name || "").trim().charAt(0);
  return letter || "•";
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
  els.themeToggle.checked = state.theme !== "dark";
  els.themeValue.textContent = t(state.theme === "dark" ? "themeDark" : "themeLight");
  els.themeToggle.setAttribute("aria-label", t("themeToggle"));
}

function applyLanguage() {
  const english = state.language === "en";
  document.documentElement.lang = english ? "en" : "ar";
  document.documentElement.dir = english ? "ltr" : "rtl";
  els.sheetClose.setAttribute("aria-label", t("close"));

  const text = {
    editProfileLabel: "editProfile",
    logoutLabel: "logout",
    loggedOutText: "loggedOutText",
    loginButton: "login",
    addTaskButton: "addTask",
    sendButton: "send",
    taskEmpty: "taskEmpty",
    accountSectionTitle: "accountSectionTitle",
    accountSectionSub: "accountSectionSub",
    prefsSectionTitle: "prefsSectionTitle",
    prefsSectionSub: "prefsSectionSub"
  };
  Object.entries(text).forEach(([id, key]) => {
    const node = $(id);
    if (node) node.textContent = t(key);
  });

  document.querySelectorAll(".i-personal-title").forEach((node) => { node.textContent = t("personalTitle"); });
  document.querySelectorAll(".i-personal-sub").forEach((node) => { node.textContent = t("personalSub"); });
  document.querySelectorAll(".i-security-title").forEach((node) => { node.textContent = t("securityTitle"); });
  document.querySelectorAll(".i-security-sub").forEach((node) => { node.textContent = t("securitySub"); });
  document.querySelectorAll(".i-notif-title").forEach((node) => { node.textContent = t("notifTitle"); });
  document.querySelectorAll(".i-notif-sub").forEach((node) => { node.textContent = t("notifSub"); });
  document.querySelectorAll(".i-language-title").forEach((node) => { node.textContent = t("languageTitle"); });
  document.querySelectorAll(".i-theme-title").forEach((node) => { node.textContent = t("themeTitle"); });

  const navKeys = { settings: "navAccount", schedule: "navSchedule", assistant: "navAssistant" };
  document.querySelectorAll(".nav-link").forEach((link) => {
    const label = t(navKeys[link.dataset.view]);
    const icon = link.querySelector("span");
    if (icon) {
      const symbol = icon.textContent;
      link.textContent = "";
      icon.textContent = symbol;
      link.append(icon, document.createTextNode(label));
    } else {
      link.textContent = label;
    }
  });

  els.languageValue.textContent = t("lang_" + state.language);
  els.taskInput.placeholder = t("taskPlaceholder");
  els.chatInput.placeholder = t("chatPlaceholder");
  els.accountLabel.textContent = t(state.accountId === "work" ? "accountWork" : "accountPersonal");
  els.accountMenu.querySelectorAll("[data-account]").forEach((button) => {
    const id = button.dataset.account;
    button.textContent = t(id === "work" ? "accountWork" : "accountPersonal");
    if (id === state.accountId) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

function setHeading(view) {
  const key = view === "loggedOut" ? "logged" : view;
  els.eyebrow.textContent = t(key + "Eyebrow");
  els.pageTitle.textContent = t(key + "Title");
  els.pageSubtitle.textContent = t(key + "Subtitle");
  document.title = t(key + "Title") + " | Mindtag";
}

function renderProfile() {
  const account = currentAccount();
  const letter = initial(account.name);
  els.avatar.textContent = letter;
  els.loggedOutAvatar.textContent = letter;
  els.profileName.textContent = account.name;
  els.loggedOutName.textContent = account.name;
  els.profileEmail.textContent = account.email;
}

function renderTasks() {
  const done = state.tasks.filter((task) => task.done).length;
  els.taskProgress.textContent = t("taskProgress")
    .replace("{done}", String(done))
    .replace("{total}", String(state.tasks.length));
  els.taskEmpty.hidden = state.tasks.length !== 0;
  els.taskList.replaceChildren();
  state.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task" + (task.done ? " done" : "");
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(task.done);
    input.dataset.task = task.id;
    const title = document.createElement("span");
    title.textContent = task.titleKey ? t(task.titleKey) : task.title;
    label.append(input, title);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost";
    remove.dataset.deleteTask = task.id;
    remove.setAttribute("aria-label", t("deleteTask"));
    remove.textContent = "×";
    item.append(label, remove);
    els.taskList.append(item);
  });
}

function renderNav() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = state.loggedIn && link.dataset.view === state.view;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function render() {
  applyLanguage();
  applyTheme();
  renderProfile();
  renderTasks();
  renderNav();
  const loggedIn = state.loggedIn;
  const view = state.view || "settings";
  els.viewSettings.hidden = !loggedIn || view !== "settings";
  els.viewSchedule.hidden = !loggedIn || view !== "schedule";
  els.viewAssistant.hidden = !loggedIn || view !== "assistant";
  els.viewLoggedOut.hidden = loggedIn;
  els.accountWrap.hidden = !loggedIn;
  document.querySelectorAll(".desktop-nav, .bottom-nav").forEach((nav) => {
    nav.hidden = !loggedIn;
  });
  setHeading(loggedIn ? view : "loggedOut");
}

function closeAccountMenu() {
  els.accountMenu.hidden = true;
  els.switchAccount.setAttribute("aria-expanded", "false");
}

function closeSheet() {
  els.overlay.hidden = true;
  document.body.classList.remove("sheet-open");
  openPanel = null;
}

function openSheet(name) {
  const panel = panels[name];
  if (!panel) return;
  openPanel = name;
  const view = panel();
  els.sheetTitle.textContent = view.title;
  els.sheetBody.innerHTML = view.html;
  els.overlay.hidden = false;
  document.body.classList.add("sheet-open");
  closeAccountMenu();
  if (view.bind) view.bind();
  const focusTarget = els.sheetBody.querySelector("input, button, textarea");
  (focusTarget || els.sheetClose).focus();
}

function field(label, id, type, value, extra) {
  return `<label class="field" for="${id}"><span>${esc(label)}</span><input id="${id}" name="${id}" type="${type}" value="${esc(value)}" ${extra || ""}></label>`;
}

function actions(confirmLabel, confirmClass) {
  return `<div class="sheet-actions"><button class="btn" type="button" data-action="cancel">${esc(t("cancel"))}</button><button class="${confirmClass}" type="submit">${esc(confirmLabel)}</button></div>`;
}

const panels = {
  profile() {
    const account = currentAccount();
    return {
      title: t("personalTitle"),
      html: `<form id="profileForm">
        <p class="lead">${esc(t("personalSub"))}</p>
        ${field(t("name"), "nameInput", "text", account.name, 'required maxlength="40"')}
        ${field(t("email"), "emailInput", "email", account.email, 'required maxlength="80"')}
        ${field(t("phone"), "phoneInput", "tel", account.phone, 'maxlength="20"')}
        <p class="form-error" id="formError"></p>
        ${actions(t("save"), "btn primary")}
      </form>`,
      bind() {
        $("profileForm").addEventListener("submit", (event) => {
          event.preventDefault();
          const name = $("nameInput").value.trim();
          const email = $("emailInput").value.trim();
          const phone = $("phoneInput").value.trim();
          const error = $("formError");
          if (!name) return (error.textContent = t("errName"));
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (error.textContent = t("errEmail"));
          if (phone && phone.replace(/\D/g, "").length < 8) return (error.textContent = t("errPhone"));
          state.accounts[state.accountId] = { name, email, phone };
          saveState();
          closeSheet();
          render();
          showToast(t("toastProfile"));
        });
      }
    };
  },
  security() {
    const hint = state.password ? t("passwordHintSet") : t("passwordHintEmpty");
    return {
      title: t("securityTitle"),
      html: `<form id="securityForm">
        <p class="lead">${esc(hint)}</p>
        ${field(t("currentPassword"), "currentInput", "password", "", 'autocomplete="current-password"')}
        ${field(t("newPassword"), "nextInput", "password", "", 'required minlength="6" autocomplete="new-password"')}
        ${field(t("confirmPassword"), "confirmInput", "password", "", 'required minlength="6" autocomplete="new-password"')}
        <p class="form-error" id="formError"></p>
        ${actions(t("save"), "btn primary")}
      </form>`,
      bind() {
        $("securityForm").addEventListener("submit", (event) => {
          event.preventDefault();
          const current = $("currentInput").value;
          const next = $("nextInput").value;
          const confirm = $("confirmInput").value;
          const error = $("formError");
          if (state.password && current !== state.password) return (error.textContent = t("errCurrent"));
          if (next.length < 6) return (error.textContent = t("errLength"));
          if (next !== confirm) return (error.textContent = t("errMatch"));
          state.password = next;
          saveState();
          closeSheet();
          showToast(t("toastPassword"));
        });
      }
    };
  },
  notifications() {
    const rows = [
      ["tasks", "notifTasks", "notifTasksSub"],
      ["alerts", "notifAlerts", "notifAlertsSub"],
      ["digest", "notifDigest", "notifDigestSub"]
    ];
    const html = rows.map(([key, title, sub]) => `
      <label class="setting-card">
        <span class="setting-text"><strong>${esc(t(title))}</strong><small>${esc(t(sub))}</small></span>
        <span class="toggle"><input type="checkbox" data-notif="${key}" ${state.notifications[key] ? "checked" : ""}><span class="slider"></span></span>
      </label>`).join("");
    return {
      title: t("notifTitle"),
      html,
      bind() {
        els.sheetBody.querySelectorAll("[data-notif]").forEach((input) => {
          input.addEventListener("change", () => {
            state.notifications[input.dataset.notif] = input.checked;
            saveState();
            showToast(t("toastNotif"));
          });
        });
      }
    };
  },
  language() {
    const html = ["eg", "ar", "en"].map((code) => `
      <label class="choice">
        <input type="radio" name="language" value="${code}" ${state.language === code ? "checked" : ""}>
        <span>${esc(t("lang_" + code))}</span>
      </label>`).join("");
    return {
      title: t("languageTitle"),
      html,
      bind() {
        els.sheetBody.querySelectorAll('input[name="language"]').forEach((input) => {
          input.addEventListener("change", () => {
            if (!input.checked) return;
            state.language = input.value;
            saveState();
            render();
            openSheet("language");
            showToast(t("toastLanguage"));
          });
        });
      }
    };
  },
  logout() {
    return {
      title: t("logout"),
      html: `<p class="lead">${esc(t("logoutLead"))}</p>
        <div class="sheet-actions">
          <button class="btn" type="button" data-action="cancel">${esc(t("cancel"))}</button>
          <button class="btn danger" id="confirmLogout" type="button">${esc(t("logoutConfirm"))}</button>
        </div>`,
      bind() {
        $("confirmLogout").addEventListener("click", () => {
          state.loggedIn = false;
          state.view = "settings";
          saveState();
          closeSheet();
          render();
          showToast(t("toastLogout"));
        });
      }
    };
  }
};

function setView(view) {
  if (!state.loggedIn) {
    showToast(t("toastNeedLogin"));
    return;
  }
  state.view = view;
  saveState();
  render();
  if (view === "assistant") ensureGreeting();
}

function ensureGreeting() {
  if (greeted) return;
  greeted = true;
  addMessage("bot", t("assistantHello"));
}

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = "msg msg-" + role;
  message.textContent = text;
  els.chatLog.append(message);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
}

function replyTo(text) {
  const question = text.toLowerCase();
  if (/خروج|logout|log out|sign out/.test(question)) return t("replyLogout");
  if (/اشعار|إشعار|تنبيه|notif|alert/.test(question)) return t("replyNotif");
  if (/لغ|language|english|عربي/.test(question)) return t("replyLang");
  if (/جدول|مهم|schedule|task/.test(question)) return t("replyTasks");
  if (/مرور|باسوورد|password|security|أمان/.test(question)) return t("replyPassword");
  return t("replyDefault");
}

document.querySelectorAll("[data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setView(link.dataset.view);
  });
});

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", () => openSheet(button.dataset.panel));
});

$("editProfile").addEventListener("click", () => openSheet("profile"));
$("logoutButton").addEventListener("click", () => openSheet("logout"));
els.loginButton.addEventListener("click", () => {
  state.loggedIn = true;
  state.view = "settings";
  saveState();
  render();
  showToast(t("toastLogin"));
});

els.switchAccount.addEventListener("click", () => {
  const open = els.accountMenu.hidden;
  els.accountMenu.hidden = !open;
  els.switchAccount.setAttribute("aria-expanded", open ? "true" : "false");
});

els.accountMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-account]");
  if (!button) return;
  state.accountId = button.dataset.account;
  saveState();
  closeAccountMenu();
  render();
  showToast(t("toastAccount").replace("{account}", els.accountLabel.textContent));
});

document.addEventListener("click", (event) => {
  if (!els.accountWrap.contains(event.target)) closeAccountMenu();
});

els.themeToggle.addEventListener("change", () => {
  state.theme = els.themeToggle.checked ? "light" : "dark";
  saveState();
  applyTheme();
});

els.sheetClose.addEventListener("click", closeSheet);
els.overlay.addEventListener("click", (event) => {
  if (event.target === els.overlay) closeSheet();
});
els.sheetBody.addEventListener("click", (event) => {
  if (event.target.closest("[data-action='cancel']")) closeSheet();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!els.overlay.hidden) closeSheet();
  closeAccountMenu();
});

els.taskList.addEventListener("change", (event) => {
  const input = event.target.closest("[data-task]");
  if (!input) return;
  const task = state.tasks.find((item) => item.id === input.dataset.task);
  if (!task) return;
  task.done = input.checked;
  input.closest(".task").classList.toggle("done", task.done);
  saveState();
  const done = state.tasks.filter((item) => item.done).length;
  els.taskProgress.textContent = t("taskProgress")
    .replace("{done}", String(done))
    .replace("{total}", String(state.tasks.length));
});

els.taskList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-task]");
  if (!button) return;
  state.tasks = state.tasks.filter((task) => task.id !== button.dataset.deleteTask);
  saveState();
  renderTasks();
});

els.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = els.taskInput.value.trim();
  if (!title) return;
  state.tasks.push({ id: "task-" + Date.now(), title, done: false });
  els.taskInput.value = "";
  saveState();
  renderTasks();
  showToast(t("toastTask"));
});

els.chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = els.chatInput.value.trim();
  if (!text) return;
  ensureGreeting();
  addMessage("user", text);
  els.chatInput.value = "";
  window.setTimeout(() => addMessage("bot", replyTo(text)), 250);
});

render();
if (state.loggedIn && state.view === "assistant") ensureGreeting();
