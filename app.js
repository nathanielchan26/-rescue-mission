(() => {
  "use strict";

  const STORE_KEY = "tingxie-master-v2";
  const DAY = 86400000;
  const seed = {
    lists: [
      { id: "smart-city", name: "智慧城市与生活", source: "O水准练习 · 第4单元", createdAt: "2026-12-20", wordIds: ["smart-bin", "mingxian", "shezhi", "chengdan", "huanjing"] },
      { id: "everyday-life", name: "日常生活与社区", source: "学校听写 · 第8周", createdAt: "2026-12-16", wordIds: ["zeren", "gongyuan", "fangbian"] }
    ],
    words: {
      "smart-bin": { id: "smart-bin", text: "智能垃圾桶", pinyin: "zhì néng lā jī tǒng", meaning: "智能垃圾桶", radical: "木字旁", parts: ["智：知 + 日", "能：厶 + 月", "桶：木 + 甬"], mnemonic: "这是一只聪明的垃圾桶，知道什么时候该清理，帮助社区保持整洁。", sentence: "社区安装了智能垃圾桶，让垃圾分类变得更方便。", status: "learning", ease: 2.5, interval: 1, dueAt: 0, sourceListIds: ["smart-city"], errors: 0 },
      "mingxian": { id: "mingxian", text: "明显", pinyin: "míng xiǎn", meaning: "清楚可见；显著", radical: "日字旁", parts: ["明：日 + 月", "显：日 + 业"], mnemonic: "太阳和月亮都照亮时，事物就会显得格外清楚。", sentence: "采用新方法后，回收率有了明显提升。", status: "learning", ease: 2.5, interval: 0, dueAt: 0, sourceListIds: ["smart-city"], errors: 1 },
      "shezhi": { id: "shezhi", text: "设置", pinyin: "shè zhì", meaning: "设立；安装", radical: "讠字旁", parts: ["设：讠 + 殳", "置：罒 + 直"], mnemonic: "先讨论计划，再把需要的东西安放在合适的位置。", sentence: "目前，图书馆门口设置了新的回收箱。", status: "new", ease: 2.5, interval: 0, dueAt: 0, sourceListIds: ["smart-city"], errors: 2 },
      "chengdan": { id: "chengdan", text: "承担", pinyin: "chéng dān", meaning: "担负；承受", radical: "提手旁", parts: ["承：手 + 三", "担：扌 + 旦"], mnemonic: "伸出双手，接过并肩负起一份责任。", sentence: "保护环境是每个市民都应该承担的责任。", status: "new", ease: 2.5, interval: 0, dueAt: 0, sourceListIds: ["smart-city"], errors: 0 },
      "huanjing": { id: "huanjing", text: "环境", pinyin: "huán jìng", meaning: "周围的自然与生活条件", radical: "提土旁", parts: ["环：王 + 不", "境：土 + 竟"], mnemonic: "我们身边的土地、空气和一切事物，共同构成生活环境。", sentence: "我们应该一起保护身边的环境。", status: "mastered", ease: 2.5, interval: 14, dueAt: Date.now() + 8 * DAY, sourceListIds: ["smart-city"], errors: 0 },
      "zeren": { id: "zeren", text: "责任", pinyin: "zé rèn", meaning: "应尽的义务", radical: "贝字旁", parts: ["责：丰 + 贝", "任：亻 + 壬"], mnemonic: "每个人都可以承担一份宝贵的责任。", sentence: "我们每个人都有责任减少浪费。", status: "learning", ease: 2.5, interval: 3, dueAt: Date.now() - DAY, sourceListIds: ["everyday-life"], errors: 0 },
      "gongyuan": { id: "gongyuan", text: "公园", pinyin: "gōng yuán", meaning: "供公众休闲的绿地", radical: "方框儿", parts: ["公：八 + 厶", "园：囗 + 元"], mnemonic: "社区里的一片公共绿地，大家都可以在这里休息。", sentence: "周末，许多家庭到公园散步。", status: "learning", ease: 2.5, interval: 1, dueAt: Date.now() + DAY, sourceListIds: ["everyday-life"], errors: 0 },
      "fangbian": { id: "fangbian", text: "方便", pinyin: "fāng biàn", meaning: "省事；便利", radical: "单人旁", parts: ["方：方向", "便：亻 + 更"], mnemonic: "找到合适的方法，让一件事做起来更省力。", sentence: "搭乘地铁出行既方便又环保。", status: "new", ease: 2.5, interval: 0, dueAt: 0, sourceListIds: ["everyday-life"], errors: 0 }
    },
    settings: { dyslexia: true, toneColors: false, ruler: false, speechRate: 0.85, locale: "zh-SG", hintPinyin: true, hintMeaning: false },
    reviewLog: [],
    mistakes: [],
    practicedDays: [],
    focusListIds: []
  };

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const loadState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (!saved || !saved.words || !saved.lists) return clone(seed);
      const restored = { ...clone(seed), ...saved, settings: { ...seed.settings, ...(saved.settings || {}) } };
      const legacyLists = {
        "smart-city": ["Smart City, Smarter Living", "O-Level practice · Unit 4"],
        "everyday-life": ["Everyday Life & Community", "School dictation · Week 8"]
      };
      for (const list of restored.lists) {
        const starter = seed.lists.find((item) => item.id === list.id);
        const oldValues = legacyLists[list.id];
        if (starter && oldValues && list.name === oldValues[0]) list.name = starter.name;
        if (starter && oldValues && list.source === oldValues[1]) list.source = starter.source;
        if (list.source === "My dictation") list.source = "自建听写词表";
        if (list.source === "Teacher focus · hard and at-risk words") list.source = "教师视图 · 较难及待加强词语";
      }
      const legacyWordNotes = {
        "smart-bin": { meaning: "smart rubbish bin", radical: "木 (wood)", mnemonic: "A clever bin that knows when it is full and helps keep the neighbourhood clean." },
        mingxian: { meaning: "obvious; evident", radical: "日 (sun)", mnemonic: "When both the sun and moon are shining, something is easy to see." },
        shezhi: { meaning: "to set up; to install", radical: "讠 (speech)", mnemonic: "People discuss (讠) a plan, then place (置) it carefully where it belongs." },
        chengdan: { meaning: "to undertake; to bear", radical: "扌 (hand)", mnemonic: "Use your hands (扌) to pick up and carry a responsibility." },
        huanjing: { meaning: "environment; surroundings", radical: "土 (earth)", mnemonic: "The earth (土) all around us is our shared environment." },
        zeren: { meaning: "responsibility; duty", radical: "贝 (shell)", mnemonic: "A valuable (贝) duty that each person (亻) can take on." },
        gongyuan: { meaning: "park", radical: "囗 (enclosure)", mnemonic: "A shared enclosed green space (囗) for everyone in the community." },
        fangbian: { meaning: "convenient", radical: "亻 (person)", mnemonic: "A person (亻) finds the right way (方) to make a task easier." }
      };
      for (const [id, oldNotes] of Object.entries(legacyWordNotes)) {
        const word = restored.words[id];
        const starter = seed.words[id];
        if (!word) continue;
        if (word.meaning === oldNotes.meaning) word.meaning = starter.meaning;
        if (word.radical === oldNotes.radical) word.radical = starter.radical;
        if (word.mnemonic === oldNotes.mnemonic) word.mnemonic = starter.mnemonic;
      }
      for (const word of Object.values(restored.words)) {
        if (word.meaning === "Add a meaning to personalize this word") word.meaning = "请补充词语释义";
        if (word.radical === "Please review 部首") word.radical = "请补充部首信息";
        if (word.mnemonic === "Look closely at each character and make your own memorable story.") word.mnemonic = "仔细观察每个汉字的结构，想一个容易记住的小故事。";
      }
      for (const item of restored.mistakes || []) {
        if (item.kind === "Dictation") item.kind = "听写";
        if (item.kind === "Dictation practice") item.kind = "听写练习";
        if (item.reason === "Needs another look") item.reason = "需要再练习一次";
        if (item.reason === "Review") item.reason = "待复习";
      }
      return restored;
    } catch (error) {
      console.warn("无法读取已保存的学习数据，正在使用初始词库。", error);
      return clone(seed);
    }
  };
  let state = loadState();
  let currentPage = "home";
  let openNavBranch = "study";
  let focusReturnPage = "home";
  let currentStage = 1;
  let selectedWordId = "";
  let selectedCharacterIndex = 0;
  let selectedParts = [];
  let partFeedback = "";
  let activeListId = state.lists[0]?.id || "";
  let libraryView = "lists";
  let practiceListId = activeListId;
  let studyWordIds = [];
  let dueReview = null;
  let dueReviewInterval = null;
  let arena = null;
  let handwritingMode = false;
  let installPromptEvent = null;
  let arenaTimer = null;
  let voiceExamState = null;
  let voiceRecognition = null;
  let voiceSpeechToken = 0;
  let imageData = "";
  let toastTimer;
  let rulerElement = null;
  const app = document.getElementById("app");
  const pageTitles = { home: "今日学习", lists: "我的词表", bank: "生词库", study: "学习路径", arena: "词语替换", worksheets: "练习纸", teacher: "教师视图", mistakes: "错题本", settings: "设置" };
  const pageBranches = { home: "study", study: "study", arena: "study", lists: "library", bank: "library", worksheets: "library", teacher: "insights", mistakes: "insights", settings: "insights" };
  const iconPaths = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h8"/>',
    list: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7m-7 4h7"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flower: '<path d="M12 12c-5-7 2-10 3-5 5-5 8 2 2 4 7 3 2 9-2 4-2 7-9 4-5-2-7-2-4-9 2-5z"/><circle cx="12" cy="12" r="2"/>',
    print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z"/><path d="M17 11h.01"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    download: '<path d="M12 4v12m-5-5 5 5 5-5"/><path d="M4 17v3h16v-3"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"/>',
    audio: '<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M17 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>',
    spark: '<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
  };
  function iconSvg(name) { return `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.book}</svg>`; }

  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    updateGarden();
  }
  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function uid() { return `w-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`; }
  function getWords(listId) {
    const list = state.lists.find((item) => item.id === listId);
    return (list?.wordIds || []).map((id) => state.words[id]).filter(Boolean);
  }
  function allWords() { return Object.values(state.words); }
  function prettyDate(date) {
    return new Intl.DateTimeFormat("zh-SG", { day: "numeric", month: "short", year: "numeric" }).format(date);
  }
  function formatClock(seconds) {
    const remaining = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
  }
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function setPage(page) {
    const destination = page === "library" ? "lists" : page === "practice" ? "home" : page;
    if (!pageTitles[destination]) return;
    if (destination === "lists" || destination === "bank") libraryView = destination === "bank" ? "words" : "lists";
    if (destination === "study" && currentPage !== "study") focusReturnPage = currentPage;
    if (destination !== "study" && dueReviewInterval) {
      clearInterval(dueReviewInterval);
      dueReviewInterval = null;
      dueReview = null;
    }
    stopVoiceExam();
    currentPage = destination;
    document.getElementById("quick-access-root").innerHTML = "";
    document.getElementById("page-title").textContent = pageTitles[destination];
    if (pageBranches[destination]) openNavBranch = pageBranches[destination];
    syncSidebar();
    document.getElementById("sidebar").classList.remove("open");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function syncSidebar() {
    document.querySelectorAll(".nav-branch").forEach((branch) => {
      const isOpen = branch.dataset.navBranch === openNavBranch;
      branch.classList.toggle("is-open", isOpen);
      branch.querySelector(".nav-branch-trigger")?.setAttribute("aria-expanded", String(isOpen));
      const children = branch.querySelector(".nav-children");
      if (children) {
        children.inert = !isOpen;
        children.setAttribute("aria-hidden", String(!isOpen));
      }
    });
    document.querySelectorAll(".nav-child[data-page]").forEach((item) => {
      item.classList.toggle("active", item.dataset.page === currentPage);
    });
  }
  function toggleNavBranch(branchName) {
    openNavBranch = openNavBranch === branchName ? "" : branchName;
    syncSidebar();
  }
  function render() {
    const views = { home: renderHome, lists: renderLibrary, bank: renderLibrary, study: renderStudy, arena: renderArena, worksheets: renderWorksheets, teacher: renderTeacher, mistakes: renderMistakes, settings: renderSettings };
    app.innerHTML = views[currentPage]();
    document.body.classList.toggle("dyslexia-mode", state.settings.dyslexia);
    document.body.classList.toggle("focus-mode", currentPage === "study" || (currentPage === "arena" && Boolean(arena)));
    if (currentPage === "study" && [2, 4].includes(currentStage)) setupWritingCanvas();
    if (["arena", "study"].includes(currentPage) && state.settings.ruler) showRuler();
    else hideRuler();
  }
  function updateGarden() {
    const streak = getPracticeStreak();
    const counter = document.getElementById("streak-count");
    if (counter) counter.textContent = `${streak} 天`;
  }
  function getPracticeStreak() {
    const practiced = new Set(state.practicedDays || []);
    let cursor = new Date();
    cursor.setUTCHours(0, 0, 0, 0);
    if (!practiced.has(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() - 1);
    let streak = 0;
    while (practiced.has(cursor.toISOString().slice(0, 10))) {
      streak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return streak;
  }
  function renderHome() {
    const dueCount = allWords().filter((word) => word.dueAt && word.dueAt <= Date.now()).length;
    return `<div class="home-heading"><div class="eyebrow">慢慢来，今天学一点就很好</div><h1>今日学习</h1><p>选择一件最想完成的小事。</p></div>
      <section class="continue-card"><div class="continue-copy"><span class="pill">接着上次</span><h2>继续你的学习</h2><p>${selectedWordId && state.words[selectedWordId] ? `从“${escapeHtml(state.words[selectedWordId].text)}”继续，按照自己的节奏练习。` : "进入学习路径，用五个轻松步骤认识词语。"}</p><button class="button" data-action="continue-learning">继续学习 ${iconSvg("arrow")}</button></div>${iconSvg("book")}</section>
      <section class="home-secondary">
        <article class="home-card due-review-card"><div class="home-card-icon">${iconSvg("clock")}</div><div><h3>两分钟轻松复习</h3><p>${dueCount ? `${dueCount} 个词语正好到了复习时间。` : "没有到期词语时，也可以随手温习一个。"}</p><button class="button button-quiet" data-action="start-due-review">开始 2 分钟复习</button></div></article>
        <article class="home-card streak-card"><div class="home-card-icon">${iconSvg("flower")}</div><div><h3>温柔的学习节奏</h3><p>不必追赶进度，每一次练习都算数。</p><strong id="streak-count">${getPracticeStreak()} 天</strong><small>连续练习</small></div></article>
      </section>`;
  }
  function startDueReview(durationMinutes = 2, preferredWordIds = []) {
    const dueIds = allWords().filter((word) => word.dueAt && word.dueAt <= Date.now()).sort((a, b) => a.dueAt - b.dueAt).map((word) => word.id);
    const wordIds = preferredWordIds.length ? preferredWordIds.filter((id) => state.words[id]) : dueIds.length ? dueIds : allWords().slice(0, 3).map((word) => word.id);
    if (!wordIds.length) { showToast("词库里还没有词语，请先添加词表。"); return; }
    if (dueReviewInterval) clearInterval(dueReviewInterval);
    dueReview = { wordIds, index: 0, deadline: Date.now() + durationMinutes * 60000, durationMinutes, status: "active" };
    studyWordIds = wordIds;
    selectedWordId = wordIds[0];
    currentStage = 5;
    setPage("study");
    dueReviewInterval = setInterval(() => {
      if (!dueReview || dueReview.status !== "active") return;
      const remaining = Math.max(0, Math.ceil((dueReview.deadline - Date.now()) / 1000));
      const timer = document.getElementById("due-review-clock");
      if (timer) timer.textContent = formatClock(remaining);
      if (remaining === 0) {
        dueReview.status = "finished";
        clearInterval(dueReviewInterval);
        dueReviewInterval = null;
        render();
        showToast(`${durationMinutes} 分钟复习结束，今天的练习已经保存。`);
      }
    }, 1000);
  }
  function leaveFocus() {
    const destination = arena ? "arena" : focusReturnPage === "study" ? "home" : focusReturnPage;
    if (dueReviewInterval) clearInterval(dueReviewInterval);
    dueReviewInterval = null;
    dueReview = null;
    if (arenaTimer) clearInterval(arenaTimer);
    arenaTimer = null;
    arena = null;
    setPage(destination);
  }
  function renderLibrary() {
    const query = new URLSearchParams(location.hash.slice(1)).get("q") || "";
    const words = allWords();
    const visible = words.filter((word) => `${word.text} ${word.pinyin} ${word.meaning}`.toLowerCase().includes(query.toLowerCase()));
    if (libraryView === "lists") {
      const header = `<div class="page-header"><div><div class="eyebrow">整理学习计划与打印练习</div><h1>我的词表</h1><p>每份词表都可以直接开始学习或打印练习纸。</p></div><button class="button" data-action="add-list">${iconSvg("plus")} 添加词表</button></div>`;
      const cards = state.lists.map((list) => {
        const listWords = getWords(list.id);
        return `<article class="word-list-card"><div class="word-list-card-top"><span class="list-glyph">${iconSvg("book")}</span><span class="pill">${listWords.length} 个词语</span></div><h3>${escapeHtml(list.name)}</h3><p>${escapeHtml(list.source || "自建词表")} · ${escapeHtml(list.createdAt || "")}</p><p class="word-preview">${listWords.slice(0, 6).map((word) => escapeHtml(word.text)).join("　")}</p><div class="card-footer"><button class="button button-quiet button-small" data-action="choose-practice-list" data-id="${escapeHtml(list.id)}">开始练习</button><button class="button button-light button-small" data-action="print-list" data-id="${escapeHtml(list.id)}">${iconSvg("print")} 打印练习纸</button></div></article>`;
      }).join("");
      return `${header}${cards ? `<div class="cards-grid library-cards">${cards}</div>` : `<section class="panel empty-state"><div class="empty-symbol">${iconSvg("list")}</div><p>词库还是空的。添加一份词表，就可以开始学习。</p><button class="button" data-action="add-list">添加词表</button></section>`}`;
    }
    const header = `<div class="page-header"><div><div class="eyebrow">搜索所有词语与学习资料</div><h1>生词库</h1><p>查看词表中的全部词语、释义和掌握情况。</p></div></div>`;
    return `${header}<div class="search-row"><input id="bank-search" class="input" type="search" placeholder="搜索汉字、拼音或释义……" value="${escapeHtml(query)}"><span class="muted small">${visible.length} 个词语</span></div>
      ${visible.length ? `<div class="word-table-wrap"><table class="word-table"><thead><tr><th>词语</th><th>拼音</th><th>释义</th><th>所属词表</th><th>掌握情况</th><th>操作</th></tr></thead><tbody>${visible.map((word) => {
        const listNames = (word.sourceListIds || []).map((id) => state.lists.find((list) => list.id === id)?.name).filter(Boolean);
        return `<tr><td class="word-cell">${escapeHtml(word.text)}</td><td>${escapeHtml(word.pinyin)}</td><td>${escapeHtml(word.meaning)}</td><td>${escapeHtml(listNames.join("、") || "导入词语")}</td><td><span class="pill ${word.status === "mastered" ? "" : word.errors ? "rose" : "gold"}">${statusName(word.status)}</span></td><td><button class="button button-quiet button-small" data-action="edit-word" data-id="${escapeHtml(word.id)}">编辑</button> <button class="button button-quiet button-small" data-action="choose-word-for-practice" data-id="${escapeHtml(word.id)}">练习</button></td></tr>`;
      }).join("")}</tbody></table></div>` : `<div class="panel empty-state"><div class="empty-symbol">${iconSvg("book")}</div><p>${words.length ? "没有找到符合条件的词语。" : "保存的词语会显示在这里。"}</p></div>`}`;
  }
  function statusName(status) { return ({ new: "新词", learning: "学习中", mastered: "已掌握", risk: "待加强" })[status] || "新词"; }
  const stages = ["看字·听音·拆解", "描写·练笔", "拼字·辨形", "听音·回想", "间隔复习"];
  function partChoices(word) {
    const distractors = ["木：木 + 同", "投：扌 + 殳", "日：日 + 月", "人：单人旁"];
    return [...word.parts, ...distractors.filter((part) => !word.parts.includes(part)).slice(0, 2)];
  }
  function togglePart(part) {
    selectedParts = selectedParts.includes(part) ? selectedParts.filter((item) => item !== part) : [...selectedParts, part];
    partFeedback = "";
    render();
  }
  function renderDueReview(word) {
    if (dueReview.status === "finished") return `<div class="study-center"><div class="eyebrow">复习完成</div><div class="study-character">${iconSvg("flower")}</div><h2>这 ${dueReview.durationMinutes} 分钟练得很好。</h2><p class="study-prompt">你的学习记录已经保存。可以休息一下，也可以继续其他练习。</p><button class="button" data-action="exit-focus">离开专注模式</button></div>`;
    const seconds = Math.max(0, Math.ceil((dueReview.deadline - Date.now()) / 1000));
    return `<div class="study-center due-review-active"><div class="due-review-timer"><span>${dueReview.durationMinutes} 分钟复习</span><strong id="due-review-clock">${formatClock(seconds)}</strong></div><div class="eyebrow">第 ${dueReview.index + 1} / ${dueReview.wordIds.length} 个词语</div><div class="study-character">${escapeHtml(word.text)}</div><div class="study-meaning">${escapeHtml(word.meaning)}</div><p class="study-prompt">想一想这个词语的意思和写法，再告诉我们你记得怎么样。</p><div class="study-controls"><button class="button button-quiet" data-action="rate-word" data-rating="hard">还需要练习</button><button class="button" data-action="rate-word" data-rating="easy">我记得了</button></div></div>`;
  }
  function renderStudy() {
    const activeListWords = getWords(activeListId);
    const words = studyWordIds.length ? studyWordIds.map((id) => state.words[id]).filter(Boolean) : activeListWords.length ? activeListWords : allWords();
    if (!words.length) return `<div class="page-header"><div><div class="eyebrow">循序渐进的五阶段练习</div><h1>学习路径</h1><p>先添加词表，再选择词语开始学习。</p></div></div><div class="panel empty-state"><button class="button" data-page="lists">创建第一份词表</button></div>`;
    if (!selectedWordId || !state.words[selectedWordId] || (studyWordIds.length && !studyWordIds.includes(selectedWordId))) selectedWordId = words[0].id;
    const word = state.words[selectedWordId];
    const characters = Array.from(word.text);
    selectedCharacterIndex = Math.min(selectedCharacterIndex, characters.length - 1);
    const currentCharacter = characters[selectedCharacterIndex] || characters[0];
    const stage = currentStage;
    const stageBody = stage === 1 ? `<div class="study-center"><div class="eyebrow">看一看 · 听一听 · 找一找</div><div class="study-character ${state.settings.toneColors ? "tone-2" : ""}">${escapeHtml(word.text)}</div><div class="study-pinyin">${escapeHtml(word.pinyin)}</div><div class="study-meaning">${escapeHtml(word.meaning)}</div><div class="study-parts">${word.parts.map((part) => `<span class="part-chip">${escapeHtml(part)}</span>`).join("")}</div><p class="study-prompt">${escapeHtml(word.mnemonic)}</p></div>` :
      stage === 2 ? `<div class="study-center"><div class="eyebrow">描一描汉字的形状</div><div class="character-tabs" role="group" aria-label="选择要描写的汉字">${characters.map((character, index) => `<button class="character-tab ${index === selectedCharacterIndex ? "active" : ""}" data-action="select-character" data-index="${index}" aria-pressed="${index === selectedCharacterIndex}">${escapeHtml(character)}</button>`).join("")}</div><div class="study-character">${escapeHtml(currentCharacter)}</div><p class="study-prompt">用手指、鼠标或触控笔描写汉字。淡色字迹只作参考，不用担心写得是否完美。</p><canvas id="writing-canvas" class="writing-canvas" data-guide="${escapeHtml(currentCharacter)}" aria-label="汉字描写练习画布"></canvas><div class="study-controls"><button class="button button-quiet button-small" data-action="clear-canvas">清除后再试</button></div></div>` :
      stage === 3 ? `<div class="study-center"><div class="eyebrow">观察字形组成</div><div class="study-character">${escapeHtml(word.text)}</div><p class="study-prompt">把组成汉字的部件拖进下方区域，也可以点选部件。完成后检查你的选择。</p><div class="part-options">${partChoices(word).map((part) => `<button class="part-option ${selectedParts.includes(part) ? "selected" : ""}" draggable="true" data-part-choice="${escapeHtml(part)}" data-action="toggle-part">${escapeHtml(part)}</button>`).join("")}</div><div class="part-dropzone" data-part-dropzone aria-label="已选择的汉字部件">${selectedParts.length ? selectedParts.map((part) => `<span class="part-chip">${escapeHtml(part)}</span>`).join("") : "把部件拖到这里，或点选部件"}</div><div class="part-feedback">${escapeHtml(partFeedback)}</div><button class="button button-quiet button-small" data-action="check-parts">检查组成</button></div>` :
      stage === 4 ? `<div class="study-center"><div class="eyebrow">听一听 · 想一想 · 写下来</div><div class="study-character">${word.text.length} <span style="font-size:18px">个字</span></div><p class="study-prompt">${escapeHtml(word.sentence.replace(word.text, "＿＿"))}</p><div class="study-controls"><button class="button button-quiet button-small" data-action="reveal-first">提示首字</button><button class="button button-quiet button-small" data-action="show-radical">提示部首</button><button class="button button-quiet button-small" data-action="toggle-handwriting">${handwritingMode ? "改用打字" : "手写作答"}</button></div>${handwritingMode ? `<canvas id="writing-canvas" class="writing-canvas" aria-label="汉字听写练习画布"></canvas><div class="study-controls"><button class="button button-quiet button-small" data-action="clear-canvas">清除字迹</button><button class="button button-quiet button-small" data-action="rate-word" data-rating="hard">我需要提示</button><button class="button button-small" data-action="rate-word" data-rating="easy">我记起来了</button></div>` : `<input id="recall-answer" class="input practice-input" autocomplete="off" placeholder="输入你听到的词语" ${voiceExamState ? "disabled" : ""}><div id="study-feedback" class="study-feedback"></div><section class="voice-exam-panel">${renderVoiceExam(word)}</section>`}</div>` :
      stage === 5 && dueReview ? renderDueReview(word) :
      `<div class="study-center"><div class="eyebrow">给记忆一点时间</div><div class="study-character">${iconSvg("flower")}</div><div class="study-meaning">${escapeHtml(word.text)} · ${escapeHtml(word.meaning)}</div><p class="study-prompt">复习间隔会逐步延长：1天、3天、7天、14天，再到30天。还不熟悉的词语会更早回来。</p><p class="muted small">下次复习：${word.dueAt ? prettyDate(new Date(word.dueAt)) : "准备好时再复习"}</p><div class="study-controls"><button class="button button-quiet" data-action="rate-word" data-rating="hard">还有些困难</button><button class="button" data-action="rate-word" data-rating="easy">我记住了</button></div></div>`;
    return `<div class="focus-header"><div><div class="eyebrow">五个循序渐进的学习阶段</div><h1>学习路径</h1></div><button class="button button-quiet" data-action="exit-focus">离开专注模式</button></div>
      <div class="study-layout"><nav class="stage-list" aria-label="学习阶段">${stages.map((name, index) => `<button class="stage-button ${stage === index + 1 ? "active" : ""}" data-action="set-stage" data-stage="${index + 1}"><span class="stage-number">${index + 1}</span><span>${name}</span></button>`).join("")}</nav>
        <section class="study-card"><div class="study-toolbar"><span class="pill">第 ${stage} / 5 阶段</span><select id="study-word" class="select study-word-select">${words.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === word.id ? "selected" : ""}>${escapeHtml(item.text)} · ${escapeHtml(item.meaning)}</option>`).join("")}</select></div><div class="stage-progress">${stages.map((_, index) => `<i class="${index < stage ? "done" : ""}"></i>`).join("")}</div>${stageBody}<div class="study-controls"><button class="button button-quiet" data-action="previous-stage" ${stage <= 1 ? "disabled" : ""}>上一步</button>${stage < 5 ? `<button class="button" data-action="next-stage">下一步</button>` : ""}${stage === 4 && !handwritingMode && !voiceExamState ? `<button class="button button-quiet" data-action="check-recall">看看是否记住</button>` : ""}</div></section></div>`;
  }
  const arenaExamples = [
    { sentence: "采用新型智能垃圾桶后，清洁工人清理垃圾桶的次数", bad: "明白", answer: "明显", distractorType: "固定搭配", explanation: "“明显减少”是自然的搭配；“明白减少”不符合语意。", clue: "两个字都以“日”为部件，留意词语搭配。" },
    { sentence: "目前，樟宜机场和植物园等地都", bad: "投置", answer: "设置", distractorType: "形近字", explanation: "“设置”表示安排或安装；“投置”不是这里合适的说法。", clue: "后一个字“置”相同，第一字要表达安排、设立。" },
    { sentence: "保护环境是每个市民都应该", bad: "承受", answer: "承担", distractorType: "近音", explanation: "“承担责任”是常见搭配；“承受责任”在这里不自然。", clue: "两词都以“承”开头，听听第二个字的声调和意思。" },
    { sentence: "搭乘地铁出行既", bad: "方正", answer: "方便", distractorType: "近音", explanation: "“方便”形容出行省时、省力；“方正”形容形状端正。", clue: "第一个字相同，想想形容出行是否省事的词。" },
    { sentence: "我们每个人都应该为保护环境尽一份", bad: "权利", answer: "责任", distractorType: "固定搭配", explanation: "“尽一份责任”表示履行应尽的义务，符合句意。", clue: "想一想每个人应该承担的义务是什么。" },
    { sentence: "周末，许多家庭到附近的", bad: "公元", answer: "公园", distractorType: "同音字", explanation: "“公园”是供公众休闲的绿地；“公元”用于纪年。", clue: "两字读音相同，留意句子说的是休闲地点。" }
  ];
  function startArena() {
    practiceListId = document.getElementById("practice-list")?.value || practiceListId;
    activeListId = practiceListId;
    const pool = getWords(practiceListId);
    if (!pool.length) { showToast("这份词表还没有词语，请先在词库添加内容。"); return; }
    const examples = arenaExamples.filter((item) => pool.some((word) => `${item.sentence}${item.answer}${item.bad}`.includes(word.text)));
    if (!examples.length) { showToast("这份词表暂时没有对应的词语替换题。请换一份词表，或先练习五阶段学习。"); return; }
    const questions = [...examples].sort(() => Math.random() - .5).slice(0, Math.min(5, examples.length));
    arena = { questions, index: 0, correct: 0, relaxed: document.getElementById("relaxed-mode")?.checked ?? true, answered: false, timer: 120, mistakes: [] };
    if (!arena.relaxed) arenaTimer = setInterval(() => {
      if (!arena || arena.answered) return;
      arena.timer -= 1;
      const timer = document.getElementById("arena-timer");
      if (timer) timer.textContent = `${Math.floor(arena.timer / 60)}:${String(arena.timer % 60).padStart(2, "0")}`;
      if (arena.timer <= 0) { clearInterval(arenaTimer); arena.answered = true; showToast("时间到了。本次练习已保存，不计分。"); render(); }
    }, 1000);
    setPage("arena");
  }
  function renderArenaSetup() {
    if (!state.lists.length) return `<div class="page-header"><div><div class="eyebrow">O-Level 词语运用练习</div><h1>词语替换</h1><p>先添加词表，再开始练习。</p></div><button class="button" data-page="lists">创建词表</button></div>`;
    if (!state.lists.some((list) => list.id === practiceListId)) practiceListId = state.lists[0].id;
    const hasWords = getWords(practiceListId).length > 0;
    return `<div class="page-header"><div><div class="eyebrow">O-Level 词语运用练习</div><h1>词语替换</h1><p>在句子中辨认语境、近音和固定搭配。</p></div></div>
      <section class="panel practice-picker"><label class="form-field" for="practice-list"><span>选择练习词表</span><select id="practice-list" class="select">${state.lists.map((list) => `<option value="${escapeHtml(list.id)}" ${list.id === practiceListId ? "selected" : ""}>${escapeHtml(list.name)} · ${getWords(list.id).length} 个词语</option>`).join("")}</select></label>
      <label class="toggle-row practice-timing"><span><strong>轻松练习，不计时</strong><small>关闭后启用两分钟倒数</small></span><input id="relaxed-mode" type="checkbox" checked></label>
      <div class="page-header-actions"><button class="button" data-action="start-arena" ${hasWords ? "" : "disabled"}>开始词语替换</button></div></section>`;
  }
  function renderArena() {
    if (!arena) return renderArenaSetup();
    if (arena.index >= arena.questions.length) { clearInterval(arenaTimer); const total = arena.questions.length; const pct = Math.round(arena.correct / total * 100); return `<div class="focus-header"><div><div class="eyebrow">练习完成</div><h1>今天练得很好。</h1></div><button class="button button-quiet" data-action="exit-focus">离开专注模式</button></div><section class="panel empty-state"><div class="empty-symbol">${iconSvg("flower")}</div><h2>${total} 题中答对 ${arena.correct} 题</h2><p>${pct >= 70 ? "做得真好！继续留意这些词语线索。" : "每道题都是一次新的学习机会。"}</p><button class="button" data-action="reset-arena">再练一次</button></section>`; }
    const question = arena.questions[arena.index];
    const options = [...new Set([question.answer, question.bad, ...arenaExamples.map((item) => item.answer).filter((option) => option !== question.answer && option !== question.bad).slice(0, 2)])].slice(0, 4);
    return `<div class="focus-header"><div><div class="eyebrow">词语替换 · 第 ${arena.index + 1} / ${arena.questions.length} 题</div><h1>哪个词语最合适？</h1></div><button class="button button-quiet" data-action="exit-focus">离开专注模式</button></div>
      <section class="panel arena-panel"><div class="arena-top"><span class="pill">混合词表练习</span><span id="arena-timer" class="muted small">${arena.relaxed ? "不限时" : `${Math.floor(arena.timer / 60)}:${String(arena.timer % 60).padStart(2, "0")}`}</span></div>
      <div class="arena-sentence">${escapeHtml(question.sentence)} <span class="arena-blank" id="arena-target">${escapeHtml(question.bad)}</span>。</div>
      <div class="arena-options">${options.map((option) => `<button class="option-button" data-action="answer-arena" data-answer="${escapeHtml(option)}" ${arena.answered ? "disabled" : ""}>${escapeHtml(option)}</button>`).join("")}</div><div id="arena-feedback" class="study-feedback" style="text-align:center">${arena.answered ? `正确答案是“${escapeHtml(question.answer)}”。${escapeHtml(question.explanation)}` : ""}</div>
      <details class="hint-drawer"><summary>${iconSvg("spark")} 四步提示</summary><div class="hint-drawer-panel"><h3>四步解题小帮手</h3><div class="hint-step"><strong>第一步 · 遮住词语</strong><p>先读句子的其他部分，想想这里缺少什么意思。</p><button class="button button-quiet button-small" data-action="cover-word">遮住词语</button></div><div class="hint-step"><strong>第二步 · 检查搭配</strong><p>${escapeHtml(question.explanation)}</p></div><div class="hint-step"><strong>第三步 · 观察字形</strong><p>${escapeHtml(question.clue)}</p></div><div class="hint-step"><strong>第四步 · 听读核对</strong><p>听听完整句子读起来是否自然。</p><button class="button button-quiet button-small" data-action="speak" data-text="${escapeHtml(question.sentence + question.answer + "。")}">${iconSvg("audio")} 听完整句子</button></div></div></details>
      ${arena.answered ? `<div style="display:flex;justify-content:center;padding-top:15px"><button class="button" data-action="next-question">继续</button></div>` : ""}</section>`;
  }
  function renderWorksheets() {
    if (!state.lists.length) return `<div class="page-header"><div><div class="eyebrow">纸笔练习</div><h1>练习纸</h1><p>请先创建词表，再制作书写练习纸。</p></div><button class="button" data-page="lists">创建词表</button></div>`;
    if (!activeListId || !state.lists.some((list) => list.id === activeListId)) activeListId = state.lists[0].id;
    const list = state.lists.find((item) => item.id === activeListId);
    const words = getWords(activeListId);
    const reps = Math.min(15, Math.max(1, Number(document.getElementById("worksheet-reps")?.value || 5)));
    const gridType = document.getElementById("worksheet-grid")?.value || "tian";
    const showPinyin = document.getElementById("worksheet-pinyin")?.checked ?? true;
    const showMeaning = document.getElementById("worksheet-meaning")?.checked ?? false;
    const trace = document.getElementById("worksheet-trace")?.checked ?? true;
    return `<div class="page-header"><div><div class="eyebrow">可打印的汉字书写练习</div><h1>制作练习纸</h1><p>宽敞的练习格、循序渐进的重复，以及你选择的提示内容。</p></div><button class="button" data-action="print">${iconSvg("print")} 打印练习纸</button></div>
      <section class="worksheet-controls no-print"><div class="form-field"><label for="worksheet-list">听写词表</label><select id="worksheet-list" class="select">${state.lists.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === activeListId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label for="worksheet-reps">每个词语练习次数</label><select id="worksheet-reps" class="select">${[5, 10, 15].map((n) => `<option value="${n}" ${n === reps ? "selected" : ""}>${n} 次</option>`).join("")}</select></div>
      <div class="form-field"><label for="worksheet-grid">练习格</label><select id="worksheet-grid" class="select"><option value="tian" ${gridType === "tian" ? "selected" : ""}>田字格</option><option value="mi" ${gridType === "mi" ? "selected" : ""}>米字格</option></select></div>
      <label class="ruler-toggle"><input id="worksheet-pinyin" type="checkbox" ${showPinyin ? "checked" : ""}> 显示拼音</label><label class="ruler-toggle"><input id="worksheet-meaning" type="checkbox" ${showMeaning ? "checked" : ""}> 显示释义</label><label class="ruler-toggle"><input id="worksheet-trace" type="checkbox" ${trace ? "checked" : ""}> 首格描红</label></section>
      <section class="worksheet-sheet"><div class="worksheet-heading"><div><div class="eyebrow">听写练习 · 书写训练</div><h3>${escapeHtml(list.name)}</h3></div><div class="muted small">姓名：__________________　日期：______________</div></div>
      ${words.map((word) => {
        const characters = Array.from(word.text);
        const practiceSets = Array.from({ length: reps }, (_, repetition) => `<div class="practice-set" aria-label="第 ${repetition + 1} 遍">${characters.map((character) => `<div class="practice-box ${gridType === "mi" ? "diagonal" : ""} ${trace && repetition === 0 ? "trace" : ""}">${trace && repetition === 0 ? escapeHtml(character) : ""}</div>`).join("")}</div>`).join("");
        return `<div class="worksheet-row"><div class="worksheet-word"><strong>${escapeHtml(word.text)}</strong>${showPinyin ? `<small>${escapeHtml(word.pinyin)}</small>` : ""}${showMeaning ? `<small>${escapeHtml(word.meaning)}</small>` : ""}</div><div class="practice-boxes">${practiceSets}</div></div>`;
      }).join("")}
      </section>`;
  }
  function getAdaptiveReviewWordIds() {
    const mistakeCounts = new Map();
    for (const mistake of state.mistakes || []) {
      if (mistake.word) mistakeCounts.set(mistake.word, (mistakeCounts.get(mistake.word) || 0) + 1);
    }
    return allWords().sort((a, b) => {
      const aDue = a.dueAt && a.dueAt <= Date.now() ? 1 : 0;
      const bDue = b.dueAt && b.dueAt <= Date.now() ? 1 : 0;
      const aPriority = (mistakeCounts.get(a.text) || 0) * 3 + (a.errors || 0) * 2 + aDue;
      const bPriority = (mistakeCounts.get(b.text) || 0) * 3 + (b.errors || 0) * 2 + bDue;
      return bPriority - aPriority || (a.dueAt || Number.MAX_SAFE_INTEGER) - (b.dueAt || Number.MAX_SAFE_INTEGER);
    }).map((word) => word.id);
  }
  function renderTeacher() {
    const words = allWords();
    const atRisk = words.filter((word) => word.errors >= 2 || (word.dueAt && word.dueAt < Date.now() - 3 * DAY));
    const effectiveStatus = (word) => word.errors >= 2 || (word.dueAt && word.dueAt < Date.now() - 3 * DAY) ? "risk" : word.status;
    const masteryClass = (word) => ({ risk: "heat-risk", mastered: "heat-mastered", learning: "heat-learning", new: "heat-new" })[effectiveStatus(word)] || "heat-new";
    const revisionCount = Math.min(10, getAdaptiveReviewWordIds().length);
    return `<div class="page-header"><div><div class="eyebrow">为家长与辅导老师提供的学习概览</div><h1>教师视图</h1><p>查看词语掌握情况，并为需要多练习的内容安排短时复习。</p></div></div>
      <div class="stats-grid teacher-stats"><article class="stat-card"><span class="stat-icon">${iconSvg("book")}</span><span class="stat-copy"><strong>${words.length}</strong><small>正在学习的词语</small></span></article><article class="stat-card"><span class="stat-icon">${iconSvg("check")}</span><span class="stat-copy"><strong>${words.filter((word) => word.status === "mastered").length}</strong><small>已经记牢</small></span></article><article class="stat-card"><span class="stat-icon">${iconSvg("clock")}</span><span class="stat-copy"><strong>${atRisk.length}</strong><small>建议再复习</small></span></article></div>
      <div class="section-heading"><div><h2>词语记忆情况</h2><p>每个方格显示完整词语和目前的学习阶段。</p></div></div><section class="panel"><div class="panel-heading"><h3>全部词语</h3><span class="small muted">新词 · 学习中 · 已掌握 · 待加强</span></div><div class="retention-grid">${words.map((word) => `<div class="heat-cell ${masteryClass(word)}" title="${escapeHtml(word.text)} · ${statusName(effectiveStatus(word))}">${escapeHtml(word.text)}<small>${statusName(effectiveStatus(word))}</small></div>`).join("")}</div><div class="heatmap-legend"><span class="pill">新词</span><span class="pill gold">学习中</span><span class="pill rose">待加强</span><span class="pill">已掌握</span></div></section>
      <section class="panel revision-generator"><div><div class="eyebrow">自适应短时复习</div><h2>生成 10 分钟复习</h2><p>优先安排错题较多、练习次数较多或已经到期的词语，共 ${revisionCount} 个。</p></div><button class="button" data-action="start-teacher-revision" ${words.length ? "" : "disabled"}>${iconSvg("clock")} 开始复习</button></section>`;
  }
  function renderMistakes() {
    const query = new URLSearchParams(location.hash.slice(1)).get("q") || "";
    const wordsByText = new Map(allWords().map((word) => [word.text, word]));
    const mistakes = [...(state.mistakes || [])].reverse().filter((item) => `${item.word || ""} ${item.question || ""} ${item.kind || ""} ${item.reason || ""}`.toLowerCase().includes(query.toLowerCase()));
    return `<div class="page-header"><div><div class="eyebrow">按练习记录回顾容易出错的内容</div><h1>错题本</h1><p>错题会自动收集在这里，可直接重新练习对应词语。</p></div><button class="button" data-action="start-teacher-revision">${iconSvg("clock")} 10 分钟复习</button></div>
      <div class="search-row"><input id="mistakes-search" class="input" type="search" placeholder="搜索错词或练习类型……" value="${escapeHtml(query)}"><span class="muted small">${mistakes.length} 条记录</span></div>
      <section class="panel mistake-list">${mistakes.length ? mistakes.map((item) => {
        const word = wordsByText.get(item.word);
        return `<div class="review-row"><div class="review-char">${iconSvg("rotate")}</div><div class="review-info"><strong>${escapeHtml(item.word || item.question || "练习提醒")}</strong><small>${escapeHtml(item.kind || "听写练习")} · ${escapeHtml(item.date || "")}</small></div><span class="pill gold">${escapeHtml(item.reason || "待复习")}</span><button class="button button-quiet button-small" data-action="review-mistake" data-id="${escapeHtml(word?.id || "")}" ${word ? "" : "disabled"}>重新练习</button></div>`;
      }).join("") : `<div class="empty-state"><p>${state.mistakes?.length ? "没有找到符合条件的错题。" : "遇到需要再练习的词语时，会自动记录在这里。"}</p></div>`}</section>`;
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) { showToast("此浏览器暂不支持语音播放。"); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((voice) => voice.lang.toLowerCase() === (state.settings.locale || "zh-SG").toLowerCase());
    const fallback = voices.find((voice) => voice.lang.toLowerCase().startsWith("zh-cn")) || voices.find((voice) => voice.lang.toLowerCase().startsWith("zh"));
    if (preferred || fallback) {
      utterance.voice = preferred || fallback;
      utterance.lang = utterance.voice.lang;
    } else {
      utterance.lang = state.settings.locale || "zh-SG";
    }
    utterance.rate = Number(state.settings.speechRate || .85);
    window.speechSynthesis.speak(utterance);
  }
  function voiceExamSupported() {
    return Boolean((window.SpeechRecognition || window.webkitSpeechRecognition) && window.speechSynthesis && typeof SpeechSynthesisUtterance === "function");
  }
  function renderVoiceExam(word) {
    const exam = voiceExamState?.queueIds[voiceExamState.index] === word.id ? voiceExamState : null;
    if (!voiceExamSupported()) {
      return `<p class="voice-exam-note">此浏览器未提供中文语音识别或朗读功能。声调评分需要专门的语音模型，目前尚未接入。</p><button class="button" disabled>语音听写暂不可用</button>`;
    }
    if (!exam) {
      return `<p class="voice-exam-note">语音考官会朗读例句，听取你的口头答案。你可以说“请再念一遍”或“给我一个提示”。目前只核对识别出的词语，不评判声调。浏览器语音服务可能会处理音频；本应用不会保存录音。</p><button class="button" data-action="voice-exam-start">${iconSvg("audio")} 开始语音听写</button>`;
    }
    const active = ["speaking", "listening"].includes(exam.status);
    const result = ["correct", "incorrect"].includes(exam.status);
    const lastQuestion = exam.index >= exam.queueIds.length - 1;
    const status = exam.status === "speaking" ? "正在朗读题目" :
      exam.status === "listening" ? "正在聆听，请说出答案或口令" :
      exam.status === "correct" ? "回答正确" :
      exam.status === "incorrect" ? "本题已记录，可继续下一题" :
      exam.status === "finished" ? "本轮听写已完成" : "语音练习暂停";
    return `<div class="voice-exam-status" id="voice-exam-status" aria-live="polite"><strong>${status}</strong><span>${escapeHtml(exam.message || "")}</span></div>
      ${exam.transcript ? `<p class="voice-exam-transcript" id="voice-exam-transcript">识别内容：${escapeHtml(exam.transcript)}</p>` : `<p class="voice-exam-transcript" id="voice-exam-transcript"></p>`}
      <div class="study-controls">${!active && !result && exam.status !== "finished" ? `<button class="button" data-action="voice-exam-start">重新开始</button>` : ""}
        ${active ? `<button class="button button-quiet button-small" data-action="voice-exam-repeat">请再念一遍</button><button class="button button-quiet button-small" data-action="voice-exam-hint">给我一个提示</button><button class="button button-quiet button-small" data-action="voice-exam-stop">结束本轮</button>` : ""}
        ${result ? `<button class="button" data-action="voice-exam-next">${lastQuestion ? "完成本轮" : "下一题"}</button>` : ""}
        ${exam.status === "finished" ? `<button class="button" data-action="voice-exam-start">再练一轮</button>` : ""}
        ${!active && !result ? `<button class="button button-quiet button-small" data-action="voice-exam-stop">关闭语音考官</button>` : ""}
      </div>
      <p class="voice-exam-note">第 ${Math.min(exam.index + 1, exam.queueIds.length)} / ${exam.queueIds.length} 题 · 请在安静环境中使用，并允许浏览器访问麦克风。</p>`;
  }
  function stopVoiceExam(renderAfter = false) {
    voiceSpeechToken += 1;
    if (voiceRecognition) {
      const currentRecognition = voiceRecognition;
      voiceRecognition = null;
      currentRecognition.abort();
    }
    window.speechSynthesis?.cancel();
    voiceExamState = null;
    if (renderAfter && currentPage === "study") render();
  }
  function speakVoiceExam(text, afterSpeaking) {
    const token = ++voiceSpeechToken;
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const locale = (state.settings.locale || "zh-SG").toLowerCase();
    const voice = voices.find((item) => item.lang.toLowerCase() === locale) ||
      voices.find((item) => item.lang.toLowerCase().startsWith("zh-sg")) ||
      voices.find((item) => item.lang.toLowerCase().startsWith("zh-cn")) ||
      voices.find((item) => item.lang.toLowerCase().startsWith("zh"));
    utterance.lang = voice?.lang || state.settings.locale || "zh-SG";
    if (voice) utterance.voice = voice;
    utterance.rate = Number(state.settings.speechRate || .85);
    utterance.onend = () => {
      if (token === voiceSpeechToken && voiceExamState) afterSpeaking?.();
    };
    utterance.onerror = () => {
      if (token !== voiceSpeechToken || !voiceExamState) return;
      voiceExamState.status = "error";
      voiceExamState.message = "语音朗读未能开始，请检查浏览器的朗读设置后重试。";
      render();
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
  function announceVoiceQuestion() {
    if (!voiceExamState) return;
    const word = state.words[voiceExamState.queueIds[voiceExamState.index]];
    const sentence = word.sentence.includes(word.text) ? word.sentence.split(word.text).join("空格") : `请说出这个 ${word.text.length} 个字的词语`;
    voiceExamState.status = "speaking";
    voiceExamState.message = "请仔细听题。";
    render();
    speakVoiceExam(`听写练习。${sentence}。请说出空格中合适的词语。需要重听请说“请再念一遍”，需要帮助请说“给我一个提示”。`, beginVoiceListening);
  }
  function beginVoiceListening() {
    if (!voiceExamState) return;
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      voiceExamState.status = "error";
      voiceExamState.message = "此浏览器不支持语音识别。";
      render();
      return;
    }
    const recognition = new Recognition();
    voiceRecognition = recognition;
    recognition.lang = state.settings.locale || "zh-SG";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    voiceExamState.status = "listening";
    voiceExamState.message = "正在聆听，请说出答案或口令。";
    render();
    recognition.onresult = (event) => {
      if (voiceRecognition !== recognition) return;
      const result = event.results[event.resultIndex];
      if (!result?.[0]) return;
      const transcript = result[0].transcript.trim();
      if (!result.isFinal) {
        const transcriptNode = document.getElementById("voice-exam-transcript");
        if (transcriptNode) transcriptNode.textContent = transcript ? `正在识别：${transcript}` : "";
        return;
      }
      voiceRecognition = null;
      handleVoiceExamAnswer(transcript);
    };
    recognition.onerror = (event) => {
      if (voiceRecognition !== recognition) return;
      voiceRecognition = null;
      const messages = {
        "not-allowed": "麦克风权限被拒绝，请在浏览器设置中允许使用麦克风。",
        "service-not-allowed": "浏览器语音识别服务不可用。",
        "audio-capture": "没有找到可用的麦克风。",
        "no-speech": "没有听到语音，请重新开始后再试。"
      };
      voiceExamState.status = "error";
      voiceExamState.message = messages[event.error] || `语音识别遇到问题：${event.error}。请重试。`;
      render();
    };
    recognition.onend = () => {
      if (voiceRecognition !== recognition) return;
      voiceRecognition = null;
      if (voiceExamState?.status === "listening") {
        voiceExamState.status = "error";
        voiceExamState.message = "没有收到完整答案，请重新开始后再试。";
        render();
      }
    };
    try {
      recognition.start();
    } catch (error) {
      if (voiceRecognition === recognition) voiceRecognition = null;
      voiceExamState.status = "error";
      voiceExamState.message = `无法启动语音识别：${error.message}`;
      render();
    }
  }
  function normalizeVoiceAnswer(value) {
    return String(value).toLowerCase().replace(/[\s，。！？、,.!?；;：:"'“”‘’]/g, "").replace(/^(答案是|我觉得是|我认为是|我听到的是)/, "");
  }
  function handleVoiceExamAnswer(transcript) {
    if (!voiceExamState) return;
    const normalized = normalizeVoiceAnswer(transcript);
    if (/^(请)?再(念|读|说)(一遍|一次)?$/.test(normalized)) {
      announceVoiceQuestion();
      return;
    }
    if (/提示|hint/.test(normalized)) {
      const word = state.words[voiceExamState.queueIds[voiceExamState.index]];
      voiceExamState.status = "speaking";
      voiceExamState.message = "正在朗读提示。";
      render();
      speakVoiceExam(`提示：这个词语有 ${word.text.length} 个字，首字是${word.text.slice(0, 1)}，部首是${word.radical}。`, beginVoiceListening);
      return;
    }
    if (/停止|结束/.test(normalized)) {
      stopVoiceExam(true);
      showToast("语音听写已结束。");
      return;
    }
    const word = state.words[voiceExamState.queueIds[voiceExamState.index]];
    voiceExamState.transcript = transcript;
    const correct = normalized === normalizeVoiceAnswer(word.text);
    voiceExamState.status = correct ? "correct" : "incorrect";
    voiceExamState.message = correct ? "答案正确，学习进度已记录。" : `识别到“${transcript || "未听清"}”。正确词语是“${word.text}”。`;
    if (correct) {
      voiceExamState.correctCount += 1;
      gradeWord(word, "easy");
    } else {
      voiceExamState.mistakeCount += 1;
      gradeWord(word, "hard");
      const mistake = state.mistakes[state.mistakes.length - 1];
      if (mistake) {
        mistake.kind = "语音听写";
        mistake.reason = `识别结果：${transcript || "未听清"}`;
        mistake.question = word.sentence;
        save();
      }
    }
    render();
    speakVoiceExam(correct ? `答对了，${word.text}。继续下一题。` : `再听一听：正确词语是${word.text}。可以继续下一题。`);
  }
  function startVoiceExam() {
    if (!voiceExamSupported()) { showToast("当前浏览器不支持语音听写，请尝试最新版 Chrome 或 Edge，并启用麦克风。"); return; }
    const word = state.words[selectedWordId];
    if (!word) { showToast("请先选择一个练习词语。"); return; }
    stopVoiceExam();
    const listIds = getWords(activeListId).map((item) => item.id);
    const queueIds = [word.id, ...listIds.filter((id) => id !== word.id)];
    voiceExamState = { queueIds, index: 0, correctCount: 0, mistakeCount: 0, status: "speaking", transcript: "", message: "" };
    announceVoiceQuestion();
  }
  function nextVoiceExamQuestion() {
    if (!voiceExamState || !["correct", "incorrect"].includes(voiceExamState.status)) return;
    if (voiceExamState.index + 1 >= voiceExamState.queueIds.length) {
      const { correctCount, mistakeCount } = voiceExamState;
      voiceExamState.status = "finished";
      voiceExamState.message = `本轮完成：${correctCount} 题答对，${mistakeCount} 题加入错题复习。`;
      render();
      speakVoiceExam(`本轮听写完成。答对 ${correctCount} 题，有 ${mistakeCount} 题之后可以再练习。`);
      return;
    }
    voiceExamState.index += 1;
    voiceExamState.transcript = "";
    selectedWordId = voiceExamState.queueIds[voiceExamState.index];
    selectedCharacterIndex = 0;
    announceVoiceQuestion();
  }
  function setupWritingCanvas() {
    const canvas = document.getElementById("writing-canvas");
    if (!canvas) return;
    const size = Math.min(280, canvas.parentElement.clientWidth - 24);
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    canvas.style.width = `${size}px`;
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    context.strokeStyle = "#809384";
    context.lineWidth = 2.5;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.setLineDash([5, 5]);
    context.strokeRect(1, 1, size - 2, size - 2);
    context.beginPath();
    context.moveTo(size / 2, 0); context.lineTo(size / 2, size);
    context.moveTo(0, size / 2); context.lineTo(size, size / 2);
    context.moveTo(0, 0); context.lineTo(size, size);
    context.moveTo(size, 0); context.lineTo(0, size);
    context.stroke();
    context.setLineDash([]);
    if (canvas.dataset.guide) {
      context.globalAlpha = .22;
      context.fillStyle = "#63786b";
      context.font = `${size * .6}px "Noto Sans SC", sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(canvas.dataset.guide, size / 2, size / 2);
      context.globalAlpha = 1;
    }
    let drawing = false;
    const point = (event) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    canvas.addEventListener("pointerdown", (event) => {
      drawing = true;
      canvas.setPointerCapture(event.pointerId);
      const { x, y } = point(event);
      context.beginPath(); context.moveTo(x, y);
      event.preventDefault();
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!drawing) return;
      const { x, y } = point(event);
      context.lineTo(x, y); context.stroke();
      event.preventDefault();
    });
    canvas.addEventListener("pointerup", () => { drawing = false; });
    canvas.addEventListener("pointercancel", () => { drawing = false; });
  }
  function createWord(text, listId) {
    const known = Object.values(state.words).find((word) => word.text === text);
    if (known) {
      known.sourceListIds ||= [];
      if (!known.sourceListIds.includes(listId)) known.sourceListIds.push(listId);
      return known;
    }
    const word = { id: uid(), text, pinyin: "请补充拼音", meaning: "请补充词语释义", radical: "请补充部首信息", parts: [text], mnemonic: "仔细观察每个汉字的结构，想一个容易记住的小故事。", sentence: `请用“${text}”造一个句子。`, status: "new", ease: 2.5, interval: 0, dueAt: 0, sourceListIds: [listId], errors: 0 };
    state.words[word.id] = word;
    return word;
  }
  function showListModal() {
    document.getElementById("modal-root").innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal list-modal" role="dialog" aria-modal="true" aria-labelledby="create-list-title"><div class="modal-header"><div><div class="eyebrow">输入词语，或先选一张照片</div><h2 id="create-list-title">添加词表</h2></div><button class="icon-button" data-action="close-modal" aria-label="关闭">${iconSvg("close")}</button></div>
      <div class="form-field"><label for="list-name">词表名称</label><input id="list-name" class="input" placeholder="例如：第5周 · 我们的社区"></div>
      <div class="form-field"><label for="word-input">输入词语</label><textarea id="word-input" class="textarea" placeholder="用逗号或换行分隔&#10;智能垃圾桶，明显，设置"></textarea><p class="help-text">新词会加入词库，稍后可补充拼音、释义和结构说明。</p></div>
      <details class="scan-disclosure"><summary>从照片添加</summary><div class="upload-box"><span class="upload-symbol">${iconSvg("upload")}</span><strong>选择或拍摄词语照片</strong><small class="muted">照片只在本次浏览期间预览，不会上传。</small><input type="file" id="photo-input" accept="image/*" capture="environment"><img id="image-preview" class="image-preview" alt="词语照片预览" hidden></div><p class="help-text">照片文字识别尚未接入；请将识别出的词语输入上方文本框。</p></details>
      <div class="modal-actions"><button class="button button-quiet" data-action="close-modal">取消</button><button class="button" data-action="create-list">${iconSvg("plus")} 保存词表</button></div></section></div>`;
  }
  function createList() {
    const name = document.getElementById("list-name").value.trim();
    const raw = document.getElementById("word-input").value;
    const terms = [...new Set(raw.split(/[\n,，、;；\t]+/).map((term) => term.trim()).filter(Boolean))];
    if (!name) { showToast("请先填写词表名称。"); document.getElementById("list-name").focus(); return; }
    if (!terms.length) { showToast("请至少添加一个词语。"); document.getElementById("word-input").focus(); return; }
    const list = { id: `list-${Date.now().toString(36)}`, name, source: "自建听写词表", createdAt: prettyDate(new Date()), wordIds: [] };
    terms.forEach((term) => { const word = createWord(term, list.id); list.wordIds.push(word.id); });
    state.lists.unshift(list);
    save();
    activeListId = list.id;
    practiceListId = list.id;
    libraryView = "lists";
    document.getElementById("modal-root").innerHTML = "";
    showToast(`已将 ${terms.length} 个词语保存到“${name}”。`);
    if (currentPage !== "lists") setPage("lists");
    else render();
  }
  function gradeWord(word, rating) {
    const intervals = [1, 3, 7, 14, 30];
    if (rating === "hard") {
      word.interval = 1;
      word.ease = Math.max(1.3, Number(word.ease || 2.5) - .2);
      word.errors = (word.errors || 0) + 1;
      word.status = "risk";
      state.mistakes.push({ word: word.text, kind: "听写", reason: "需要再练习一次", date: prettyDate(new Date()) });
    } else {
      const previous = Math.max(0, Number(word.interval) || 0);
      const idx = intervals.findIndex((value) => value > previous);
      word.interval = idx < 0 ? 30 : intervals[idx];
      word.ease = Math.min(3, Number(word.ease || 2.5) + .1);
      word.status = word.interval >= 14 ? "mastered" : "learning";
    }
    word.dueAt = Date.now() + word.interval * DAY;
    state.practicedDays = [...new Set([...(state.practicedDays || []), new Date().toISOString().slice(0, 10)])];
    state.reviewLog.push({ wordId: word.id, rating, at: Date.now() });
    save();
  }
  function showQuickAccess() {
    const root = document.getElementById("quick-access-root");
    if (root.innerHTML) { root.innerHTML = ""; return; }
    root.innerHTML = quickAccessMarkup();
  }
  function quickAccessMarkup() {
    return `<section class="quick-access-popover" role="dialog" aria-label="快速无障碍设置">
      <div class="quick-access-heading"><strong>快速无障碍设置</strong><button class="icon-button" data-action="close-quick-access" aria-label="关闭">${iconSvg("close")}</button></div>
      <label class="toggle-row"><span><strong>阅读友善模式</strong><small>暖色背景与宽松字距</small></span><input type="checkbox" data-setting="dyslexia" ${state.settings.dyslexia ? "checked" : ""}></label>
      <label class="toggle-row"><span><strong>普通话声调配色</strong><small>用颜色辅助辨认声调</small></span><input type="checkbox" data-setting="toneColors" ${state.settings.toneColors ? "checked" : ""}></label>
      <label class="toggle-row"><span><strong>阅读辅助尺</strong><small>帮助视线跟随当前行</small></span><input type="checkbox" data-setting="ruler" ${state.settings.ruler ? "checked" : ""}></label>
      <label class="toggle-row"><span><strong>语音播放速度</strong><small>调整听写朗读语速</small></span><select class="select" data-setting="speechRate"><option value="0.7" ${state.settings.speechRate == .7 ? "selected" : ""}>0.7 倍 · 慢速</option><option value="0.85" ${state.settings.speechRate == .85 ? "selected" : ""}>0.85 倍 · 轻柔</option><option value="1" ${state.settings.speechRate == 1 ? "selected" : ""}>1.0 倍 · 正常</option></select></label>
      <button class="button button-quiet button-small" data-page="settings">更多设置与数据备份</button>
    </section>`;
  }
  function renderSettings() {
    const serviceWorkerReady = Boolean(navigator.serviceWorker?.controller);
    return `<div class="page-header"><div><div class="eyebrow">应用连接、安装与资料管理</div><h1>设置</h1><p>管理服务连接和学习资料。词表目前保存在此设备，不会自动上传。</p></div></div>
      <div class="two-column">
        <section class="panel"><div class="panel-heading"><h3>${iconSvg("cloud")} AI 与照片识字</h3><span class="pill gold">尚未接入</span></div><p class="muted small">照片识字与 AI 词语扩展需要安全的服务器接口。此离线版本不会收集或保存在浏览器中输入的 API 密钥。</p><div class="form-field"><label for="ai-provider">AI 服务提供方</label><select id="ai-provider" class="select" disabled><option>Gemini 或 OpenAI（后端接入后启用）</option></select></div><div class="form-field"><label for="ai-key">API 密钥</label><input id="ai-key" class="input" type="password" placeholder="后端服务尚未接入" disabled></div><p class="help-text">请勿在未配置安全后端时输入或保存密钥。</p></section>
        <section class="panel"><div class="panel-heading"><h3>${iconSvg("cloud")} 云端同步</h3><span class="pill gold">尚未配置</span></div><p class="muted small">Firebase／Supabase 同步尚未接入。当前学习资料仅保存在本机浏览器，可用下方备份功能手动转移。</p><label class="toggle-row"><span><strong>跨设备同步</strong><small>等待配置安全的云端数据库</small></span><input type="checkbox" disabled></label></section>
        <section class="panel"><div class="panel-heading"><h3>${iconSvg("download")} 学习资料备份</h3><span class="pill">保存在本机</span></div><p class="muted small">将词表、词语和学习进度保存为 JSON 文件，也可从备份文件恢复。</p><div class="page-header-actions"><button class="button button-quiet" data-action="export">${iconSvg("download")} 导出学习备份</button><button class="button" data-action="import-json">${iconSvg("upload")} 导入备份</button><button class="button button-quiet" data-action="export-report">${iconSvg("download")} 导出 CSV 学习报告</button><input id="import-file" type="file" accept=".json,application/json" hidden></div></section>
        <section class="panel"><div class="panel-heading"><h3>${iconSvg("book")} 安装与离线使用</h3><span class="pill">${serviceWorkerReady ? "离线缓存已启用" : "离线缓存准备中"}</span></div><p class="muted small">可将听写 Master 安装到电脑或平板。安装后，已缓存的词表和页面可在离线时使用。</p><button class="button" data-action="install-app">${installPromptEvent ? "安装听写 Master" : "查看安装方式"}</button><p class="help-text" style="margin-top:10px">若没有出现安装提示，请打开浏览器菜单，选择“安装应用”或“添加到主屏幕”。</p></section>
      </div>`;
  }
  function showWordEditor(wordId) {
    const word = state.words[wordId];
    if (!word) return;
    document.getElementById("modal-root").innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="edit-word-title"><div class="modal-header"><div><div class="eyebrow">补充词语学习资料</div><h2 id="edit-word-title">编辑 ${escapeHtml(word.text)}</h2></div><button class="icon-button" data-action="close-modal" aria-label="关闭编辑窗口">${iconSvg("close")}</button></div>
      <input id="edit-word-id" type="hidden" value="${escapeHtml(word.id)}">
      <div class="form-field"><label for="edit-pinyin">拼音</label><input id="edit-pinyin" class="input" value="${escapeHtml(word.pinyin)}"></div>
      <div class="form-field"><label for="edit-meaning">词语释义</label><input id="edit-meaning" class="input" value="${escapeHtml(word.meaning)}"></div>
      <div class="form-field"><label for="edit-radical">部首</label><input id="edit-radical" class="input" value="${escapeHtml(word.radical)}"></div>
      <div class="form-field"><label for="edit-parts">汉字组成部分（用逗号分隔）</label><input id="edit-parts" class="input" value="${escapeHtml((word.parts || []).join("，"))}"></div>
      <div class="form-field"><label for="edit-mnemonic">记忆小故事</label><textarea id="edit-mnemonic" class="textarea">${escapeHtml(word.mnemonic)}</textarea></div>
      <div class="form-field"><label for="edit-sentence">例句</label><textarea id="edit-sentence" class="textarea">${escapeHtml(word.sentence)}</textarea></div>
      <div class="modal-actions"><button class="button button-quiet" data-action="close-modal">取消</button><button class="button" data-action="save-word">保存词语资料</button></div></section></div>`;
  }
  function showRuler() {
    if (!rulerElement) { rulerElement = document.createElement("div"); rulerElement.className = "ruler"; rulerElement.setAttribute("aria-hidden", "true"); document.body.appendChild(rulerElement); }
    const top = window.innerHeight * .42;
    rulerElement.style.top = `${top}px`;
  }
  function hideRuler() { rulerElement?.remove(); rulerElement = null; }
  function exportData() {
    const blob = new Blob([JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `听写学习记录-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("学习记录已导出。");
  }
  function exportReport() {
    const quote = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const rows = [
      ["词语", "拼音", "释义", "所属词表", "掌握情况", "练习错误次数"],
      ...allWords().map((word) => [
        word.text,
        word.pinyin,
        word.meaning,
        (word.sourceListIds || []).map((id) => state.lists.find((list) => list.id === id)?.name).filter(Boolean).join("、"),
        statusName(word.status),
        word.errors || 0
      ])
    ];
    const blob = new Blob([`\uFEFF${rows.map((row) => row.map(quote).join(",")).join("\r\n")}`], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `听写学生进度报告-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("学生进度报告已导出为 CSV 文件。");
  }
  async function installApp() {
    if (!installPromptEvent) {
      showToast("请打开浏览器菜单，选择“安装应用”或“添加到主屏幕”。");
      return;
    }
    await installPromptEvent.prompt();
    const result = await installPromptEvent.userChoice;
    installPromptEvent = null;
    showToast(result.outcome === "accepted" ? "听写 Master 已开始安装。" : "已取消安装。");
    if (currentPage === "settings") render();
  }
  async function importData(file) {
    try {
      const imported = JSON.parse(await file.text());
      if (!imported || !imported.words || !Array.isArray(imported.lists)) throw new Error("这不是有效的听写 Master 学习记录文件。");
      const mergedWords = { ...state.words, ...imported.words };
      const listIds = new Set(state.lists.map((list) => list.id));
      const mergedLists = [...state.lists, ...imported.lists.filter((list) => !listIds.has(list.id))];
      state = { ...state, ...imported, words: mergedWords, lists: mergedLists, settings: { ...state.settings, ...(imported.settings || {}) } };
      save(); render(); showToast("学习记录已导入，并与此设备上的资料合并。");
    } catch (error) {
      console.error("导入学习记录失败。", error);
      showToast(error.message || "无法导入文件，请确认文件格式正确。");
    }
  }

  document.addEventListener("click", (event) => {
    const quickRoot = document.getElementById("quick-access-root");
    if (quickRoot.innerHTML && !event.target.closest(".quick-access-popover") && !event.target.closest('[data-action="quick-access"]')) quickRoot.innerHTML = "";
    const pageTarget = event.target.closest("[data-page]");
    if (pageTarget) { event.preventDefault(); setPage(pageTarget.dataset.page); return; }
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "toggle-nav-branch") toggleNavBranch(button.dataset.branch);
    if (action === "menu") document.getElementById("sidebar").classList.toggle("open");
    if (action === "quick-access") showQuickAccess();
    if (action === "close-quick-access") document.getElementById("quick-access-root").innerHTML = "";
    if (action === "close-modal") {
      if (event.target.closest(".modal") && !button.matches(".icon-button, [data-action='close-modal'].button")) return;
      document.getElementById("modal-root").innerHTML = "";
      render();
    }
    if (action === "add-list") showListModal();
    if (action === "create-list") createList();
    if (action === "choose-practice-list") {
      practiceListId = button.dataset.id;
      activeListId = practiceListId;
      studyWordIds = getWords(practiceListId).map((word) => word.id);
      selectedWordId = studyWordIds[0] || "";
      currentStage = 1;
      setPage("study");
    }
    if (action === "choose-word-for-practice") {
      const word = state.words[button.dataset.id];
      if (word) {
        selectedWordId = word.id;
        studyWordIds = [word.id];
        practiceListId = word.sourceListIds?.[0] || practiceListId;
        activeListId = practiceListId;
        currentStage = 1;
        setPage("study");
      }
    }
    if (action === "print-list") {
      activeListId = button.dataset.id;
      setPage("worksheets");
    }
    if (action === "continue-learning") {
      if (!studyWordIds.length && activeListId) studyWordIds = getWords(activeListId).map((word) => word.id);
      if (!studyWordIds.length) studyWordIds = allWords().map((word) => word.id);
      if (!studyWordIds.includes(selectedWordId)) selectedWordId = studyWordIds[0] || "";
      setPage("study");
    }
    if (action === "start-due-review") startDueReview();
    if (action === "exit-focus") leaveFocus();
    if (action === "study-list") {
      activeListId = button.dataset.id;
      practiceListId = activeListId;
      studyWordIds = getWords(activeListId).map((word) => word.id);
      selectedWordId = studyWordIds[0] || "";
      selectedCharacterIndex = 0; selectedParts = []; partFeedback = "";
      currentStage = 1; setPage("study");
    }
    if (action === "select-word") { stopVoiceExam(); selectedWordId = button.dataset.id; studyWordIds = [selectedWordId]; selectedCharacterIndex = 0; selectedParts = []; partFeedback = ""; currentStage = 1; setPage("study"); }
    if (action === "review-mistake") {
      const word = state.words[button.dataset.id];
      if (word) {
        stopVoiceExam();
        selectedWordId = word.id;
        studyWordIds = [word.id];
        selectedCharacterIndex = 0;
        selectedParts = [];
        partFeedback = "";
        currentStage = 1;
        setPage("study");
      }
    }
    if (action === "edit-word") showWordEditor(button.dataset.id);
    if (action === "save-word") {
      const word = state.words[document.getElementById("edit-word-id").value];
      if (word) {
        word.pinyin = document.getElementById("edit-pinyin").value.trim();
        word.meaning = document.getElementById("edit-meaning").value.trim();
        word.radical = document.getElementById("edit-radical").value.trim();
        word.parts = document.getElementById("edit-parts").value.split(/[,，、]+/).map((part) => part.trim()).filter(Boolean);
        word.mnemonic = document.getElementById("edit-mnemonic").value.trim();
        word.sentence = document.getElementById("edit-sentence").value.trim();
        save(); document.getElementById("modal-root").innerHTML = ""; render(); showToast("词语资料已保存。");
      }
    }
    if (action === "set-stage") { stopVoiceExam(); currentStage = Number(button.dataset.stage); selectedParts = []; partFeedback = ""; render(); }
    if (action === "select-character") { selectedCharacterIndex = Number(button.dataset.index); render(); }
    if (action === "next-stage") { stopVoiceExam(); currentStage = Math.min(5, currentStage + 1); render(); }
    if (action === "previous-stage") { stopVoiceExam(); currentStage = Math.max(1, currentStage - 1); render(); }
    if (action === "speak") speak(button.dataset.text || "");
    if (action === "rate-word") {
      const word = state.words[selectedWordId];
      if (word && dueReview && currentPage === "study" && currentStage === 5 && dueReview.status === "active") {
        if (Date.now() >= dueReview.deadline) {
          dueReview.status = "finished";
          if (dueReviewInterval) clearInterval(dueReviewInterval);
          dueReviewInterval = null;
        } else {
          gradeWord(word, button.dataset.rating);
          dueReview.index += 1;
          if (dueReview.index >= dueReview.wordIds.length) {
            dueReview.status = "finished";
            if (dueReviewInterval) clearInterval(dueReviewInterval);
            dueReviewInterval = null;
          } else {
            selectedWordId = dueReview.wordIds[dueReview.index];
          }
        }
        render();
      } else if (word) { gradeWord(word, button.dataset.rating); showToast(button.dataset.rating === "easy" ? "记得很好，已安排下一次复习。" : "已安排较早复习这个词语。"); render(); }
    }
    if (action === "check-recall") {
      const word = state.words[selectedWordId];
      const answer = document.getElementById("recall-answer")?.value.trim();
      const feedback = document.getElementById("study-feedback");
      if (answer === word.text) { feedback.textContent = "答对了，记得真好！"; gradeWord(word, "easy"); }
      else { feedback.textContent = `正确答案是“${word.text}”。下次复习时再试试看。`; gradeWord(word, "hard"); }
    }
    if (action === "reveal-first") showToast(`首字提示：“${state.words[selectedWordId]?.text.slice(0, 1)}”。`);
    if (action === "show-radical") showToast(`部首提示：${state.words[selectedWordId]?.radical}。`);
    if (action === "toggle-handwriting") { stopVoiceExam(); handwritingMode = !handwritingMode; render(); }
    if (action === "voice-exam-start") startVoiceExam();
    if (action === "voice-exam-repeat") announceVoiceQuestion();
    if (action === "voice-exam-hint") {
      if (voiceExamState) {
        const word = state.words[voiceExamState.queueIds[voiceExamState.index]];
        voiceExamState.status = "speaking";
        voiceExamState.message = "正在朗读提示。";
        render();
        speakVoiceExam(`提示：这个词语有 ${word.text.length} 个字，首字是${word.text.slice(0, 1)}，部首是${word.radical}。`, beginVoiceListening);
      }
    }
    if (action === "voice-exam-stop") { stopVoiceExam(true); showToast("语音听写已结束。"); }
    if (action === "voice-exam-next") nextVoiceExamQuestion();
    if (action === "clear-canvas") { render(); }
    if (action === "toggle-part") togglePart(button.dataset.partChoice);
    if (action === "check-parts") {
      const word = state.words[selectedWordId];
      const correct = selectedParts.length === word.parts.length && word.parts.every((part) => selectedParts.includes(part));
      partFeedback = correct ? "选对了！这些部件组成了目标汉字。" : "再检查一下所选部件，看看是否有遗漏或多选。";
      render();
    }
    if (action === "start-arena") startArena();
    if (action === "reset-arena") { arena = null; if (arenaTimer) clearInterval(arenaTimer); arenaTimer = null; setPage("arena"); }
    if (action === "start-teacher-revision") startDueReview(10, getAdaptiveReviewWordIds().slice(0, 10));
    if (action === "answer-arena" && arena && !arena.answered) {
      const question = arena.questions[arena.index];
      arena.answered = true;
      const correct = button.dataset.answer === question.answer;
      if (correct) arena.correct += 1;
      else {
        const type = question.distractorType === "近音" ? "同音／近音" : question.distractorType;
        arena.mistakes.push(question);
        state.mistakes.push({ question: question.sentence + question.bad, word: question.answer, kind: "词语替换", reason: type, date: prettyDate(new Date()) });
        const associated = allWords().find((word) => word.text === question.answer);
        if (associated) { associated.errors = (associated.errors || 0) + 1; associated.status = "risk"; }
        save();
      }
      render();
      const feedback = document.getElementById("arena-feedback");
      if (feedback && correct) feedback.textContent = `答对了。${question.explanation}`;
      const selected = [...document.querySelectorAll(".option-button")].find((item) => item.dataset.answer === button.dataset.answer);
      selected?.classList.add(correct ? "correct" : "incorrect");
      [...document.querySelectorAll(".option-button")].find((item) => item.dataset.answer === question.answer)?.classList.add("correct");
      if (correct) feedback.textContent = `答对了。${question.explanation}`;
    }
    if (action === "next-question" && arena) { arena.index += 1; arena.answered = false; render(); }
    if (action === "cover-word") {
      const target = document.getElementById("arena-target");
      if (target) { target.classList.toggle("covered"); target.style.filter = target.classList.contains("covered") ? "blur(7px)" : ""; }
      button.textContent = button.textContent.includes("显示") ? "遮住词语" : "显示词语";
    }
    if (action === "print") window.print();
    if (action === "export") exportData();
    if (action === "export-report") exportReport();
    if (action === "import-json") document.getElementById("import-file")?.click();
    if (action === "install-app") installApp();
  });
  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.id === "practice-list") { practiceListId = target.value; activeListId = target.value; render(); }
    if (target.id === "study-word") { stopVoiceExam(); selectedWordId = target.value; selectedCharacterIndex = 0; selectedParts = []; partFeedback = ""; render(); }
    if (target.id === "worksheet-list") { activeListId = target.value; render(); }
    if (target.id?.startsWith("worksheet-")) render();
    if (target.dataset.setting) {
      const key = target.dataset.setting;
      state.settings[key] = target.type === "checkbox" ? target.checked : key === "speechRate" ? Number(target.value) : target.value;
      save(); render();
      if (document.getElementById("quick-access-root").innerHTML) document.getElementById("quick-access-root").innerHTML = quickAccessMarkup();
    }
    if (target.dataset.action === "toggle-ruler") {
      state.settings.ruler = target.checked; save();
      if (target.checked) showRuler(); else hideRuler();
    }
    if (target.id === "import-file" && target.files[0]) importData(target.files[0]);
    if (target.id === "photo-input" && target.files[0]) {
      const file = target.files[0];
      if (!file.type.startsWith("image/")) { showToast("请选择图片文件。"); return; }
      const reader = new FileReader();
      reader.onload = () => {
        imageData = String(reader.result);
        const preview = document.getElementById("image-preview");
        preview.src = imageData; preview.hidden = false;
        showToast("照片已载入本次浏览。请将识别出的词语输入词表，以便离线保存。");
      };
      reader.readAsDataURL(file);
    }
  });
  document.addEventListener("dragstart", (event) => {
    const choice = event.target.closest("[data-part-choice]");
    if (choice) event.dataTransfer.setData("text/plain", choice.dataset.partChoice);
  });
  document.addEventListener("dragover", (event) => {
    if (event.target.closest("[data-part-dropzone]")) event.preventDefault();
  });
  document.addEventListener("drop", (event) => {
    if (!event.target.closest("[data-part-dropzone]")) return;
    event.preventDefault();
    const part = event.dataTransfer.getData("text/plain");
    if (part) togglePart(part);
  });
  document.addEventListener("input", (event) => {
    if (["bank-search", "mistakes-search"].includes(event.target.id)) {
      const inputId = event.target.id;
      const q = event.target.value;
      const position = event.target.selectionStart;
      history.replaceState(null, "", q ? `#q=${encodeURIComponent(q)}` : location.pathname);
      render();
      const search = document.getElementById(inputId);
      search.focus(); search.setSelectionRange(position, position);
    }
  });
  window.addEventListener("resize", () => { if (rulerElement) showRuler(); });
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPromptEvent = event;
    if (currentPage === "settings") render();
  });
  window.addEventListener("appinstalled", () => {
    installPromptEvent = null;
    showToast("听写 Master 已安装。");
    if (currentPage === "settings") render();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") document.getElementById("quick-access-root").innerHTML = "";
  });

  updateGarden();
  syncSidebar();
  render();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (currentPage === "settings") render();
    });
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch((error) => console.warn("离线功能暂时无法启用。", error)));
  }
})();
