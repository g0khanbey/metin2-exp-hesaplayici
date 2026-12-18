const LOCAL_IMGS = [50269, 50011, 50930, 83043, 50922, 50007, 50006];
const YANG_PER_WON = 100000000;
const PERCENTILES = { avg: 0.5, rec: 0.9, worst: 0.99 };
const Z = { 0.5: 0, 0.9: 1.2816, 0.99: 2.3263 };

function selectedChest() {
  const c = CHESTS.find(c => c.id === $('chest').value);
  if (!c.custom) return c;
  const exp = [...document.querySelectorAll('#customRows .crow')].map(r => ({
    amount: Math.max(0, parseNum(r.querySelector('.cexp').value)),
    chance: Math.min(100, Math.max(0, parseFloat(String(r.querySelector('.cchance').value).replace(',', '.')) || 0)),
  })).filter(d => d.amount > 0 && d.chance > 0);
  return { ...c, exp };
}

function chestStats(chest) {
  let mean = 0, sq = 0, max = 0;
  for (const d of chest.exp) {
    const p = d.chance / 100;
    mean += p * d.amount;
    sq += p * d.amount * d.amount;
    max = Math.max(max, d.amount);
  }
  const yang = chest.yang.reduce((s, d) => s + d.chance / 100 * d.amount, 0);
  return { mean, sd: Math.sqrt(sq - mean * mean), max, yang };
}

// Bir sandık açar, çıkan EXP'yi döndürür
function rollChest(chest) {
  let r = Math.random() * 100;
  for (const d of chest.exp) {
    if (r < d.chance) return d.amount;
    r -= d.chance;
  }
  return 0;
}

// Hedef EXP'ye ulaşmak için gereken sandık sayısının yüzdelikleri
function chestCounts(chest, need) {
  const st = chestStats(chest);
  const best = Math.ceil(need / st.max);
  const expected = need / st.mean;
  const out = { best, st };
  if (expected <= 3000) {
    // Küçük sayılarda simülasyon (daha doğru)
    const SIMS = 4000, counts = new Array(SIMS);
    for (let i = 0; i < SIMS; i++) {
      let got = 0, n = 0;
      while (got < need) { got += rollChest(chest); n++; }
      counts[i] = n;
    }
    counts.sort((a, b) => a - b);
    for (const [k, q] of Object.entries(PERCENTILES)) out[k] = counts[Math.min(SIMS - 1, Math.floor(q * SIMS))];
  } else {
    // Büyük sayılarda normal yaklaşım: N*mu - z*sd*sqrt(N) >= need
    for (const [k, q] of Object.entries(PERCENTILES)) {
      const z = Z[q], mu = st.mean, sd = st.sd;
      const x = (z * sd + Math.sqrt(z * z * sd * sd + 4 * mu * need)) / (2 * mu);
      out[k] = Math.ceil(x * x);
    }
  }
  out.best = Math.min(out.best, out.avg);
  return out;
}

function packText(n) {
  return `${fmt(Math.ceil(n / 200))} paket`;
}

function fmtWon(yang) {
  const w = yang / YANG_PER_WON;
  return w.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
}

