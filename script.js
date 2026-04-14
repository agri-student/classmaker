// ============================================================
// 状態
// ============================================================
let students = [];   // {no, name, gender, absent}
let lastResult = null;
 
const STORAGE_KEY = 'group_maker_history_v1';
 
// ============================================================
// タブ切り替え
// ============================================================
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
    if (tab.dataset.tab === 'history') renderHistoryTab();
  });
});
 
// スライダーラベル
document.getElementById('historyDepth').addEventListener('input', e => {
  document.getElementById('historyDepthLabel').textContent = e.target.value;
});
document.getElementById('trials').addEventListener('input', e => {
  document.getElementById('trialsLabel').textContent = e.target.value;
});
 
// 分け方モード切替
document.getElementById('divideMode').addEventListener('change', e => {
  const mode = e.target.value;
  document.getElementById('simpleValueField').style.display = mode === 'composition' ? 'none' : 'block';
  document.getElementById('compositionField').style.display = mode === 'composition' ? 'block' : 'none';
  updateCompositionInfo();
});
 
// 構成プレビュー
function updateCompositionInfo() {
  const text = document.getElementById('composition').value;
  const sizes = parseComposition(text);
  const info = document.getElementById('compositionInfo');
  const present = students.filter(s => !s.absent).length;
  if (!sizes) {
    info.textContent = '書き方が不正です';
    info.style.color = 'var(--danger)';
    return;
  }
  const total = sizes.reduce((a, b) => a + b, 0);
  const match = total === present;
  info.innerHTML = `合計：<b>${total}名</b> / 出席${present}名 ${match ? '✓' : (present ? '⚠ 不一致' : '')}`;
  info.style.color = match || !present ? 'var(--text-dim)' : 'var(--warn)';
}
document.getElementById('composition').addEventListener('input', updateCompositionInfo);
 
// 自動提案：出席者数を見て、近い人数の構成を提案
document.getElementById('autoCompose').addEventListener('click', () => {
  const present = students.filter(s => !s.absent).length;
  if (present === 0) { alert('先に名簿を読み込んでください'); return; }
  // 1班あたり何人が良いかを聞く感覚で、4〜6人を狙う
  // ターゲット人数を5として、5と6/4を組み合わせて出席者数ぴったりにする
  const target = 5;
  // 班数の候補を探す
  let best = null;
  for (let n = Math.max(2, Math.floor(present / 7)); n <= Math.ceil(present / 3); n++) {
    const base = Math.floor(present / n);
    const extra = present % n;
    // base人の班が(n-extra)個、(base+1)人の班がextra個
    const sizes = [];
    for (let i = 0; i < extra; i++) sizes.push(base + 1);
    for (let i = 0; i < n - extra; i++) sizes.push(base);
    if (sizes.every(s => s >= 3 && s <= 7)) {
      const diff = Math.abs(base - target) + Math.abs((base+1) - target);
      if (!best || diff < best.diff) best = { sizes, diff, n };
    }
  }
  if (!best) { alert('適切な構成が見つかりません'); return; }
  // sizes配列を「人数x班数」形式に圧縮
  const counts = {};
  for (const s of best.sizes) counts[s] = (counts[s] || 0) + 1;
  const str = Object.keys(counts).sort((a,b) => b-a).map(k => `${k}x${counts[k]}`).join(',');
  document.getElementById('composition').value = str;
  updateCompositionInfo();
});
 
// ============================================================
// 名簿読み込み
// ============================================================
document.getElementById('csvFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => parseCSV(ev.target.result);
  reader.readAsText(file, 'UTF-8');
});
 
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/).filter(l => l.trim());
  students = [];
  let startIdx = 0;
  // ヘッダー行を判定（数字で始まらなければヘッダー）
  if (lines.length && !/^\d/.test(lines[0])) startIdx = 1;
  for (let i = startIdx; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim());
    if (cols.length < 2) continue;
    const no = parseInt(cols[0]);
    const name = cols[1];
    let gender = (cols[2] || '').toUpperCase();
    if (gender === '男') gender = 'M';
    else if (gender === '女') gender = 'F';
    if (!['M', 'F'].includes(gender)) gender = '';
    if (!isNaN(no) && name) {
      students.push({ no, name, gender, absent: false });
    }
  }
  renderStudentList();
}
 
