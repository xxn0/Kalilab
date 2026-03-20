// ══════════════════════════════════════════════════════════════════════
//  app.js — Progressive Unlock Challenge Lab
// ══════════════════════════════════════════════════════════════════════

// ── RANKS ──
const RANKS = [
  { min: 0,    icon: '🥚',  name: 'Newbie' },
  { min: 100,  icon: '🐣',  name: 'Hatching' },
  { min: 300,  icon: '🐧',  name: 'Penguin' },
  { min: 600,  icon: '💻',  name: 'Scripter' },
  { min: 1000, icon: '🔐',  name: 'Hacker' },
  { min: 1500, icon: '⚡',  name: 'Cracker' },
  { min: 2200, icon: '🔴',  name: 'Elite' },
  { min: 3000, icon: '💀',  name: 'Root God' },
];

// ── STATE ──
const S = {
  xp: 0,
  completed: new Set(),   // challenge ids completed
  tasksDone: {},          // { challengeId: Set of task indices }
  unlocked: new Set(),    // challenge ids currently unlocked
  activeChalId: null,
  streak: 0,
  lastCompleted: null,
  activePath: 'all',
};

const SAVE_KEY = 'linux_lab_v1';

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initFirstUnlocks();
  buildPathTabs();
  render();
  bindGlobal();
});

function initFirstUnlocks() {
  // Unlock c001 if nothing is unlocked yet
  if (S.unlocked.size === 0) {
    S.unlocked.add('c001');
    S.unlocked.add('c004'); // nav basics visible from start
    S.unlocked.add('c101'); // networking visible
  }
}

// ═══════════════════════════════════════════════════════════════
//  PERSIST
// ═══════════════════════════════════════════════════════════════
function saveState() {
  const data = {
    xp: S.xp,
    completed: [...S.completed],
    tasksDone: Object.fromEntries(
      Object.entries(S.tasksDone).map(([k, v]) => [k, [...v]])
    ),
    unlocked: [...S.unlocked],
    streak: S.streak,
    activePath: S.activePath,
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    S.xp = data.xp || 0;
    S.completed = new Set(data.completed || []);
    S.tasksDone = {};
    for (const [k, v] of Object.entries(data.tasksDone || {})) {
      S.tasksDone[k] = new Set(v);
    }
    S.unlocked = new Set(data.unlocked || []);
    S.streak = data.streak || 0;
    S.activePath = data.activePath || 'all';
  } catch {}
}

function resetState() {
  localStorage.removeItem(SAVE_KEY);
  S.xp = 0;
  S.completed = new Set();
  S.tasksDone = {};
  S.unlocked = new Set();
  S.streak = 0;
  S.activeChalId = null;
  S.activePath = 'all';
  initFirstUnlocks();
  render();
  showPanelEmpty();
  showToast('Progress reset!', 'error');
}

// ═══════════════════════════════════════════════════════════════
//  PATH TABS
// ═══════════════════════════════════════════════════════════════
function buildPathTabs() {
  const tabs = document.getElementById('pathTabs');
  const paths = [{ id: 'all', label: '⚡ All Paths', color: '#00e5ff' }, ...PATHS];
  tabs.innerHTML = paths.map(p => `
    <button class="path-tab${S.activePath === p.id ? ' active' : ''}"
      data-path="${p.id}" style="${S.activePath === p.id ? `border-color:${p.color};color:${p.color}` : ''}">
      ${p.label}
    </button>`).join('');

  tabs.addEventListener('click', e => {
    const btn = e.target.closest('.path-tab');
    if (!btn) return;
    S.activePath = btn.dataset.path;
    document.querySelectorAll('.path-tab').forEach(b => {
      b.classList.remove('active');
      b.removeAttribute('style');
    });
    const pathDef = paths.find(p => p.id === S.activePath);
    btn.classList.add('active');
    if (pathDef && pathDef.color) {
      btn.style.borderColor = pathDef.color;
      btn.style.color = pathDef.color;
    }
    renderPath();
    saveState();
  });
}

// ═══════════════════════════════════════════════════════════════
//  MAIN RENDER
// ═══════════════════════════════════════════════════════════════
function render() {
  updateHero();
  updateRank();
  renderPath();
}

