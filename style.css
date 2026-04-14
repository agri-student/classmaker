  :root {
    --bg: #0f1419;
    --panel: #1a2332;
    --panel-light: #243447;
    --accent: #4ade80;
    --accent-dim: #22c55e;
    --warn: #fbbf24;
    --danger: #f87171;
    --text: #e5e7eb;
    --text-dim: #94a3b8;
    --border: #334155;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Hiragino Sans", "Yu Gothic", "Meiryo", sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
  }
  header {
    background: linear-gradient(135deg, #1e293b, #0f172a);
    padding: 20px 30px;
    border-bottom: 2px solid var(--accent);
  }
  h1 { margin: 0; font-size: 24px; }
  h1 .accent { color: var(--accent); }
  .subtitle { font-size: 13px; color: var(--text-dim); margin-top: 4px; }
 
  .container {
    display: grid;
    grid-template-columns: 360px 1fr;
    gap: 20px;
    padding: 20px;
    max-width: 1600px;
    margin: 0 auto;
  }
  @media (max-width: 900px) {
    .container { grid-template-columns: 1fr; }
  }
 
  .panel {
    background: var(--panel);
    border-radius: 12px;
    padding: 20px;
    border: 1px solid var(--border);
  }
  .panel h2 {
    margin: 0 0 14px;
    font-size: 15px;
    color: var(--accent);
    border-bottom: 1px solid var(--border);
    padding-bottom: 8px;
    letter-spacing: 0.5px;
  }
  .field { margin-bottom: 14px; }
  .field label {
    display: block;
    font-size: 12px;
    color: var(--text-dim);
    margin-bottom: 4px;
  }
  input[type="text"], input[type="number"], select, textarea {
    width: 100%;
    padding: 8px 10px;
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-size: 14px;
    font-family: inherit;
  }
  input[type="file"] {
    width: 100%;
    color: var(--text-dim);
    font-size: 12px;
  }
  textarea { resize: vertical; min-height: 60px; }
  button {
    background: var(--accent);
    color: #0f172a;
    border: none;
    padding: 10px 16px;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.15s;
    font-family: inherit;
  }
  button:hover { background: var(--accent-dim); transform: translateY(-1px); }
  button:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
  button.secondary {
    background: var(--panel-light);
    color: var(--text);
    border: 1px solid var(--border);
  }
  button.secondary:hover { background: var(--border); }
  button.danger { background: var(--danger); color: #fff; }
  button.big {
    width: 100%;
    padding: 14px;
    font-size: 16px;
    margin-top: 8px;
  }
  .row { display: flex; gap: 8px; }
  .row > * { flex: 1; }
 
  /* 生徒リスト */
  .student-list {
    max-height: 280px;
    overflow-y: auto;
    background: var(--panel-light);
    border-radius: 6px;
    padding: 6px;
  }
  .student-row {
    display: flex;
    align-items: center;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 13px;
  }
  .student-row:hover { background: rgba(255,255,255,0.04); }
  .student-row input[type="checkbox"] { margin-right: 8px; }
  .student-row.absent { opacity: 0.4; text-decoration: line-through; }
  .gender-tag {
    margin-left: auto;
    padding: 1px 6px;
    border-radius: 3px;
    font-size: 10px;
    font-weight: bold;
  }
  .gender-tag.M { background: #1e3a5f; color: #93c5fd; }
  .gender-tag.F { background: #5f1e3a; color: #f9a8d4; }
 
  /* 結果表示エリア */
  .result-area { min-height: 400px; }
  .result-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 400px;
    color: var(--text-dim);
    text-align: center;
  }
  .result-empty .icon { font-size: 48px; margin-bottom: 12px; opacity: 0.4; }
 
  .groups-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }
  .group-card {
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 14px;
    animation: fadeInUp 0.5s ease both;
  }
  .group-card h3 {
    margin: 0 0 10px;
    font-size: 14px;
    color: var(--accent);
    display: flex;
    justify-content: space-between;
    border-bottom: 1px dashed var(--border);
    padding-bottom: 6px;
  }
  .group-card .count { color: var(--text-dim); font-size: 11px; font-weight: normal; }
  .member {
    display: flex;
    align-items: center;
    padding: 4px 0;
    font-size: 13px;
  }
  .member .num {
    display: inline-block;
    width: 24px;
    color: var(--text-dim);
    font-size: 11px;
  }
  .member .role {
    margin-left: auto;
    font-size: 10px;
    padding: 1px 6px;
    border-radius: 3px;
    background: rgba(74, 222, 128, 0.15);
    color: var(--accent);
  }
 
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
 
  /* 抽選アニメーション */
  .lottery-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15, 20, 25, 0.95);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }
  .lottery-overlay.active { display: flex; }
  .lottery-content {
    text-align: center;
  }
  .lottery-text {
    font-size: 64px;
    font-weight: bold;
    color: var(--accent);
    text-shadow: 0 0 30px rgba(74, 222, 128, 0.6);
    animation: pulse 0.6s ease infinite alternate;
    min-height: 80px;
  }
  .lottery-label {
    color: var(--text-dim);
    margin-top: 16px;
    letter-spacing: 4px;
  }
  @keyframes pulse {
    from { transform: scale(1); }
    to { transform: scale(1.05); }
  }
 
  /* 履歴・統計 */
  .history-info {
    font-size: 12px;
    color: var(--text-dim);
    background: var(--panel-light);
    padding: 8px 10px;
    border-radius: 6px;
    margin-bottom: 10px;
  }
  .stat-line {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    padding: 2px 0;
  }
  .stat-line .label { color: var(--text-dim); }
  .stat-line .value { color: var(--accent); font-weight: bold; }
 
  /* タブ */
  .tabs { display: flex; gap: 4px; margin-bottom: 12px; }
  .tab {
    flex: 1;
    padding: 8px;
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 6px 6px 0 0;
    cursor: pointer;
    text-align: center;
    font-size: 12px;
    color: var(--text-dim);
  }
  .tab.active { background: var(--panel); color: var(--accent); border-bottom-color: var(--panel); }
  .tab-content { display: none; }
  .tab-content.active { display: block; }
 
  .toolbar {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }
  .toolbar button { padding: 8px 14px; font-size: 13px; }
 
  .small-note {
    font-size: 11px;
    color: var(--text-dim);
    margin-top: 4px;
  }
 
  @media print {
    body { background: white; color: black; }
    header, .panel:first-child, .toolbar, .lottery-overlay { display: none !important; }
    .container { grid-template-columns: 1fr; padding: 0; }
    .panel { background: white; border: none; }
    .group-card { background: #f5f5f5; border: 1px solid #ccc; break-inside: avoid; }
    .group-card h3 { color: #333; }
    .member .role { background: #ddd; color: #333; }
  }
