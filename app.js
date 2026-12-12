const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('tr-TR');

function clampInt(v, lo, hi) {
  v = parseInt(v, 10);
  if (isNaN(v)) v = lo;
  return Math.min(hi, Math.max(lo, v));
}

function remainingExp() {
  const cur = clampInt($('curLevel').value, 1, MAX_LEVEL - 1);
  const target = clampInt($('targetLevel').value, 2, MAX_LEVEL);
  let pct = parseFloat($('curPct').value) || 0;
  pct = Math.min(100, Math.max(0, pct));
  if (target <= cur) return { error: 'Hedef seviye mevcut seviyeden büyük olmalı.' };
  let total = 0;
  for (let l = cur; l < target; l++) total += EXP_TABLE[l];
  const done = EXP_TABLE[cur] * pct / 100;
  return { cur, target, total: total - done, done, needThis: EXP_TABLE[cur] - done };
}

function render() {
  const r = remainingExp();
  if (r.error) {
    $('levelResult').innerHTML = `<p class="err">${r.error}</p>`;
    $('mobResult').innerHTML = '';
    return;
  }
  $('levelResult').innerHTML = `
    <div class="big">${fmt(r.total)} EXP</div>
    <p>Seviye ${r.cur} → ${r.target} için kalan toplam EXP</p>
    <ul>
      <li>Bir sonraki seviyeye (${r.cur + 1}) kalan: <b>${fmt(r.needThis)}</b></li>
      <li>Seviye ${r.cur} için gereken EXP: <b>${fmt(EXP_TABLE[r.cur])}</b> (her %1 = ${fmt(EXP_TABLE[r.cur] / 100)})</li>
    </ul>`;

  const mobExp = parseFloat($('mobExp').value) || 0;
  const mobLevel = clampInt($('mobLevel').value, 1, 255);
  const bonus = Math.max(0, parseFloat($('bonus').value) || 0);
  if (mobExp <= 0) { $('mobResult').innerHTML = ''; return; }
  const diff = mobLevel - r.cur;
  const diffPct = levelDiffPercent(diff);
  const perKill = mobExp * diffPct / 100 * (1 + bonus / 100);
  const kills = Math.ceil(r.total / perKill);
  const killsNext = Math.ceil(r.needThis / perKill);
  $('mobResult').innerHTML = `
    <div class="big">${fmt(kills)} canavar</div>
    <p>Seviye ${r.target}'e ulaşmak için (yaklaşık)</p>
    <ul>
      <li>Seviye farkı: ${diff > 0 ? '+' : ''}${diff} → %${diffPct} EXP</li>
      <li>Canavar başına gelen EXP: <b>${fmt(perKill)}</b></li>
      <li>Bir sonraki seviye için: <b>${fmt(killsNext)}</b> canavar</li>
    </ul>`;
}

function buildTable() {
  let sum = 0;
  const rows = [];
  for (let l = 1; l < MAX_LEVEL; l++) {
    sum += EXP_TABLE[l];
    rows.push(`<tr data-l="${l}"><td>${l}</td><td>${fmt(EXP_TABLE[l])}</td><td>${fmt(sum)}</td></tr>`);
  }
  rows.push(`<tr data-l="${MAX_LEVEL}"><td>${MAX_LEVEL}</td><td>Maksimum seviye</td><td>${fmt(sum)}</td></tr>`);
  $('expTable').innerHTML = rows.join('');
}

$('tableFilter').addEventListener('input', e => {
  const q = e.target.value.trim();
  document.querySelectorAll('#expTable tr').forEach(tr => {
    tr.style.display = !q || tr.dataset.l.startsWith(q) ? '' : 'none';
  });
});

['curLevel', 'curPct', 'targetLevel', 'mobExp', 'mobLevel', 'bonus']
  .forEach(id => $(id).addEventListener('input', render));

buildTable();
render();