function renderPath() {
  const col = document.getElementById('pathColumn');
  const chapters = S.activePath === 'all'
    ? CHAPTERS
    : CHAPTERS.filter(ch => ch.path === S.activePath);

  if (chapters.length === 0) {
    col.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--muted);font-family:var(--mono);font-size:.75rem">No challenges in this path yet.</div>`;
    return;
  }

  col.innerHTML = chapters.map(ch => buildChapterGroup(ch)).join('');
  attachCardListeners();
  // Re-highlight active card
  if (S.activeChalId) {
    const card = document.getElementById(`card-${S.activeChalId}`);
    if (card) card.classList.add('active');
  }
}

function buildChapterGroup(ch) {
  const done = ch.challenges.filter(c => S.completed.has(c.id)).length;
  const total = ch.challenges.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const cards = [];
  ch.challenges.forEach((chal, idx) => {
    const state = getChalState(chal.id);
    cards.push(buildCard(chal, state));
    // Connector between cards
    if (idx < ch.challenges.length - 1) {
      const nextState = getChalState(ch.challenges[idx + 1].id);
      const lit = state === 'completed';
      cards.push(`<div class="connector${lit ? ' lit' : ''}"></div>`);
    }
  });

  return `
  <div class="ch-group">
    <div class="ch-group-header">
      <span class="ch-group-num">${ch.num}</span>
      <span class="ch-group-title">${esc(ch.title)}</span>
      <span class="ch-group-prog">${done}/${total}</span>
    </div>
    <div class="ch-group-bar">
      <div class="ch-group-bar-fill" style="width:${pct}%"></div>
    </div>
    ${cards.join('')}
  </div>`;
}

function buildCard(chal, state) {
  const taskCount = chal.tasks.length;
  const doneTasks = (S.tasksDone[chal.id] || new Set()).size;
  const statusIcon = state === 'completed' ? '✓' : state === 'locked' ? '🔒' : state === 'active' ? '▶' : '○';

  const dots = chal.tasks.map((_, i) => {
    let cls = '';
    if (S.tasksDone[chal.id]?.has(i)) cls = 'done';
    else if (i === doneTasks && state !== 'locked') cls = 'active';
    return `<div class="task-dot ${cls}"></div>`;
  }).join('');

  return `
  <div class="chal-card ${state}" id="card-${chal.id}" data-id="${chal.id}">
    <div class="chal-status">${statusIcon}</div>
    <div class="chal-info">
      <div class="chal-card-name">${chal.icon} ${esc(chal.name)}</div>
      <div class="chal-card-meta">
        <span class="ctag ctag-cat">${esc(chal.diff.toUpperCase())}</span>
        <span class="ctag ctag-${chal.diff}">${esc(chal.diff)}</span>
        <span style="font-family:var(--mono);font-size:.56rem;color:var(--muted)">${doneTasks}/${taskCount} tasks</span>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
      <div class="chal-xp">+${chal.xp} XP</div>
      <div class="task-dots">${dots}</div>
    </div>
  </div>`;
}

function getChalState(id) {
  if (S.completed.has(id)) return 'completed';
  if (S.unlocked.has(id)) {
    if (S.activeChalId === id) return 'active';
    return 'unlocked';
  }
  return 'locked';
}

// ═══════════════════════════════════════════════════════════════
//  CARD CLICK → OPEN CHALLENGE
// ═══════════════════════════════════════════════════════════════
function attachCardListeners() {
  document.querySelectorAll('.chal-card:not(.locked)').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      openChallenge(id);
    });
  });
}

