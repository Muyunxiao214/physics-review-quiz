(function () {
  'use strict';

  var HISTORY_KEY = 'phys_quiz_history_v1';
  var SESSION_KEY = 'phys_quiz_session_v1';
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  var TYPE_LABEL = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空题', short: '简答 / 计算' };

  var BANKS = [
    { key: 'review', idx: '复习', label: '期末复习题', desc: '复习课件 22 题 · 选择、填空、计算与简答', match: function (id) { return id.charAt(0) === 'R'; } },
    { key: 'ch1', idx: '第一章', label: '第一章 力学', desc: '质点运动学、功与能、动量守恒', match: function (id) { return id.indexOf('C1-') === 0; } },
    { key: 'ch2', idx: '第二章', label: '第二章 气体动理论与热力学', desc: '理想气体、热力学第一定律与循环', match: function (id) { return id.indexOf('C2-') === 0; } },
    { key: 'ch3', idx: '第三章', label: '第三章 电磁学', desc: '静电场、电势、磁场与电磁感应', match: function (id) { return id.indexOf('C3-') === 0; } },
    { key: 'ch8', idx: '第八章', label: '第八章 振动与波动', desc: '简谐振动、机械波、光的干涉与衍射', match: function (id) { return id.indexOf('C8-') === 0; } }
  ];

  var root = document.getElementById('app');
  var questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  var byId = {};
  questions.forEach(function (q) { byId[q.id] = q; });

  var history = loadJSON(HISTORY_KEY, {});
  var session = loadJSON(SESSION_KEY, null);
  var view = 'home';
  var keyHandler = null;
  var MODE_KEY = 'phys_quiz_mode_v1';
  var uiMode = loadJSON(MODE_KEY, 'test');
  if (uiMode !== 'study') uiMode = 'test';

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
  function saveSession() { saveJSON(SESSION_KEY, session); }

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

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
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

  function bankOfQuestion(q) {
    for (var i = 0; i < BANKS.length; i++) if (BANKS[i].match(q.id)) return BANKS[i];
    return null;
  }

  function bankQuestions(bank) {
    return questions.filter(function (q) { return bank.match(q.id); });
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

  function isResumable() {
    if (!session || session.mode === 'study' || session.finished || !Array.isArray(session.ids) || !session.ids.length) return false;
    return session.idx > 0 || Object.keys(session.answers || {}).length > 0;
  }

  function sessionStats(s) {
    var correct = 0, answered = 0;
    s.ids.forEach(function (id) {
      var r = s.answers && s.answers[id];
      if (r && typeof r.correct === 'boolean') {
        answered++;
        if (r.correct) correct++;
      }
    });
    return { correct: correct, answered: answered, total: s.ids.length };
  }

  /* ---------------- views ---------------- */

  function render() {
    if (view === 'home') renderHome();
    else if (view === 'quiz') renderQuiz();
    else if (view === 'studyDone') renderStudyDone();
    else renderResult();
  }

  function renderHome() {
    keyHandler = null;

    var total = questions.length;
    var practiced = 0, attempts = 0, correctAll = 0, wrongCount = 0;
    questions.forEach(function (q) {
      var h = history[q.id];
      if (!h) return;
      practiced++;
      attempts += h.attempts || 0;
      correctAll += h.correct || 0;
      if (h.wrong) wrongCount++;
    });
    var acc = attempts ? Math.round(correctAll / attempts * 100) : null;

    var bankHTML = BANKS.map(function (b) {
      var qs = bankQuestions(b);
      var att = 0, cor = 0, done = 0;
      qs.forEach(function (q) {
        var h = history[q.id];
        if (h) { done++; att += h.attempts || 0; cor += h.correct || 0; }
      });
      var pct = qs.length ? Math.round(done / qs.length * 100) : 0;
      var bAcc = att ? Math.round(cor / att * 100) + '%' : '—';
      return '' +
        '<article class="card bank">' +
          '<div class="bank-top">' +
            '<div>' +
              '<span class="bank-idx">' + esc(b.idx) + '</span>' +
              '<h3>' + esc(b.label) + '</h3>' +
              '<p class="desc">' + esc(b.desc) + '</p>' +
            '</div>' +
            '<div class="count">' + qs.length + '<small>题</small></div>' +
          '</div>' +
          (uiMode === 'study'
            ? '<div class="bank-meta"><span>共 <b>' + qs.length + '</b> 题 · 题目 + 答案 + 解析</span><span>不记分</span></div>'
            : '<div>' +
                '<div class="bank-meta"><span>已练 <b>' + done + '</b> / ' + qs.length + '</span><span>正确率 <b>' + bAcc + '</b></span></div>' +
                '<div class="bar" style="margin-top:6px"><i style="width:' + pct + '%"></i></div>' +
              '</div>') +
          '<div class="bank-foot">' +
            '<span class="desc">' + (uiMode === 'study' ? '答案与解析直接显示' : (done ? '已完成 ' + pct + '%' : '尚未开始')) + '</span>' +
            '<button class="btn sm ' + (uiMode === 'study' ? 'accent' : 'primary') + '" type="button" data-bank="' + b.key + '">' + (uiMode === 'study' ? '开始背题' : (done ? '再练一遍' : '开始自测')) + '</button>' +
          '</div>' +
        '</article>';
    }).join('');

    var resumable = isResumable();
    var resumeHTML = '';
    if (resumable) {
      var rs = sessionStats(session);
      resumeHTML = '' +
        '<div class="card resume">' +
          '<div class="r-left">' +
            '<div class="r-title">继续上次练习 · ' + esc(session.title) + '</div>' +
            '<div class="r-sub r-text">进度 ' + (session.idx + 1) + ' / ' + session.ids.length + ' · 已答 ' + rs.answered + ' 题 · 答对 ' + rs.correct + ' 题</div>' +
          '</div>' +
          '<button class="btn accent" type="button" data-action="resume">继续答题 →</button>' +
        '</div>';
    }

    root.innerHTML = '' +
      '<header class="card hero">' +
        '<div class="overline">University Physics · Final Review 2026–2027 秋</div>' +
        '<h1>大学物理 <em>期末复习</em> 答题</h1>' +
        '<p class="sub">题目取自期末复习课件、第一至三章雨课堂截图与第八章作业。支持两种模式：<b>自测模式</b>答题判分、即时解析并记错题；<b>背题模式</b>逐题对照答案与解析，不记分、不进错题本。</p>' +
        '<div class="stats">' +
          '<div class="stat"><div class="num">' + total + '<small>题</small></div><div class="lab">题库总量</div></div>' +
          '<div class="stat"><div class="num">' + practiced + '<small>题</small></div><div class="lab">已练过</div></div>' +
          '<div class="stat"><div class="num">' + (acc === null ? '—' : acc + '<small>%</small>') + '</div><div class="lab">累计正确率</div></div>' +
          '<div class="stat' + (wrongCount ? ' bad' : '') + '"><div class="num">' + wrongCount + '<small>题</small></div><div class="lab">错题本</div></div>' +
        '</div>' +
      '</header>' +
      resumeHTML +
      '<div class="mode-switch" role="tablist" aria-label="练习模式">' +
        '<button class="mode-btn' + (uiMode === 'test' ? ' active' : '') + '" type="button" role="tab" aria-selected="' + (uiMode === 'test') + '" data-mode="test">' +
          '<span class="m-title">自测模式</span><span class="m-sub">答题判分 · 解析 · 错题本</span>' +
        '</button>' +
        '<button class="mode-btn' + (uiMode === 'study' ? ' active' : '') + '" type="button" role="tab" aria-selected="' + (uiMode === 'study') + '" data-mode="study">' +
          '<span class="m-title">背题模式</span><span class="m-sub">题目答案对照看 · 不记分</span>' +
        '</button>' +
      '</div>' +
      '<div class="action-row">' +
        (uiMode === 'study'
          ? '<button class="btn accent lg" type="button" data-action="study-all">顺序背题 · 全部 ' + total + ' 题</button>' +
            '<span class="mode-hint">按复习题 → 第一章 → 第二章 → 第三章 → 第八章顺序浏览，答案、图注与解析直接给出，不记入正确率与错题本。</span>'
          : '<button class="btn primary lg" type="button" data-action="random">随机自测 · 全部 ' + total + ' 题</button>' +
            '<button class="btn lg" type="button" data-action="wrong"' + (wrongCount ? '' : ' disabled') + '>错题重练' + (wrongCount ? ' · ' + wrongCount + ' 题' : '') + '</button>') +
      '</div>' +
      '<div class="section-head"><h2>' + (uiMode === 'study' ? '按章节背题' : '按章节自测') + '</h2><span class="hint">' + (uiMode === 'study' ? '点卡片进入背题，可随时上一题 / 下一题' : '顺序与课件一致，提交后即时解析') + '</span></div>' +
      '<div class="bank-grid">' + bankHTML + '</div>' +
      '<div class="note">' +
        '<div><b>使用说明</b>　<b>自测模式</b>：选择题选中后点“提交答案”或按 Enter 自动批改，填空与简答计算题先作答再对照参考答案自评，答错进入错题本。<b>背题模式</b>：答案、图注与解析直接显示，用 ← → 或按钮翻题，不记分、不进错题本。</div>' +
        '<div><b>题库说明</b>　共 ' + total + ' 题：' + BANKS.map(function (b) { return b.idx + ' ' + bankQuestions(b).length + ' 题'; }).join(' + ') + '。与复习题重复的 3 道（第一章第 3、5 题，第三章第 12 题）未重复收录；个别原题数据有瑕疵的已在解析中注明。</div>' +
        '<div class="row"><span>作答记录只保存在本机浏览器（localStorage），不会上传。</span><button class="link-btn" type="button" data-action="reset">清空答题记录</button></div>' +
      '</div>';

    root.querySelectorAll('[data-bank]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startSession(btn.getAttribute('data-bank'), { mode: uiMode === 'study' ? 'study' : 'test' });
      });
    });
    root.querySelectorAll('[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-mode');
        if (m === uiMode) return;
        uiMode = m === 'study' ? 'study' : 'test';
        saveJSON(MODE_KEY, uiMode);
        renderHome();
      });
    });
    var randomBtn = root.querySelector('[data-action="random"]');
    if (randomBtn) randomBtn.addEventListener('click', function () { startSession('all', { mode: 'test' }); });
    var wrongBtn = root.querySelector('[data-action="wrong"]');
    if (wrongBtn) wrongBtn.addEventListener('click', function () { startSession('wrong', { mode: 'test' }); });
    var studyAllBtn = root.querySelector('[data-action="study-all"]');
    if (studyAllBtn) studyAllBtn.addEventListener('click', function () { startSession('all', { mode: 'study' }); });
    var resumeBtn = root.querySelector('[data-action="resume"]');
    if (resumeBtn) resumeBtn.addEventListener('click', function () { view = 'quiz'; renderQuiz(); window.scrollTo(0, 0); });
    var resetBtn = root.querySelector('[data-action="reset"]');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (!window.confirm('确定清空所有答题记录与错题本吗？此操作不可恢复。')) return;
      history = {};
      session = null;
      try { window.localStorage.removeItem(HISTORY_KEY); window.localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
      renderHome();
    });
  }

  /* ---------------- session ---------------- */

  function startSession(key, opts) {
    opts = opts || {};
    var mode = opts.mode === 'study' ? 'study' : 'test';
    var ids, title;

    if (opts.ids) {
      ids = opts.ids.slice();
      title = opts.title || '练习';
    } else if (key === 'all') {
      ids = questions.map(function (q) { return q.id; });
      title = mode === 'study' ? '全部题库 · 背题' : '随机自测 · 全部题库';
    } else if (key === 'wrong' && mode === 'test') {
      ids = questions.filter(function (q) { return history[q.id] && history[q.id].wrong; }).map(function (q) { return q.id; });
      title = '错题重练';
    } else {
      var b = bankByKey(key);
      if (!b) return;
      ids = bankQuestions(b).map(function (q) { return q.id; });
      title = mode === 'study' ? b.label + ' · 背题' : b.label;
    }
    if (!ids.length) return;
    if (mode === 'test' && (opts.shuffle || key === 'all' || key === 'wrong')) ids = shuffle(ids);

    session = {
      v: 1,
      key: key,
      mode: mode,
      title: title,
      ids: ids,
      idx: 0,
      answers: {},
      startedAt: Date.now(),
      finished: false
    };
    saveSession();
    view = 'quiz';
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function currentQuestion() {
    if (!session || !session.ids) return null;
    var id = session.ids[session.idx];
    return byId[id] || null;
  }

  function nextQuestion() {
    if (!session) return;
    if (session.idx < session.ids.length - 1) {
      session.idx += 1;
      saveSession();
      renderQuiz();
      window.scrollTo(0, 0);
    } else {
      session.finished = true;
      saveSession();
      view = 'result';
      renderResult();
      window.scrollTo(0, 0);
    }
  }

  /* ---------------- quiz ---------------- */

  function optionText(q, val) {
    if (q.type === 'judge') return val;
    var arr = q.options || [];
    var i = LETTERS.indexOf(val);
    return arr[i] || '';
  }

  function quizAnsweredHTML(q, rec) {
    var ok = rec.correct === true;
    var ansLine = q.answer ? '正确答案：' + esc(answerText(q)) : '对照上方参考答案自评';
    return '' +
      '<div class="feedback ' + (ok ? 'good' : 'bad') + '">' +
        '<div class="fb-head">' +
          '<span class="fb-icon">' + (ok ? '✓' : '✕') + '</span>' +
          '<span>' + (q.answer ? (ok ? '回答正确' : '回答错误') : (ok ? '自评：答对' : '自评：未答对')) + '</span>' +
          '<span class="fb-ans">' + ansLine + '</span>' +
        '</div>' +
        (q.explain ? '<div class="explain"><div class="ex-title">解析</div><p>' + esc(q.explain) + '</p></div>' : '') +
      '</div>';
  }

  function refListHTML(q) {
    var items = refItems(q);
    if (!items.length) return '';
    return '<ul class="ref-list">' + items.map(function (it) {
      return '<li>' + (it.label ? '<span class="rl">' + esc(it.label) + '</span>' : '') +
        '<span class="rt">' + esc(it.text || '') + '</span></li>';
    }).join('') + '</ul>';
  }

  function renderQuiz() {
    if (session && session.mode === 'study') { renderStudy(); return; }
    var q = currentQuestion();
    if (!q) { view = 'home'; renderHome(); return; }

    var rec = (session.answers && session.answers[q.id]) || null;
    var answered = !!rec;
    var isObj = q.type === 'single' || q.type === 'multi' || q.type === 'judge';
    var n = session.ids.length;
    var idx = session.idx;
    var isLast = idx === n - 1;
    var stats = sessionStats(session);
    var stepsDone = stats.answered;
    var pct = Math.round(stepsDone / n * 100);
    var bank = bankOfQuestion(q);

    var html = '' +
      '<div class="q-top">' +
        '<div class="left">' +
          '<button class="back-btn" type="button" data-action="back">← 返回</button>' +
          '<div class="title">' + esc(session.title) + ((bank && bank.label !== session.title) ? '<small>' + esc(bank.label) + '</small>' : '') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="q-progress">' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pos">' + (idx + 1) + ' / ' + n + '</div>' +
        '<div class="score">答对 <b>' + stats.correct + '</b></div>' +
      '</div>' +
      '<article class="card q-card">' +
        '<div class="q-meta">' +
          '<span class="tag type-' + esc(q.type) + '">' + (TYPE_LABEL[q.type] || '题目') + '</span>' +
          (q.source ? '<span class="src">' + esc(q.source) + '</span>' : '') +
        '</div>' +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        (q.fig ? '<div class="fig-note"><b>图注</b> · ' + esc(q.fig) + '</div>' : '');

    if (isObj) {
      var opts = q.type === 'judge' ? ['对', '错'] : (q.options || []);
      var pending = [];
      var optsHTML = opts.map(function (txt, i) {
        var val = q.type === 'judge' ? txt : LETTERS[i];
        var cls = 'opt';
        var mark = '';
        if (answered) {
          var isAns = q.answer.indexOf(val) !== -1;
          var isPicked = rec.choice && rec.choice.indexOf(val) !== -1;
          if (isAns && isPicked) { cls += ' correct'; mark = '✓ 你选对了'; }
          else if (isAns) { cls += ' correct'; mark = '正确答案'; }
          else if (isPicked) { cls += ' wrong'; mark = '你的选择'; }
          cls += ' locked';
        }
        return '' +
          '<button type="button" class="' + cls + '" data-val="' + esc(val) + '">' +
            '<span class="key">' + (q.type === 'judge' ? '' : LETTERS[i]) + '</span>' +
            '<span class="txt">' + esc(txt) + '</span>' +
            (mark ? '<span class="mark">' + mark + '</span>' : '') +
          '</button>';
      }).join('');
      html += '<div class="' + (q.type === 'judge' ? 'judge-opts' : 'opts') + '">' + optsHTML + '</div>';
      if (answered) {
        html += quizAnsweredHTML(q, rec);
      }
      html += '<div class="q-actions">';
      if (answered) {
        html += '<span class="kbd-hint"><span class="kbd">Enter</span> 继续</span>' +
          '<button class="btn primary lg" type="button" data-action="next">' + (isLast ? '查看结果' : '下一题 →') + '</button>';
      } else {
        html += '<span class="kbd-hint"><span class="kbd">1</span>–<span class="kbd">4</span> 选择 · <span class="kbd">Enter</span> 提交</span>' +
          '<button class="btn primary lg" type="button" id="btn-submit" disabled>提交答案</button>';
      }
      html += '</div>';
    } else {
      // fill / short
      if (!answered) {
        html += '' +
          '<div class="fill-box">' +
            '<label for="fill-input">' + ((q.blanks && q.blanks.length > 1) ? '按空写出你的答案（也可只写关键结果，提交后对照参考答案自评）' : '写出你的答案或解题要点（提交后对照参考答案自评）') + '</label>' +
            '<textarea id="fill-input" placeholder="在此输入……"></textarea>' +
            '<div class="fill-actions">' +
              '<button class="btn primary" type="button" id="btn-reveal">查看参考答案</button>' +
              '<span class="hint">先自己作答再看答案，效果更好；Ctrl + Enter 可快速查看</span>' +
            '</div>' +
          '</div>';
      } else {
        html += '' +
          '<div class="ref-box">' +
            '<div class="ref-head"><span>参考答案</span><span class="light">' + (rec.self == null ? '对照后请如实自评，计入正确率' : '已自评') + '</span></div>' +
            (rec.text ? '<div class="my-ans"><b>你的作答</b>　' + esc(rec.text).replace(/\n/g, '<br>') + '</div>' : '') +
            refListHTML(q) +
            (rec.self == null ?
              '<div class="self-row">' +
                '<span class="q">对照参考答案，你答对了吗？</span>' +
                '<button class="btn sm good" type="button" data-self="1">我答对了</button>' +
                '<button class="btn sm bad" type="button" data-self="0">没答对</button>' +
              '</div>' : '') +
          '</div>';
        if (rec.self != null) {
          html += quizAnsweredHTML(q, rec);
        }
        html += '<div class="q-actions">';
        if (rec.self != null) {
          html += '<span class="kbd-hint"><span class="kbd">Enter</span> 继续</span>' +
            '<button class="btn primary lg" type="button" data-action="next">' + (isLast ? '查看结果' : '下一题 →') + '</button>';
        }
        html += '</div>';
      }
    }

    html += '</article>';
    root.innerHTML = html;
    renderMath(root);

    /* ---------- bind ---------- */
    var backBtn = root.querySelector('[data-action="back"]');
    if (backBtn) backBtn.addEventListener('click', function () {
      saveSession();
      view = 'home';
      renderHome();
      window.scrollTo(0, 0);
    });

    if (isObj && !answered) {
      var optEls = Array.prototype.slice.call(root.querySelectorAll('.opt'));
      var submitBtn = root.querySelector('#btn-submit');
      var paint = function () {
        optEls.forEach(function (el) {
          el.classList.toggle('selected', pending.indexOf(el.getAttribute('data-val')) !== -1);
        });
        submitBtn.disabled = pending.length === 0;
      };
      var choose = function (val) {
        if (q.type === 'multi') {
          var i = pending.indexOf(val);
          if (i === -1) pending.push(val); else pending.splice(i, 1);
        } else {
          pending = [val];
        }
        paint();
      };
      optEls.forEach(function (el) {
        el.addEventListener('click', function () { choose(el.getAttribute('data-val')); });
      });
      var doSubmit = function () {
        if (!pending.length) return;
        var ok = sameSet(pending, q.answer);
        session.answers[q.id] = { choice: pending.slice(), correct: ok };
        recordResult(q.id, ok);
        saveSession();
        renderQuiz();
      };
      submitBtn.addEventListener('click', doSubmit);
      keyHandler = function (e) {
        if (e.key === 'Enter') { e.preventDefault(); doSubmit(); return; }
        var num = parseInt(e.key, 10);
        if (num >= 1 && num <= optEls.length) {
          e.preventDefault();
          choose(optEls[num - 1].getAttribute('data-val'));
        }
      };
    } else if (isObj && answered) {
      var nextBtn1 = root.querySelector('[data-action="next"]');
      if (nextBtn1) nextBtn1.addEventListener('click', nextQuestion);
      keyHandler = function (e) { if (e.key === 'Enter') { e.preventDefault(); nextQuestion(); } };
    } else if (!answered) {
      var ta = root.querySelector('#fill-input');
      var revealBtn = root.querySelector('#btn-reveal');
      var doReveal = function () {
        session.answers[q.id] = { text: ta ? ta.value.trim() : '', revealed: true, self: null, correct: null };
        saveSession();
        renderQuiz();
      };
      if (revealBtn) revealBtn.addEventListener('click', doReveal);
      keyHandler = function (e) {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doReveal(); }
      };
    } else {
      var selfBtns = Array.prototype.slice.call(root.querySelectorAll('[data-self]'));
      selfBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var ok = btn.getAttribute('data-self') === '1';
          rec.self = ok;
          rec.correct = ok;
          session.answers[q.id] = rec;
          recordResult(q.id, ok);
          saveSession();
          renderQuiz();
        });
      });
      var nextBtn2 = root.querySelector('[data-action="next"]');
      if (nextBtn2) nextBtn2.addEventListener('click', nextQuestion);
      keyHandler = function (e) { if (e.key === 'Enter' && rec.self != null) { e.preventDefault(); nextQuestion(); } };
    }
  }

  /* ---------------- study mode（背题） ---------------- */

  function renderStudy() {
    var q = currentQuestion();
    if (!q) { view = 'home'; renderHome(); return; }
    var n = session.ids.length;
    var idx = session.idx;
    var isFirst = idx === 0;
    var isLast = idx === n - 1;
    var pct = Math.round((idx + 1) / n * 100);
    var isObj = q.type === 'single' || q.type === 'multi' || q.type === 'judge';

    var html = '' +
      '<div class="q-top">' +
        '<div class="left">' +
          '<button class="back-btn" type="button" data-action="back">← 返回</button>' +
          '<div class="title">' + esc(session.title) + '</div>' +
        '</div>' +
        '<span class="tag study-tag">背题模式 · 不记分</span>' +
      '</div>' +
      '<div class="q-progress">' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pos">' + (idx + 1) + ' / ' + n + '</div>' +
      '</div>' +
      '<article class="card q-card">' +
        '<div class="q-meta">' +
          '<span class="tag type-' + esc(q.type) + '">' + (TYPE_LABEL[q.type] || '题目') + '</span>' +
          (q.source ? '<span class="src">' + esc(q.source) + '</span>' : '') +
        '</div>' +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        (q.fig ? '<div class="fig-note"><b>图注</b> · ' + esc(q.fig) + '</div>' : '');

    if (isObj) {
      var opts = q.type === 'judge' ? ['对', '错'] : (q.options || []);
      html += '<div class="' + (q.type === 'judge' ? 'judge-opts' : 'opts') + '">' + opts.map(function (txt, i) {
        var val = q.type === 'judge' ? txt : LETTERS[i];
        var isAns = q.answer.indexOf(val) !== -1;
        return '<div class="opt locked' + (isAns ? ' correct' : '') + '">' +
          '<span class="key">' + (q.type === 'judge' ? '' : LETTERS[i]) + '</span>' +
          '<span class="txt">' + esc(txt) + '</span>' +
          (isAns ? '<span class="mark">正确答案</span>' : '') +
        '</div>';
      }).join('') + '</div>';
    }

    html += '<div class="study-answer">';
    if (isObj) {
      html += '<div class="sa-head"><span class="lbl">答案</span><span>正确答案：' + esc(answerText(q)) + '</span></div>';
    } else {
      html += '<div class="sa-head amber"><span class="lbl">参考答案</span><span class="light">注意解题步骤与单位</span></div>' + refListHTML(q);
    }
    if (q.explain) {
      html += '<div class="sa-explain"><div class="ex-title">解析</div><p>' + esc(q.explain) + '</p></div>';
    }
    html += '</div>';

    html += '<div class="q-actions">' +
      '<button class="btn" type="button" data-action="prev"' + (isFirst ? ' disabled' : '') + '>← 上一题</button>' +
      '<span class="kbd-hint"><span class="kbd">←</span> <span class="kbd">→</span> 翻题</span>' +
      '<button class="btn ' + (isLast ? 'accent' : 'primary') + ' lg" type="button" data-action="study-next">' + (isLast ? '完成背题' : '下一题 →') + '</button>' +
      '</div></article>';

    root.innerHTML = html;
    renderMath(root);

    var backBtn = root.querySelector('[data-action="back"]');
    if (backBtn) backBtn.addEventListener('click', function () { view = 'home'; renderHome(); window.scrollTo(0, 0); });

    var prevBtn = root.querySelector('[data-action="prev"]');
    if (prevBtn) prevBtn.addEventListener('click', function () { studyPrev(); });

    var nextBtn = root.querySelector('[data-action="study-next"]');
    if (nextBtn) nextBtn.addEventListener('click', function () { studyNext(); });

    keyHandler = function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); studyPrev(); }
      else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); studyNext(); }
    };
  }

  function studyPrev() {
    if (!session || session.idx <= 0) return;
    session.idx -= 1;
    saveSession();
    renderStudy();
    window.scrollTo(0, 0);
  }

  function studyNext() {
    if (!session) return;
    if (session.idx < session.ids.length - 1) {
      session.idx += 1;
      saveSession();
      renderStudy();
      window.scrollTo(0, 0);
    } else {
      session.finished = true;
      saveSession();
      view = 'studyDone';
      renderStudyDone();
      window.scrollTo(0, 0);
    }
  }

  function renderStudyDone() {
    keyHandler = null;
    if (!session) { view = 'home'; renderHome(); return; }
    var total = session.ids.length;
    var bankKey = session.key;
    root.innerHTML = '' +
      '<section class="card result-card">' +
        '<div class="r-kicker">Study Mode · Done</div>' +
        '<h2>' + esc(session.title.replace(/ · 背题$/, '')) + ' · 背题完成</h2>' +
        '<div class="ring" style="--pct:100"><div class="inner"><div class="r-num">' + total + '<small> 题</small></div><div class="r-den">已全部看完</div></div></div>' +
        '<div class="result-sub">背题模式不记分、不写入错题本。想检验掌握程度，可切换到<b>自测模式</b>做一遍。</div>' +
        '<div class="result-actions">' +
          '<button class="btn accent" type="button" data-action="study-again">再背一遍</button>' +
          '<button class="btn primary" type="button" data-action="study-test">改去自测</button>' +
          '<button class="btn" type="button" data-action="home">返回首页</button>' +
        '</div>' +
      '</section>';
    renderMath(root);
    var againBtn = root.querySelector('[data-action="study-again"]');
    if (againBtn) againBtn.addEventListener('click', function () { startSession(bankKey, { mode: 'study' }); });
    var testBtn = root.querySelector('[data-action="study-test"]');
    if (testBtn) testBtn.addEventListener('click', function () {
      if (bankKey === 'all') startSession('all', { mode: 'test' });
      else startSession(bankKey, { mode: 'test' });
    });
    var homeBtn = root.querySelector('[data-action="home"]');
    if (homeBtn) homeBtn.addEventListener('click', function () { view = 'home'; renderHome(); window.scrollTo(0, 0); });
  }

  /* ---------------- result ---------------- */

  function rightRefBlock(q) {
    var items = refItems(q);
    if (!items.length) return '';
    return '<div class="w-ref"><b>参考答案</b>' + items.map(function (it) {
      return '<div>' + (it.label ? esc(it.label) + ' ' : '') + esc(it.text || '') + '</div>';
    }).join('') + '</div>';
  }

  function renderResult() {
    keyHandler = null;
    if (!session) { view = 'home'; renderHome(); return; }
    var stats = sessionStats(session);
    var total = session.ids.length;
    var pct = total ? Math.round(stats.correct / total * 100) : 0;
    var wrongIds = session.ids.filter(function (id) {
      var r = session.answers[id];
      return r && r.correct === false;
    });

    var headline;
    if (pct >= 90) headline = '状态很好，保持手感';
    else if (pct >= 75) headline = '基础扎实，再补几处漏洞';
    else if (pct >= 60) headline = '已在及格线以上，错题值得再过一遍';
    else headline = '别慌，先把这份错题吃透';

    var wrongHTML = '';
    if (!wrongIds.length) {
      wrongHTML = '<div class="card all-good">本次练习没有错题，漂亮。</div>';
    } else {
      wrongHTML = wrongIds.map(function (id) {
        var q = byId[id];
        var rec = session.answers[id];
        if (!q) return '';
        var bank = bankOfQuestion(q);
        var pillsHTML = '';
        if (q.answer) {
          pillsHTML = '<div class="w-line">' +
            '<span class="w-pill yours">你的答案：' + esc(rec.choice ? rec.choice.join('、') : '（未作答）') + '</span>' +
            '<span class="w-pill right">正确答案：' + esc(answerText(q)) + '</span>' +
          '</div>';
        } else {
          pillsHTML = '<div class="w-line">' +
            '<span class="w-pill yours">你的作答：' + esc(rec.text ? rec.text : '（未填写）') + '</span>' +
          '</div>' + rightRefBlock(q);
        }
        return '' +
          '<article class="card wrong-item">' +
            '<div class="w-top">' +
              '<span class="tag type-' + esc(q.type) + '">' + (TYPE_LABEL[q.type] || '题目') + '</span>' +
              (bank && !(q.source || '').includes('期末复习题') ? '<span class="tag">' + esc(bank.label) + '</span>' : '') +
              (q.source ? '<span class="src" style="font-size:12px;color:var(--muted)">' + esc(q.source) + '</span>' : '') +
            '</div>' +
            '<div class="w-q">' + esc(q.q) + '</div>' +
            pillsHTML +
            (q.explain ? '<div class="w-ex"><b>解析</b>' + esc(q.explain) + '</div>' : '') +
          '</article>';
      }).join('');
    }

    root.innerHTML = '' +
      '<div class="q-top"><div class="left"><button class="back-btn" type="button" data-action="home">← 返回首页</button></div></div>' +
      '<section class="card result-card">' +
        '<div class="r-kicker">Practice Result</div>' +
        '<h2>' + esc(session.title) + ' · ' + esc(headline) + '</h2>' +
        '<div class="ring" style="--pct:' + pct + '">' +
          '<div class="inner"><div class="r-num">' + stats.correct + '<small> / ' + total + '</small></div><div class="r-den">答对题数</div></div>' +
        '</div>' +
        '<div class="result-sub">正确率 <b>' + pct + '%</b>　·　已答 <b>' + stats.answered + '</b> 题　·　错题 <b>' + wrongIds.length + '</b> 题</div>' +
        '<div class="result-actions">' +
          '<button class="btn primary" type="button" data-action="retry">再练一次</button>' +
          (wrongIds.length ? '<button class="btn accent" type="button" data-action="retry-wrong">只练本次错题（' + wrongIds.length + '）</button>' : '') +
          '<button class="btn" type="button" data-action="home">返回首页</button>' +
        '</div>' +
      '</section>' +
      '<div class="review-head"><h3>错题回顾</h3><span>' + (wrongIds.length ? '共 ' + wrongIds.length + ' 题，已自动记入错题本' : '本次全部答对') + '</span></div>' +
      wrongHTML;

    renderMath(root);

    var allIds = session.ids.slice();
    var allTitle = session.title.replace(/ · 重做$/, '') + ' · 重做';

    root.querySelectorAll('[data-action="home"]').forEach(function (btn) {
      btn.addEventListener('click', function () { view = 'home'; renderHome(); window.scrollTo(0, 0); });
    });
    var retryBtn = root.querySelector('[data-action="retry"]');
    if (retryBtn) retryBtn.addEventListener('click', function () {
      startSession(session.key, { ids: allIds, title: allTitle, shuffle: session.key === 'all' || session.key === 'wrong' });
    });
    var retryWrongBtn = root.querySelector('[data-action="retry-wrong"]');
    if (retryWrongBtn) retryWrongBtn.addEventListener('click', function () {
      startSession('wrong', { ids: wrongIds, title: '本次错题重练', shuffle: true });
    });
  }

  /* ---------------- global keyboard ---------------- */

  document.addEventListener('keydown', function (e) {
    if (view !== 'quiz' || !keyHandler) return;
    var tag = e.target && e.target.tagName ? e.target.tagName : '';
    if (tag === 'TEXTAREA' || tag === 'INPUT') {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) keyHandler(e);
      return;
    }
    keyHandler(e);
  });

  /* ---------------- boot ---------------- */

  render();
})();