document.getElementById('loadSample').addEventListener('click', () => {
  students = [];
  const names = ['佐藤健','鈴木翔','高橋蓮','田中陸','伊藤蒼','渡辺颯','山本樹','中村陽','小林湊','加藤新',
                 '吉田大','山田悠','佐々木律','山口柊','松本朔','井上奏','木村結','林湊斗','清水湊太','山崎悠真',
                 '岡田真央','後藤美咲','長谷川凛','石川桜','森花音','池田結愛','橋本葵','阿部芽依','石田愛梨','小川美月',
                 '前田咲良','藤田心春','岡本陽菜','三浦莉子','藤井琴音','岡崎凪','西村紬','福田結月','太田柚希','金子杏'];
  for (let i = 0; i < 40; i++) {
    students.push({ no: i+1, name: names[i], gender: i < 20 ? 'M' : 'F', absent: false });
  }
  renderStudentList();
});
 
document.getElementById('clearList').addEventListener('click', () => {
  students = [];
  renderStudentList();
});
 
function renderStudentList() {
  const list = document.getElementById('studentList');
  if (students.length === 0) {
    list.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-dim);font-size:13px">CSVを読み込むか、サンプルを読込してください</div>';
    document.getElementById('presentCount').textContent = '';
    return;
  }
  list.innerHTML = students.map((s, idx) => `
    <div class="student-row ${s.absent ? 'absent' : ''}">
      <input type="checkbox" ${s.absent ? '' : 'checked'} data-idx="${idx}">
      <span style="color:var(--text-dim);width:30px">${s.no}</span>
      <span>${s.name}</span>
      ${s.gender ? `<span class="gender-tag ${s.gender}">${s.gender === 'M' ? '男' : '女'}</span>` : ''}
    </div>
  `).join('');
  list.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', e => {
      students[parseInt(e.target.dataset.idx)].absent = !e.target.checked;
      updatePresentCount();
      renderStudentList();
    });
  });
  updatePresentCount();
}
 
function updatePresentCount() {
  const present = students.filter(s => !s.absent).length;
  document.getElementById('presentCount').textContent = `（出席${present} / 全${students.length}名）`;
  if (typeof updateCompositionInfo === 'function') updateCompositionInfo();
}
 
// ============================================================
// 履歴管理（localStorage）
// ============================================================
function loadHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveHistoryEntry(groups) {
  const history = loadHistory();
  history.push({
    date: new Date().toISOString(),
    groups: groups.map(g => g.map(m => m.no))
  });
  // 最大20件まで保持
  if (history.length > 20) history.shift();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}
function clearAllHistory() {
  localStorage.removeItem(STORAGE_KEY);
  renderHistoryTab();
}
 
document.getElementById('clearHistory').addEventListener('click', () => {
  if (confirm('履歴を全て削除します。よろしいですか？')) clearAllHistory();
});
 
