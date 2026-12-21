(function () {
  'use strict';

  var HISTORY_KEY = 'phys_quiz_history_v1';
  var WORK_KEY = 'phys_quiz_work_v1';
  var MODE_KEY = 'phys_quiz_mode_v1';
  var MODULE_KEY = 'phys_quiz_module_v1';
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  var TYPE_LABEL = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空题', short: '简答 / 计算' };

  var BANKS = [
    { key: 'review', idx: '复习', label: '期末复习题', short: '复习题', hint: '复习课件 22 题 · 选择、填空、计算与简答', match: function (id) { return id.charAt(0) === 'R'; } },
    { key: 'ch1', idx: '第一章', label: '第一章 力学', short: '第一章 力学', hint: '质点运动学、功与能、动量守恒', match: function (id) { return id.indexOf('C1-') === 0; } },
    { key: 'ch2', idx: '第二章', label: '第二章 气体动理论与热力学', short: '第二章 热学', hint: '理想气体、热力学第一定律与循环', match: function (id) { return id.indexOf('C2-') === 0; } },
    { key: 'ch3', idx: '第三章', label: '第三章 电磁学', short: '第三章 电磁学', hint: '静电场、电势、磁场与电磁感应', match: function (id) { return id.indexOf('C3-') === 0; } },
    { key: 'ch8', idx: '第八章', label: '第八章 振动与波动', short: '第八章 波动', hint: '简谐振动、机械波、光的干涉与衍射', match: function (id) { return id.indexOf('C8-') === 0; } }
  ];

  var PAPER_IDS = {};
  ['R07','R08','R09','R10','R16','R17','R19','R20','R22','C1-06','C1-07','C1-08','C2-11','C2-12','C2-13','C3-10','C3-11','C8-07','C8-09','C8-10'].forEach(function (id) { PAPER_IDS[id] = 1; });

  var root = document.getElementById('app');
  var questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  var byId = {};
  questions.forEach(function (q) { byId[q.id] = q; });

  var history = loadJSON(HISTORY_KEY, {});
  var work = loadJSON(WORK_KEY, {});
  if (!work || typeof work !== 'object') work = {};
  if (!work.answers || typeof work.answers !== 'object') work.answers = {};
  if (!work.drafts || typeof work.drafts !== 'object') work.drafts = {};
  if (!work.collapsed || typeof work.collapsed !== 'object') work.collapsed = {};

  var uiMode = loadJSON(MODE_KEY, 'test');
  if (uiMode !== 'study') uiMode = 'test';

  var activeModule = loadJSON(MODULE_KEY, 'review');
  if (!isValidModule(activeModule)) activeModule = 'review';

  var sel = {};         // 当前未提交的选择 { qid: ['A'] }
  var activeIndex = {}; // 当前列表 qid -> 序号

  /* ---------------- storage & utils ---------------- */

  function loadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var val = JSON.parse(raw);
      return val == null ? fallback : val;
    } catch (e) { return fallback; }
  }

  function saveJSON(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 隐私模式等场景忽略 */ }
  }

  function saveHistory() { saveJSON(HISTORY_KEY, history); }
  function saveWork() {
    saveJSON(WORK_KEY, work);
    saveJSON(HISTORY_KEY, history);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMath(el) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } catch (e) { /* 渲染失败时保留原始文本 */ }
  }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var sa = a.slice().sort(), sb = b.slice().sort();
    for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
    return true;
  }

  function bankByKey(key) {
    for (var i = 0; i < BANKS.length; i++) if (BANKS[i].key === key) return BANKS[i];
    return null;
  }

  function bankQuestions(bank) {
    return questions.filter(function (q) { return bank.match(q.id); });
  }

  function isValidModule(key) {
    return key === 'all' || key === 'wrong' || !!bankByKey(key);
  }

  function moduleQuestions(key) {
    if (key === 'all') return questions.slice();
    if (key === 'wrong') return questions.filter(function (q) { return history[q.id] && history[q.id].wrong; });
    var b = bankByKey(key);
    return b ? bankQuestions(b) : [];
  }

  function moduleTitle(key) {
    if (key === 'all') return '全部题目';
    if (key === 'wrong') return '错题本';
    var b = bankByKey(key);
    return b ? b.label : '';
  }

  function moduleHint(key) {
    if (key === 'all') return '按「复习题 → 第一章 → 第二章 → 第三章 → 第八章」顺序排列，滚轮一路刷到底。';
    if (key === 'wrong') return '自测中答错（含自评「没答对」）的题会自动收进来；之后答对会自动移出。';
    var b = bankByKey(key);
    return b ? b.hint : '';
  }

  function refItems(q) {
    if (Array.isArray(q.ref) && q.ref.length) return q.ref;
    if (Array.isArray(q.blanks) && q.blanks.length) {
      return q.blanks.map(function (b) { return { label: b.label || '', text: b.answer || '' }; });
    }
    return [];
  }

  function answerText(q) {
    if (Array.isArray(q.answer) && q.answer.length) return q.answer.join('、');
    return refItems(q).map(function (it) { return (it.label ? it.label + ' ' : '') + it.text; }).join('；');
  }

  function recordResult(qid, ok) {
    var h = history[qid] || { attempts: 0, correct: 0, wrong: false };
    h.attempts += 1;
    if (ok) h.correct += 1;
    h.wrong = !ok;
    h.last = Date.now();
    history[qid] = h;
    saveHistory();
  }

  function totalStats() {
    var practiced = 0, attempts = 0, correctAll = 0, wrongCount = 0;
    questions.forEach(function (q) {
      var h = history[q.id];
      if (!h) return;
      practiced++;
      attempts += h.attempts || 0;
      correctAll += h.correct || 0;
      if (h.wrong) wrongCount++;
    });
    return {
      total: questions.length,
      practiced: practiced,
      attempts: attempts,
      correct: correctAll,
      acc: attempts ? Math.round(correctAll / attempts * 100) : null,
      wrong: wrongCount
    };
  }

  /* ---------------- shell ---------------- */

  function buildShell() {
    root.innerHTML = '' +
      '<div class="layout">' +
        '<aside class="sidebar" id="sidebar" aria-label="题库与模式"></aside>' +
        '<main class="main" id="main"></main>' +
      '</div>';
    var main = document.getElementById('main');
    main.addEventListener('click', onMainClick);
    main.addEventListener('input', onMainInput);
  }

  function setMode(mode) {
    mode = mode === 'study' ? 'study' : 'test';
    if (mode === uiMode) return;
    uiMode = mode;
    saveJSON(MODE_KEY, uiMode);
    renderSidebar();
    rerenderKeepingPlace();
  }

  function setModule(key) {
    if (!isValidModule(key)) return;
    activeModule = key;
    saveJSON(MODULE_KEY, activeModule);
    sel = {};
    renderSidebar();
    renderMain();
    window.scrollTo(0, 0);
  }

  function rerenderKeepingPlace() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('#main .q-card'));
    var anchorId = null, anchorTop = 0;
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (r.bottom > 0) { anchorId = cards[i].getAttribute('data-qid'); anchorTop = r.top; break; }
    }
    renderMain();
    if (anchorId) {
      var el = document.querySelector('#main .q-card[data-qid="' + anchorId + '"]');
      if (el) {
        var nr = el.getBoundingClientRect();
        window.scrollBy(0, nr.top - anchorTop);
      }
    }
  }

  /* ---------------- sidebar ---------------- */

  function renderSidebar() {
    var side = document.getElementById('sidebar');
    if (!side) return;
    var st = totalStats();

    function navItem(key, name, shortName, countText, extraCls) {
      return '<button type="button" class="nav-item' + (activeModule === key ? ' active' : '') + (extraCls ? ' ' + extraCls : '') + '" data-module="' + key + '" title="' + esc(name) + '">' +
        '<span class="ni-name"><span class="ni-long">' + esc(name) + '</span><span class="ni-short">' + esc(shortName) + '</span></span>' +
        '<span class="ni-count">' + esc(countText) + '</span>' +
      '</button>';
    }

    var bankNav = BANKS.map(function (b) {
      var qs = bankQuestions(b);
      var done = 0;
      qs.forEach(function (q) { if (history[q.id]) done++; });
      return navItem(b.key, b.label, b.short || b.label, done + '/' + qs.length);
    }).join('');

    var allDone = 0;
    questions.forEach(function (q) { if (history[q.id]) allDone++; });
    var wrongCount = st.wrong;

    side.innerHTML = '' +
      '<div class="side-inner">' +
        '<div class="side-brand">' +
          '<div class="overline">University Physics</div>' +
          '<div class="brand-title">大学物理<br><em>期末复习</em></div>' +
          '<div class="brand-sub">2026–2027 秋 · 62 题</div>' +
        '</div>' +

        '<div class="mode-switch" role="tablist" aria-label="答题模式">' +
          '<button type="button" role="tab" aria-selected="' + (uiMode === 'test') + '" class="mode-btn' + (uiMode === 'test' ? ' active' : '') + '" data-mode="test">' +
            '<span class="m-title">自测</span><span class="m-sub">答题判分</span>' +
          '</button>' +
          '<button type="button" role="tab" aria-selected="' + (uiMode === 'study') + '" class="mode-btn' + (uiMode === 'study' ? ' active' : '') + '" data-mode="study">' +
            '<span class="m-title">背题</span><span class="m-sub">答案直显</span>' +
          '</button>' +
        '</div>' +
        '<div class="side-mode-hint">' + (uiMode === 'test'
          ? '自测模式：作答后判分，答错进错题本。做题中可随时切到背题。'
          : '背题模式：答案、图注与解析直接显示，不记分、不进错题本。') + '</div>' +

        '<nav class="side-nav" aria-label="题库">' +
          '<div class="nav-title">分章题库</div>' +
          bankNav +
          '<div class="nav-title">综合</div>' +
          navItem('all', '全部题目', '全部题目', allDone + '/' + questions.length) +
          navItem('wrong', '错题本', '错题本', String(wrongCount), wrongCount ? 'danger' : '') +
        '</nav>' +

        '<div class="side-stats">' +
          '<div class="ss-item"><div class="ss-num">' + st.practiced + '<small>/' + st.total + '</small></div><div class="ss-lab">已练</div></div>' +
          '<div class="ss-item"><div class="ss-num">' + (st.acc === null ? '—' : st.acc + '<small>%</small>') + '</div><div class="ss-lab">正确率</div></div>' +
          '<div class="ss-item' + (wrongCount ? ' bad' : '') + '"><div class="ss-num">' + wrongCount + '</div><div class="ss-lab">错题</div></div>' +
        '</div>' +

        '<div class="side-foot">' +
          '<button type="button" class="side-reset" data-action="reset">清空自测记录</button>' +
        '</div>' +
      '</div>';

    side.querySelectorAll('[data-module]').forEach(function (btn) {
      btn.addEventListener('click', function () { setModule(btn.getAttribute('data-module')); });
    });
    side.querySelectorAll('[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.getAttribute('data-mode')); });
    });
    var resetBtn = side.querySelector('[data-action="reset"]');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (!window.confirm('确定清空所有自测作答记录与错题本吗？此操作不可恢复。')) return;
      history = {};
      work = { answers: {}, drafts: {}, collapsed: {} };
      sel = {};
      try {
        window.localStorage.removeItem(HISTORY_KEY);
        window.localStorage.removeItem(WORK_KEY);
      } catch (e) { /* ignore */ }
      renderSidebar();
      renderMain();
      window.scrollTo(0, 0);
    });
  }

  /* ---------------- main list ---------------- */

  function renderMain() {
    var main = document.getElementById('main');
    if (!main) return;
    var qs = moduleQuestions(activeModule);
    var st = totalStats();
    activeIndex = {};
    qs.forEach(function (q, i) { activeIndex[q.id] = i; });

    var head = '' +
      '<header class="main-head">' +
        '<div>' +
          '<div class="overline">当前题库</div>' +
          '<h1>' + esc(moduleTitle(activeModule)) + '<span>' + qs.length + ' 题</span></h1>' +
          '<p class="sub">' + esc(moduleHint(activeModule)) + '</p>' +
        '</div>' +
        '<div class="mode-pill ' + (uiMode === 'study' ? 'study' : 'test') + '">' + (uiMode === 'study' ? '背题模式 · 不记分' : '自测模式 · 共答对 ' + st.correct + ' 题') + '</div>' +
      '</header>';

    var body;
    if (!qs.length) {
      body = '<div class="card empty-state">' +
        '<div class="es-title">' + (activeModule === 'wrong' ? '错题本是空的' : '这里还没有题目') + '</div>' +
        '<p>' + (activeModule === 'wrong' ? '去自测几题吧——答错或自评「没答对」的题会自动出现在这里。' : '换个题库试试。') + '</p>' +
        (activeModule === 'wrong' ? '<button type="button" class="btn primary" data-module="review">去期末复习题</button>' : '') +
      '</div>';
    } else {
      body = '<div class="q-list">' + qs.map(function (q, i) { return cardHTML(q, i); }).join('') + '</div>' +
        '<div class="list-end">— 已到底部，共 ' + qs.length + ' 题 —</div>';
    }

    main.innerHTML = head + body;
    renderMath(main);
  }

  function optionsHTML(q, rec, study) {
    var opts = q.type === 'judge' ? ['对', '错'] : (q.options || []);
    var picks = sel[q.id] || [];
    return opts.map(function (txt, i) {
      var val = q.type === 'judge' ? txt : LETTERS[i];
      var cls = 'opt';
      var mark = '';
      if (study) {
        var isAnsS = q.answer.indexOf(val) !== -1;
        cls += ' locked' + (isAnsS ? ' correct' : '');
        if (isAnsS) mark = '正确答案';
        return '<div class="' + cls + '">' +
          '<span class="key">' + (q.type === 'judge' ? '' : LETTERS[i]) + '</span>' +
          '<span class="txt">' + esc(txt) + '</span>' +
          (mark ? '<span class="mark">' + mark + '</span>' : '') +
        '</div>';
      }
      if (rec) {
        var isAns = q.answer.indexOf(val) !== -1;
        var picked = rec.choice && rec.choice.indexOf(val) !== -1;
        cls += ' locked';
        if (isAns && picked) { cls += ' correct'; mark = '✓ 你选对了'; }
        else if (isAns) { cls += ' correct'; mark = '正确答案'; }
        else if (picked) { cls += ' wrong'; mark = '你的选择'; }
      } else if (picks.indexOf(val) !== -1) {
        cls += ' selected';
      }
      return '<button type="button" class="' + cls + '" data-val="' + esc(val) + '">' +
        '<span class="key">' + (q.type === 'judge' ? '' : LETTERS[i]) + '</span>' +
        '<span class="txt">' + esc(txt) + '</span>' +
        (mark ? '<span class="mark">' + mark + '</span>' : '') +
      '</button>';
    }).join('');
  }

  function refListHTML(q) {
    var items = refItems(q);
    if (!items.length) return '';
    return '<ul class="ref-list">' + items.map(function (it) {
      return '<li>' + (it.label ? '<span class="rl">' + esc(it.label) + '</span>' : '') +
        '<span class="rt">' + esc(it.text || '') + '</span></li>';
    }).join('') + '</ul>';
  }

  function answeredFeedbackHTML(q, rec) {
    var ok = rec.correct === true;
    var ansLine = q.answer ? '正确答案：' + esc(answerText(q)) : '对照上方参考答案自评';
    return '' +
      '<div class="feedback ' + (ok ? 'good' : 'bad') + '">' +
        '<div class="fb-head">' +
          '<span class="fb-icon">' + (ok ? '✓' : '✕') + '</span>' +
          '<span>' + (q.answer ? (ok ? '回答正确' : '回答错误') : (ok ? '自评：答对' : '自评：未答对，已记入错题本')) + '</span>' +
          '<span class="fb-ans">' + ansLine + '</span>' +
        '</div>' +
        (q.explain ? '<div class="explain"><div class="ex-title">解析</div><p>' + esc(q.explain) + '</p></div>' : '') +
      '</div>';
  }

  function studyAnswerHTML(q) {
    var isObj = q.type === 'single' || q.type === 'multi' || q.type === 'judge';
    var h = '<div class="study-answer">';
    if (isObj) {
      h += '<div class="sa-head"><span class="lbl">答案</span><span>正确答案：' + esc(answerText(q)) + '</span></div>';
    } else {
      h += '<div class="sa-head amber"><span class="lbl">参考答案</span><span class="light">注意解题步骤与单位</span></div>' + refListHTML(q);
    }
    if (q.explain) {
      h += '<div class="sa-explain"><div class="ex-title">解析</div><p>' + esc(q.explain) + '</p></div>';
    }
    return h + '</div>';
  }

  function paperBlockHTML(q) {
    if (!PAPER_IDS[q.id]) return '';
    return '<div class="paper-sol">' +
      '<div class="ps-head"><span class="ps-tag">纸质解析</span><span class="ps-note">试卷式手写解答 · 点击图片放大</span></div>' +
      '<img class="ps-img" loading="lazy" src="assets/paper/' + esc(q.id) + '.jpg?v=3" alt="' + esc(q.id) + ' 纸质解析">' +
    '</div>';
  }

  function cardHTML(q, index) {
    var study = uiMode === 'study';
    var rec = work.answers[q.id] || null;
    var isObj = q.type === 'single' || q.type === 'multi' || q.type === 'judge';
    var num = (index + 1 < 10 ? '0' : '') + (index + 1);
    var body = '';

    if (study) {
      body += isObj ? '<div class="' + (q.type === 'judge' ? 'judge-opts' : 'opts') + '">' + optionsHTML(q, null, true) + '</div>' : '';
      body += studyAnswerHTML(q);
      body += paperBlockHTML(q);
    } else if (isObj) {
      body += '<div class="' + (q.type === 'judge' ? 'judge-opts' : 'opts') + '">' + optionsHTML(q, rec, false) + '</div>';
      if (rec) {
        body += answeredFeedbackHTML(q, rec);
      } else {
        body += '<div class="q-actions">' +
          '<span class="kbd-hint">' + (q.type === 'multi' ? '多选题：选出所有正确选项后提交' : (q.type === 'judge' ? '判断正误后提交' : '选定一个选项后提交')) + '</span>' +
          '<button class="btn primary" type="button" data-act="submit"' + ((sel[q.id] && sel[q.id].length) ? '' : ' disabled') + '>提交答案</button>' +
        '</div>';
      }
    } else {
      var folded = !!(rec && work.collapsed[q.id]);
      if (!rec || folded) {
        var draft = rec ? (rec.text || '') : (work.drafts[q.id] || '');
        var multiBlank = q.blanks && q.blanks.length > 1;
        body += '<div class="fill-box">' +
          (folded ? '<div class="fold-note">参考答案已收起' + (rec.self == null ? '（尚未自评，重新展开后可继续自评）' : '（自评结果已保留）') + '</div>' : '') +
          '<label>' + (folded
            ? '可修改作答后重新查看参考答案'
            : (multiBlank ? '按空写出你的答案（可只写关键结果，点「查看参考答案」后对照自评）' : '写出你的答案或解题要点（点「查看参考答案」后对照自评）')) + '</label>' +
          '<textarea data-draft="1" placeholder="在此输入……">' + esc(draft) + '</textarea>' +
          '<div class="fill-actions">' +
            '<button class="btn primary" type="button" data-act="reveal">' + (folded ? '重新查看参考答案' : '查看参考答案') + '</button>' +
            '<span class="hint">' + (folded ? '收起不会清空你的作答与自评记录' : '先自己作答再看答案，效果更好') + '</span>' +
          '</div>' +
        '</div>';
      } else {
        body += '<div class="ref-box">' +
          '<div class="ref-head"><span>参考答案</span><span class="light">' + (rec.self == null ? '对照后请如实自评，计入正确率' : '已自评') + '</span>' +
            '<button class="fold-btn" type="button" data-act="collapse" aria-label="收起参考答案">收起参考答案 ▲</button></div>' +
          (rec.text ? '<div class="my-ans"><b>你的作答</b>　' + esc(rec.text).replace(/\n/g, '<br>') + '</div>' : '') +
          refListHTML(q) +
          (rec.self == null ?
            '<div class="self-row">' +
              '<span class="q">对照参考答案，你答对了吗？</span>' +
              '<button class="btn sm good" type="button" data-act="self" data-ok="1">我答对了</button>' +
              '<button class="btn sm bad" type="button" data-act="self" data-ok="0">没答对</button>' +
            '</div>' : '') +
        '</div>';
        if (rec.self != null) body += answeredFeedbackHTML(q, rec);
        body += paperBlockHTML(q);
        body += '<div class="fold-row"><button class="fold-btn" type="button" data-act="collapse" aria-label="收起参考答案">收起参考答案 ▲</button></div>';
      }
    }

    return '' +
      '<article class="card q-card" data-qid="' + esc(q.id) + '" data-index="' + index + '">' +
        '<div class="q-card-head">' +
          '<span class="q-num">' + num + '</span>' +
          '<div class="q-meta">' +
            '<span class="tag type-' + esc(q.type) + '">' + (TYPE_LABEL[q.type] || '题目') + '</span>' +
            (q.source ? '<span class="src">' + esc(q.source) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        (q.fig ? '<div class="fig-note"><b>图注</b> · ' + esc(q.fig) + '</div>' : '') +
        body +
      '</article>';
  }

  function refreshCard(qid) {
    var el = document.querySelector('#main .q-card[data-qid="' + qid + '"]');
    if (!el) return;
    var q = byId[qid];
    var tmp = document.createElement('div');
    tmp.innerHTML = cardHTML(q, activeIndex[qid] || 0);
    var newEl = tmp.firstElementChild;
    el.parentNode.replaceChild(newEl, el);
    renderMath(newEl);
  }

  /* ---------------- interactions ---------------- */

  function onMainClick(e) {
    var psImg = e.target.closest('.ps-img');
    if (psImg) { openLightbox(psImg.getAttribute('src')); return; }
    var modBtn = e.target.closest('[data-module]');
    if (modBtn) { setModule(modBtn.getAttribute('data-module')); return; }

    var card = e.target.closest('.q-card');
    if (!card) return;
    var qid = card.getAttribute('data-qid');
    var q = byId[qid];
    if (!q) return;
    var rec = work.answers[qid] || null;

    var opt = e.target.closest('.opt');
    if (opt) {
      if (uiMode !== 'test' || rec) return;
      var val = opt.getAttribute('data-val');
      var picks = (sel[qid] || []).slice();
      if (q.type === 'multi') {
        var i = picks.indexOf(val);
        if (i === -1) picks.push(val); else picks.splice(i, 1);
      } else {
        picks = [val];
      }
      sel[qid] = picks;
      card.querySelectorAll('.opt').forEach(function (el) {
        el.classList.toggle('selected', picks.indexOf(el.getAttribute('data-val')) !== -1);
      });
      var sb = card.querySelector('[data-act="submit"]');
      if (sb) sb.disabled = picks.length === 0;
      return;
    }

    var actEl = e.target.closest('[data-act]');
    if (!actEl) return;
    var act = actEl.getAttribute('data-act');
    if (act === 'submit') {
      if (uiMode !== 'test' || rec) return;
      var chosen = sel[qid] || [];
      if (!chosen.length) return;
      var ok = sameSet(chosen, q.answer);
      work.answers[qid] = { choice: chosen.slice(), correct: ok };
      recordResult(qid, ok);
      delete sel[qid];
      saveWork();
      refreshCard(qid);
      renderSidebar();
    } else if (act === 'reveal') {
      if (uiMode !== 'test') return;
      var ta = card.querySelector('textarea[data-draft]');
      if (rec) {
        // 重新展开：保留自评结果，仅同步作答文本
        rec.text = ta ? ta.value.trim() : (rec.text || '');
        delete work.collapsed[qid];
        saveWork();
        refreshCard(qid);
        return;
      }
      var text = ta ? ta.value.trim() : (work.drafts[qid] || '').trim();
      work.answers[qid] = { text: text, revealed: true, self: null, correct: null };
      delete work.drafts[qid];
      delete work.collapsed[qid];
      saveWork();
      refreshCard(qid);
    } else if (act === 'collapse') {
      if (uiMode !== 'test' || !rec) return;
      work.collapsed[qid] = true;
      saveWork();
      refreshCard(qid);
    } else if (act === 'self') {
      if (!rec || rec.self != null) return;
      var okSelf = actEl.getAttribute('data-ok') === '1';
      rec.self = okSelf;
      rec.correct = okSelf;
      recordResult(qid, okSelf);
      saveWork();
      refreshCard(qid);
      renderSidebar();
    }
  }

  function onMainInput(e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('textarea[data-draft]')) return;
    var card = t.closest('.q-card');
    if (!card) return;
    var qid = card.getAttribute('data-qid');
    if (work.answers[qid]) work.answers[qid].text = t.value;
    else work.drafts[qid] = t.value;
    saveJSON(WORK_KEY, work);
  }

  /* ---------------- lightbox ---------------- */

  function openLightbox(src) {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.querySelector('img').src = src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------------- boot ---------------- */

  buildShell();
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.id = 'lightbox';
  lb.innerHTML = '<button type="button" class="lb-close" aria-label="关闭">×</button><img alt="纸质解析大图">';
  lb.addEventListener('click', closeLightbox);
  document.body.appendChild(lb);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  renderSidebar();
  renderMain();
})();