function openChallenge(id) {
  S.activeChalId = id;
  const chal = CHALLENGE_MAP[id];
  if (!chal) return;

  // Update card states
  document.querySelectorAll('.chal-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`card-${id}`);
  if (card && !card.classList.contains('completed')) card.classList.add('active');

  // Build panel
  const panel = document.getElementById('panelActive');
  const done = S.tasksDone[id] || new Set();
  const totalDone = done.size;
  const pct = Math.round((totalDone / chal.tasks.length) * 100);

  panel.innerHTML = `
    <div class="panel-header">
      <div class="panel-top-row">
        <div class="panel-icon">${chal.icon}</div>
        <div style="flex:1;min-width:0">
          <div class="panel-title">${esc(chal.name)}</div>
          <div class="panel-tags">
            <span class="ctag ctag-cat">${esc(chal.diff.toUpperCase())}</span>
            <span class="ctag ctag-${chal.diff}">${esc(chal.diff)}</span>
            <span class="ctag" style="color:var(--yellow);border-color:rgba(255,196,0,.2);background:rgba(255,196,0,.05)">+${chal.xp} XP</span>
            ${S.completed.has(id) ? '<span class="ctag" style="color:var(--green);border-color:rgba(5,245,140,.25)">✓ DONE</span>' : ''}
          </div>
        </div>
      </div>
      <p class="panel-desc">${esc(chal.desc)}</p>
      <div class="panel-prog-wrap">
        <div class="panel-prog-bar">
          <div class="panel-prog-fill" style="width:${pct}%"></div>
        </div>
        <span class="panel-prog-text">${totalDone}/${chal.tasks.length} tasks</span>
      </div>
    </div>
    <div class="tasks-wrap" id="tasksWrap">
      ${chal.tasks.map((t, i) => buildTaskItem(chal, t, i, done)).join('')}
    </div>
    ${S.completed.has(id) ? buildCompleteBanner(chal) : ''}
  `;

  document.getElementById('panelEmpty').style.display = 'none';
  panel.style.display = 'block';

  attachTaskListeners(chal, done);
}

// ── TASK ITEM ──
function buildTaskItem(chal, task, idx, done) {
  const isDone   = done.has(idx);
  const isActive = !isDone && [...done].every((d) => d < idx) && idx === [...done].length;
  const isLocked = !isDone && !isActive;

  let stateClass = 'task-locked';
  if (isDone)   stateClass = 'task-done';
  else if (isActive) stateClass = 'task-active';

  const badgeContent = isDone ? '✓' : idx + 1;

  return `
  <div class="task-item ${stateClass}${!isLocked ? ' open' : ''}" id="ti-${chal.id}-${idx}" data-idx="${idx}">
    <div class="task-head" data-toggle="${idx}">
      <div class="task-badge">${badgeContent}</div>
      <div class="task-q">${esc(task.q)}</div>
      <div class="task-pts">+${task.pts || 0} XP</div>
      <div class="task-chevron">▶</div>
    </div>
    <div class="task-body">
      ${task.context ? `<div class="task-context">${esc(task.context)}</div>` : ''}
      <div class="hint-toggle" data-hint="${idx}">💡 Show hint</div>
      <div class="hint-box" id="hint-${chal.id}-${idx}">${esc(task.hint)}</div>
      ${isDone
        ? `<div class="task-done-msg">✓ Correct! Answer: <strong style="color:var(--green);font-family:var(--mono)">${esc(task.answer)}</strong></div>`
        : `<div class="answer-row">
            <input class="answer-input" id="ans-${chal.id}-${idx}"
              type="text" placeholder="Type your answer..."
              data-chalid="${chal.id}" data-idx="${idx}"
              autocomplete="off" spellcheck="false" />
            <button class="submit-btn" data-chalid="${chal.id}" data-idx="${idx}">CHECK</button>
           </div>
           <div class="task-feedback" id="fb-${chal.id}-${idx}"></div>`
      }
    </div>
  </div>`;
}

// Calculate task XP from parent challenge
function getTaskXP(chal) {
  return Math.round(chal.xp / chal.tasks.length);
}

// ── ATTACH TASK LISTENERS ──
function attachTaskListeners(chal, done) {
  // Toggle expand
  document.querySelectorAll('.task-head[data-toggle]').forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.task-item');
      if (!item.classList.contains('task-locked')) {
        item.classList.toggle('open');
      }
    });
  });

  // Hints
  document.querySelectorAll('.hint-toggle[data-hint]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const idx = btn.dataset.hint;
      const box = document.getElementById(`hint-${chal.id}-${idx}`);
      if (box) box.classList.toggle('show');
    });
  });

  // Submit buttons
  document.querySelectorAll('.submit-btn[data-chalid]').forEach(btn => {
    btn.addEventListener('click', () => checkAnswer(chal, parseInt(btn.dataset.idx)));
  });

  // Enter key on inputs
  document.querySelectorAll('.answer-input[data-chalid]').forEach(inp => {
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkAnswer(chal, parseInt(inp.dataset.idx));
    });
    // Focus first active task input
    const idx = parseInt(inp.dataset.idx);
    if (!done.has(idx)) {
      setTimeout(() => inp.focus(), 100);
    }
  });
}