function renderHistoryTab() {
  const history = loadHistory();
  const info = document.getElementById('historyInfo');
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    info.textContent = '履歴なし';
    list.innerHTML = '';
    return;
  }
  info.innerHTML = `保存件数：<b>${history.length}</b>件 / 直近 ${Math.min(history.length, parseInt(document.getElementById('historyDepth').value))}件を回避対象`;
  list.innerHTML = history.slice().reverse().map((h, i) => {
    const d = new Date(h.date);
    const ds = `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
    return `<div class="stat-line"><span class="label">${ds}</span><span class="value">${h.groups.length}班</span></div>`;
  }).join('');
}
 
// 過去ペアの集計（最近N件）
function buildPastPairCounts(depth) {
  const history = loadHistory().slice(-depth);
  const counts = new Map();
  for (const entry of history) {
    for (const group of entry.groups) {
      for (let i = 0; i < group.length; i++) {
        for (let j = i+1; j < group.length; j++) {
          const key = group[i] < group[j] ? `${group[i]}-${group[j]}` : `${group[j]}-${group[i]}`;
          counts.set(key, (counts.get(key) || 0) + 1);
        }
      }
    }
  }
  return counts;
}
 
// ============================================================
// 班分けロジック
// ============================================================
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
 
function makeGroupsOnce(present, groupSizes, options) {
  // groupSizes: 各班の目標人数の配列 例: [6,6,6,6,5,5,5,5]
  const groupCount = groupSizes.length;
  const groups = Array.from({length: groupCount}, () => []);
  const used = new Set();
 
  // 固定配置を先に処理
  for (const [no, gIdx] of options.fixed) {
    const s = present.find(p => p.no === no);
    if (s && gIdx >= 0 && gIdx < groupCount) {
      groups[gIdx].push(s);
      used.add(s.no);
    }
  }
 
  // 「最も空きが多い班」に優先的に入れる（目標人数 - 現在人数）
  const pickGroup = () => {
    const sorted = groups.map((g, i) => ({g, i, slack: groupSizes[i] - g.length}))
      .filter(x => x.slack > 0)
      .sort((a, b) => b.slack - a.slack);
    return sorted[0]?.g || groups[0];
  };
 
  let remaining = present.filter(p => !used.has(p.no));
 
  if (options.balanceGender) {
    const males = shuffle(remaining.filter(s => s.gender === 'M'));
    const females = shuffle(remaining.filter(s => s.gender === 'F'));
    const others = shuffle(remaining.filter(s => !s.gender));
    const distribute = (arr) => { for (const s of arr) pickGroup().push(s); };
    distribute(males);
    distribute(females);
    distribute(others);
  } else {
    remaining = shuffle(remaining);
    for (const s of remaining) pickGroup().push(s);
  }
  return groups;
}
 
function scoreGroups(groups, groupSizes, options) {
  let score = 0;
 
  // 過去ペア重複ペナルティ
  for (const group of groups) {
    for (let i = 0; i < group.length; i++) {
      for (let j = i+1; j < group.length; j++) {
        const a = group[i].no, b = group[j].no;
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        const cnt = options.pastPairs.get(key) || 0;
        score += cnt * 100;
      }
    }
  }
 
  // 禁止ペアのペナルティ
  for (const group of groups) {
    const nos = new Set(group.map(m => m.no));
    for (const [a, b] of options.forbid) {
      if (nos.has(a) && nos.has(b)) score += 100000;
    }
  }
 
  // 目標人数との差ペナルティ
  for (let i = 0; i < groups.length; i++) {
    score += Math.abs(groups[i].length - groupSizes[i]) * 200;
  }
 
  // 男女バランスペナルティ
  if (options.balanceGender) {
    for (const g of groups) {
      const m = g.filter(s => s.gender === 'M').length;
      const f = g.filter(s => s.gender === 'F').length;
      score += Math.abs(m - f) * 5;
    }
  }
 
  return score;
}
 
function makeBestGroups(present, groupSizes, options) {
  let best = null;
  let bestScore = Infinity;
  for (let i = 0; i < options.trials; i++) {
    const g = makeGroupsOnce(present, groupSizes, options);
    const s = scoreGroups(g, groupSizes, options);
    if (s < bestScore) {
      bestScore = s;
      best = g;
      if (s === 0) break;
    }
  }
  return { groups: best, score: bestScore };
}
 
// ============================================================
// 抽選アニメーション
// ============================================================
function playLotterySound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const playBeep = (freq, when, dur=0.05) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'square';
      gain.gain.setValueAtTime(0.1, ctx.currentTime + when);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + dur);
      osc.start(ctx.currentTime + when);
      osc.stop(ctx.currentTime + when + dur);
    };
    for (let i = 0; i < 12; i++) playBeep(400 + i * 30, i * 0.1);
    playBeep(800, 1.3, 0.3);
    playBeep(1000, 1.5, 0.4);
  } catch(e) {}
}
 
async function runLotteryAnimation(present) {
  const overlay = document.getElementById('lotteryOverlay');
  const text = document.getElementById('lotteryText');
  overlay.classList.add('active');
  playLotterySound();
  const start = Date.now();
  while (Date.now() - start < 1800) {
    text.textContent = present[Math.floor(Math.random() * present.length)].name;
    await new Promise(r => setTimeout(r, 80));
  }
  overlay.classList.remove('active');
}
 
// ============================================================
// 実行
// ============================================================
document.getElementById('runBtn').addEventListener('click', async () => {
  const present = students.filter(s => !s.absent);
  if (present.length < 2) {
    alert('出席者が少なすぎます');
    return;
  }
  const mode = document.getElementById('divideMode').value;
  let groupSizes;
 
  if (mode === 'groupCount') {
    const n = parseInt(document.getElementById('divideValue').value);
    if (n < 1 || n > present.length) { alert('班の数が不正です'); return; }
    // 出席者数を均等に近く割る（例: 30人を4班 → 8,8,7,7）
    const base = Math.floor(present.length / n);
    const extra = present.length % n;
    groupSizes = Array.from({length: n}, (_, i) => base + (i < extra ? 1 : 0));
  } else if (mode === 'memberCount') {
    const n = parseInt(document.getElementById('divideValue').value);
    if (n < 1) { alert('人数が不正です'); return; }
    const groupCount = Math.ceil(present.length / n);
    const base = Math.floor(present.length / groupCount);
    const extra = present.length % groupCount;
    groupSizes = Array.from({length: groupCount}, (_, i) => base + (i < extra ? 1 : 0));
  } else {
    // composition
    groupSizes = parseComposition(document.getElementById('composition').value);
    if (!groupSizes || groupSizes.length === 0) {
      alert('構成の書き方が不正です。例: 6x4,5x4'); return;
    }
    const total = groupSizes.reduce((a, b) => a + b, 0);
    if (total !== present.length) {
      if (!confirm(`構成の合計(${total}名)と出席者数(${present.length}名)が一致しません。続行しますか？`)) return;
    }
  }
 
  // 大きい班順に並べる（見た目を整える）
  groupSizes.sort((a, b) => b - a);
 
  const options = {
    balanceGender: document.getElementById('balanceGender').checked,
    trials: parseInt(document.getElementById('trials').value),
    pastPairs: document.getElementById('avoidHistory').checked
      ? buildPastPairCounts(parseInt(document.getElementById('historyDepth').value))
      : new Map(),
    forbid: parseForbidPairs(),
    fixed: parseFixedAssign(),
  };
 
  await runLotteryAnimation(present);
 
  const { groups, score } = makeBestGroups(present, groupSizes, options);
 
  // 役割割り当て
  if (document.getElementById('assignRoles').checked) {
    const roles = ['班長', '記録', '発表', 'タイム'];
    for (const g of groups) {
      const shuffled = shuffle(g);
      shuffled.forEach((m, i) => {
        if (i < roles.length) m.role = roles[i];
        else m.role = null;
      });
    }
  } else {
    for (const g of groups) for (const m of g) m.role = null;
  }
 
  lastResult = { groups, score, options };
  renderResult(groups, score, options);
});
 
function parseComposition(text) {
  // 例: "6x4,5x4" → [6,6,6,6,5,5,5,5]
  // 全角×、＊、*、xにも対応
  const result = [];
  const parts = text.split(/[,、]/);
  for (const part of parts) {
    const m = part.trim().match(/^(\d+)\s*[x×*＊]\s*(\d+)$/);
    if (!m) {
      // 単独の数字なら1班
      const single = part.trim().match(/^(\d+)$/);
      if (single) { result.push(parseInt(single[1])); continue; }
      return null;
    }
    const size = parseInt(m[1]);
    const count = parseInt(m[2]);
    for (let i = 0; i < count; i++) result.push(size);
  }
  return result;
}
 
function parseForbidPairs() {
  const text = document.getElementById('forbidPairs').value.trim();
  if (!text) return [];
  return text.split('\n').map(line => {
    const parts = line.split(',').map(p => parseInt(p.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) return parts;
    return null;
  }).filter(Boolean);
}
function parseFixedAssign() {
  const text = document.getElementById('fixedAssign').value.trim();
  if (!text) return [];
  return text.split('\n').map(line => {
    const m = line.match(/(\d+)\s*[:：]\s*(\d+)/);
    if (m) return [parseInt(m[1]), parseInt(m[2]) - 1]; // 1始まり→0始まり
    return null;
  }).filter(Boolean);
}
 
// ============================================================
// 結果表示
// ============================================================
function renderResult(groups, score, options) {
  const area = document.getElementById('resultArea');
  document.getElementById('resultToolbar').style.display = 'flex';
 
  const totalPairs = groups.reduce((sum, g) => sum + g.length * (g.length - 1) / 2, 0);
  const repeatPairs = countRepeatPairs(groups, options.pastPairs);
 
  const statsHtml = `
    <div class="history-info">
      <div class="stat-line"><span class="label">最適化スコア</span><span class="value">${score}</span></div>
      <div class="stat-line"><span class="label">過去と重複するペア</span><span class="value">${repeatPairs} / ${totalPairs}</span></div>
    </div>
  `;
 
  const groupsHtml = groups.map((g, i) => {
    const males = g.filter(s => s.gender === 'M').length;
    const females = g.filter(s => s.gender === 'F').length;
    const sortedMembers = g.slice().sort((a, b) => a.no - b.no);
    return `
      <div class="group-card" style="animation-delay:${i * 0.08}s">
        <h3>
          第${i+1}班
          <span class="count">${g.length}名${males || females ? ` / 男${males} 女${females}` : ''}</span>
        </h3>
        ${sortedMembers.map(m => `
          <div class="member">
            <span class="num">${m.no}</span>
            <span>${m.name}</span>
            ${m.role ? `<span class="role">${m.role}</span>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }).join('');
 
  area.innerHTML = statsHtml + '<div class="groups-grid">' + groupsHtml + '</div>';
}
 
function countRepeatPairs(groups, pastPairs) {
  let n = 0;
  for (const g of groups) {
    for (let i = 0; i < g.length; i++) {
      for (let j = i+1; j < g.length; j++) {
        const a = g[i].no, b = g[j].no;
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (pastPairs.has(key)) n++;
      }
    }
  }
  return n;
}
 
// ============================================================
// ツールバー
// ============================================================
document.getElementById('saveHistoryBtn').addEventListener('click', () => {
  if (!lastResult) return;
  saveHistoryEntry(lastResult.groups);
  alert('履歴に保存しました');
});
 
document.getElementById('reshuffleBtn').addEventListener('click', () => {
  document.getElementById('runBtn').click();
});
 
document.getElementById('exportCsv').addEventListener('click', () => {
  if (!lastResult) return;
  let csv = '\uFEFF班,番号,氏名,性別,役割\n';
  lastResult.groups.forEach((g, i) => {
    g.slice().sort((a,b) => a.no - b.no).forEach(m => {
      csv += `${i+1},${m.no},${m.name},${m.gender||''},${m.role||''}\n`;
    });
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `班分け結果_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
});
 
document.getElementById('printBtn').addEventListener('click', () => window.print());
 
// 初期化
renderHistoryTab();