function chestRender() {
  const cur = clampInt($('curLevel').value, 1, MAX_LEVEL - 1);
  const target = clampInt($('targetLevel').value, 2, MAX_LEVEL);
  const pct = Math.min(100, Math.max(0, parseFloat($('curPct').value) || 0));
  const chest = selectedChest();
  $('customBox').hidden = !chest.custom;
  const img = $('chestImg');
  if (chest.vnum) { img.src = LOCAL_IMGS.includes(chest.vnum) ? `img/${chest.vnum}.png` : `https://assets.metin2alerts.com/items/${chest.vnum}.png`; img.hidden = false; }
  else { img.removeAttribute('src'); img.hidden = true; }
  $('chestName').textContent = chest.name;
  if (!chest.exp.length) { $('chestInfo').innerHTML = ''; $('chestResult').innerHTML = '<p class="err">En az bir EXP satırı gir (miktar ve şans).</p>'; return; }
  const totalChance = chest.exp.reduce((s, d) => s + d.chance, 0);
  if (totalChance > 100) { $('chestInfo').innerHTML = ''; $('chestResult').innerHTML = '<p class="err">Şansların toplamı %100\'ü geçemez (şu an %' + totalChance + ').</p>'; return; }
  const st = chestStats(chest);
  $('chestInfo').innerHTML = 'EXP çıktıları: ' + chest.exp.map(d => `${fmt(d.amount)} EXP (%${d.chance})`).join(', ') +
    ` · Sandık başına ortalama <b>${fmt(st.mean)} EXP</b>` +
    (st.yang ? ` · ortalama ${fmt(st.yang)} Yang` : '');

  if (target <= cur) { $('chestResult').innerHTML = '<p class="err">Hedef seviye mevcut seviyeden büyük olmalı.</p>'; return; }
  let need = 0;
  for (let l = cur; l < target; l++) need += EXP_TABLE[l];
  need -= EXP_TABLE[cur] * pct / 100;

  let price = Math.max(0, parseNum($('price').value));
  if ($('priceUnit').value === 'won') price *= YANG_PER_WON;

  const c = chestCounts(chest, need);
  const rows = [
    ['En iyi', c.best], ['Ortalama', c.avg], ['Tavsiye edilen', c.rec], ['En kötü', c.worst],
  ].map(([label, n]) => {
    const cost = n * price;
    const net = cost - n * st.yang;
    return `<tr class="${label === 'Tavsiye edilen' ? 'rec' : ''}"><td>${label}</td><td>${fmt(n)} (${packText(n)})</td>
      <td>${fmt(cost)}</td><td>${fmtWon(cost)}</td>${st.yang ? `<td>${fmt(n * st.yang)} (${fmtWon(n * st.yang)} Won)</td><td>${fmt(net)} (${fmtWon(net)} Won)</td>` : ''}</tr>`;
  }).join('');

  $('chestResult').innerHTML = `
    <p>Seviye ${cur} → ${target} için gereken EXP: <b>${fmt(need)}</b></p>
    <div class="big">${fmt(c.rec)} sandık (${packText(c.rec)}) tavsiye edilir</div>
    <p>Maliyet: ${fmt(c.rec * price)} Yang = ${fmtWon(c.rec * price)} Won</p>
    ${st.yang ? `<p>Sandıklardan gelecek Yang (ortalama): <b>${fmt(c.rec * st.yang)} Yang = ${fmtWon(c.rec * st.yang)} Won</b> · Net maliyet: ${fmt(c.rec * (price - st.yang))} Yang = ${fmtWon(c.rec * (price - st.yang))} Won</p>` : ''}
    <div class="table-wrap"><table>
      <thead><tr><th>Senaryo</th><th>Sandık (paket)</th><th>Maliyet (Yang)</th><th>Maliyet (Won)</th>${st.yang ? '<th>Gelen Yang</th><th>Net (gelen Yang düşülmüş)</th>' : ''}</tr></thead>
      <tbody>${rows}</tbody>
    </table></div>`;
}

$('chest').innerHTML = CHESTS.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
['curLevel', 'curPct', 'targetLevel', 'chest', 'priceUnit']
  .forEach(id => $(id).addEventListener('input', chestRender));
// Sayı kutuları: 3 hanede bir otomatik nokta (1.000.000), ondalık için virgül
function parseNum(str) {
  const n = parseFloat(String(str).replace(/\./g, '').replace(',', '.'));
  return isNaN(n) ? 0 : n;
}
function formatNumStr(str) {
  str = str.replace(/[^\d,]/g, '');
  const i = str.indexOf(',');
  let int = i >= 0 ? str.slice(0, i) : str;
  const dec = i >= 0 ? ',' + str.slice(i + 1).replace(/,/g, '').slice(0, 4) : '';
  int = int.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return int + dec;
}
function numStr(n) {
  return n.toLocaleString('tr-TR', { maximumFractionDigits: 4 });
}
function setupNumInput(el, onChange) {
  el.addEventListener('input', () => {
    const fromEnd = el.value.length - el.selectionStart;
    el.value = formatNumStr(el.value);
    const pos = Math.max(0, el.value.length - fromEnd);
    el.setSelectionRange(pos, pos);
    onChange && onChange();
    chestRender();
  });
}
setupNumInput($('price'), () => { $('price200').value = numStr(parseNum($('price').value) * 200); });
setupNumInput($('price200'), () => { $('price').value = numStr(parseNum($('price200').value) / 200); });
function addCustomRow(amount = '', chance = '') {
  const row = document.createElement('div');
  row.className = 'crow';
  row.innerHTML = `<label>EXP miktarı<input type="text" inputmode="numeric" class="cexp" value="${amount}"></label>
    <label>Şans (%)<input type="text" inputmode="decimal" class="cchance" value="${chance}"></label>
    <button type="button" class="del" title="Satırı sil">✕</button>`;
  setupNumInput(row.querySelector('.cexp'));
  row.querySelector('.cchance').addEventListener('input', chestRender);
  row.querySelector('.del').addEventListener('click', () => { row.parentNode.removeChild(row); chestRender(); });
  $('customRows').appendChild(row);
}
$('addRow').addEventListener('click', () => { addCustomRow(); chestRender(); });
addCustomRow('100.000', '10');
chestRender();