// ═══════════════════════════════════════════════════════════════
//  CHECK ANSWER
// ═══════════════════════════════════════════════════════════════
function checkAnswer(chal, taskIdx) {
  const task = chal.tasks[taskIdx];
  const inp  = document.getElementById(`ans-${chal.id}-${taskIdx}`);
  const fb   = document.getElementById(`fb-${chal.id}-${taskIdx}`);
  if (!inp) return;

  const val = inp.value.trim();
  const norm = s => s.toLowerCase().replace(/\s+/g, ' ').replace(/['"]/g, '').trim();

  const correct = norm(val) === norm(task.answer) ||
    (task.alts || []).some(a => norm(val) === norm(a));

  if (correct) {
    inp.classList.add('correct');
    inp.disabled = true;
    fb.className = 'task-feedback ok';
    fb.textContent = `✓ Correct! +${getTaskXP(chal)} XP`;

    if (!S.tasksDone[chal.id]) S.tasksDone[chal.id] = new Set();
    S.tasksDone[chal.id].add(taskIdx);

    // Award XP
    const earnedXP = getTaskXP(chal);
    S.xp += earnedXP;
    animXP(earnedXP);

    // Check if challenge complete
    const allDone = S.tasksDone[chal.id].size === chal.tasks.length;
    if (allDone && !S.completed.has(chal.id)) {
      S.completed.add(chal.id);
      S.streak++;
      // Process unlocks
      const newlyUnlocked = [];
      (chal.unlocks || []).forEach(uid => {
        if (!S.unlocked.has(uid)) {
          S.unlocked.add(uid);
          const unlockChal = CHALLENGE_MAP[uid];
          if (unlockChal) newlyUnlocked.push(unlockChal);
        }
      });

      saveState();
      updateHero();
      updateRank();
      renderPath();
      // Re-open same challenge to show complete banner
      setTimeout(() => {
        openChallenge(chal.id);
        if (newlyUnlocked.length > 0) {
          setTimeout(() => showUnlockAnimation(newlyUnlocked, chal.xp), 600);
        }
      }, 400);
    } else {
      // Just update this task
      updateTaskItem(chal, taskIdx);
      updatePanelProgress(chal);
      unlockNextTask(chal, taskIdx + 1);
      saveState();
      updateHero();
    }

  } else {
    inp.classList.add('wrong');
    fb.className = 'task-feedback err';
    fb.textContent = `✗ Not quite. Check spacing and capitalization.`;
    setTimeout(() => inp.classList.remove('wrong'), 400);
  }
}

// Update a single task item in-place after correct answer
function updateTaskItem(chal, taskIdx) {
  const item = document.getElementById(`ti-${chal.id}-${taskIdx}`);
  if (!item) return;
  const task = chal.tasks[taskIdx];
  item.classList.remove('task-active');
  item.classList.add('task-done');
  const badge = item.querySelector('.task-badge');
  if (badge) badge.textContent = '✓';
  // Replace answer row with done message
  const body = item.querySelector('.task-body');
  if (body) {
    const row = body.querySelector('.answer-row');
    const fb  = body.querySelector('.task-feedback');
    if (row) row.remove();
    if (fb) fb.remove();
    const doneMsgEl = document.createElement('div');
    doneMsgEl.className = 'task-done-msg';
    doneMsgEl.innerHTML = `✓ Correct! Answer: <strong style="color:var(--green);font-family:var(--mono)">${esc(task.answer)}</strong>`;
    body.appendChild(doneMsgEl);
  }
}

// Unlock next task
function unlockNextTask(chal, nextIdx) {
  if (nextIdx >= chal.tasks.length) return;
  const next = document.getElementById(`ti-${chal.id}-${nextIdx}`);
  if (!next) return;
  next.classList.remove('task-locked');
  next.classList.add('task-active', 'open');
  const badge = next.querySelector('.task-badge');
  if (badge) {
    badge.style.borderColor = 'var(--cyan)';
    badge.style.color = 'var(--cyan)';
    badge.style.background = 'rgba(0,229,255,.1)';
  }
  // Focus input
  const inp = next.querySelector('.answer-input');
  if (inp) setTimeout(() => inp.focus(), 100);
}

function updatePanelProgress(chal) {
  const done = (S.tasksDone[chal.id] || new Set()).size;
  const pct  = Math.round((done / chal.tasks.length) * 100);
  const fill = document.querySelector('.panel-prog-fill');
  const text = document.querySelector('.panel-prog-text');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = `${done}/${chal.tasks.length} tasks`;
  // Update dots in card
  const dots = document.querySelectorAll(`#card-${chal.id} .task-dot`);
  dots.forEach((dot, i) => {
    dot.className = 'task-dot' + (i < done ? ' done' : i === done ? ' active' : '');
  });
}

// ── COMPLETE BANNER ──
function buildCompleteBanner(chal) {
  const nextUnlocked = (chal.unlocks || [])
    .map(id => CHALLENGE_MAP[id])
    .filter(Boolean);
  return `
  <div class="challenge-complete-banner">
    <span class="ccb-icon">🎉</span>
    <div class="ccb-title">CHALLENGE COMPLETE!</div>
    <div class="ccb-sub">
      You earned <strong style="color:var(--yellow)">${chal.xp} XP</strong>
      ${nextUnlocked.length ? `— Unlocked: ${nextUnlocked.map(c => `<strong>${c.icon} ${c.name}</strong>`).join(', ')}` : ' — You\'re on a roll!'}
    </div>
    ${nextUnlocked.length
      ? `<button class="next-btn" onclick="openChallenge('${nextUnlocked[0].id}')">NEXT: ${nextUnlocked[0].icon} ${esc(nextUnlocked[0].name)} →</button>`
      : '<button class="next-btn" onclick="showPanelEmpty()">Browse More Challenges →</button>'
    }
  </div>`;
}

// ═══════════════════════════════════════════════════════════════
//  UNLOCK ANIMATION
// ═══════════════════════════════════════════════════════════════
let unlockQueue = [];

function showUnlockAnimation(newChallenges, bonusXP) {
  unlockQueue = [...newChallenges];
  showNextUnlock();
}

function showNextUnlock() {
  if (unlockQueue.length === 0) return;
  const chal = unlockQueue.shift();
  const overlay = document.getElementById('unlockOverlay');
  document.getElementById('unlockIcon').textContent = chal.icon;
  document.getElementById('unlockName').textContent = chal.name;
  document.getElementById('unlockXP').textContent   = `+${chal.xp} XP available`;
  overlay.style.display = 'flex';
  // Animate burst
  const burst = document.getElementById('unlockBurst');
  burst.style.animation = 'none';
  void burst.offsetWidth;
  burst.style.animation = '';
}

window.closeUnlock = function () {
  document.getElementById('unlockOverlay').style.display = 'none';
  if (unlockQueue.length > 0) {
    setTimeout(showNextUnlock, 300);
  }
};

// ═══════════════════════════════════════════════════════════════
//  HERO & RANK
// ═══════════════════════════════════════════════════════════════
function updateHero() {
  const total   = ALL_CHALLENGES.length;
  const done    = S.completed.size;
  const pct     = total ? Math.round((done / total) * 100) : 0;

  document.getElementById('completedCount').textContent = done;
  document.getElementById('totalCount').textContent     = total;
  document.getElementById('streakCount').textContent    = S.streak;
  document.getElementById('heroBarFill').style.width    = pct + '%';
  document.getElementById('heroBarText').textContent    = pct + '%';
  document.getElementById('totalXP').textContent        = S.xp;
}

function updateRank() {
  const rank = [...RANKS].reverse().find(r => S.xp >= r.min) || RANKS[0];
  document.getElementById('rankIcon').textContent = rank.icon;
  document.getElementById('rankName').textContent = rank.name;
}

// XP animation
function animXP(amount) {
  const el = document.getElementById('totalXP');
  el.style.transform = 'scale(1.3)';
  el.style.color = 'var(--green)';
  el.textContent = S.xp;
  setTimeout(() => {
    el.style.transform = '';
    el.style.color = '';
  }, 400);
}

// ═══════════════════════════════════════════════════════════════
//  PANEL UTILS
// ═══════════════════════════════════════════════════════════════
function showPanelEmpty() {
  S.activeChalId = null;
  document.getElementById('panelEmpty').style.display = 'flex';
  document.getElementById('panelActive').style.display = 'none';
  document.querySelectorAll('.chal-card').forEach(c => c.classList.remove('active'));
}

// ═══════════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════════
let toastT;
function showToast(msg, type = 'ok') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.borderColor = type === 'error' ? 'rgba(255,51,77,.3)' : 'rgba(5,245,140,.3)';
  el.style.color = type === 'error' ? 'var(--red)' : 'var(--green)';
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 2000);
}

// ═══════════════════════════════════════════════════════════════
//  GLOBAL EVENTS
// ═══════════════════════════════════════════════════════════════
function bindGlobal() {
  // Reset button
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('Reset ALL progress? This cannot be undone.')) {
      resetState();
    }
  });
}

// ═══════════════════════════════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════════════════════════════
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
