function formatValue(v) {
  return (v || '').trim();
}

function isColorLike(v) {
  const value = formatValue(v).toLowerCase();
  return (
    value.startsWith('#') ||
    value.startsWith('rgb(') ||
    value.startsWith('rgba(') ||
    value.startsWith('hsl(') ||
    value.startsWith('hsla(')
  );
}

function copyText(text) {
  navigator.clipboard?.writeText(text).catch(() => {});
}

function tokenRow({ token, value, kind }) {
  const tr = document.createElement('tr');
  tr.className = 'border-t border-[color:var(--sds-color-border-default-default)]';

  const td1 = document.createElement('td');
  td1.className = 'py-2 pr-3';

  if (kind === 'color') {
    const sw = document.createElement('div');
    sw.className = 'swatch';
    sw.style.background = value;
    td1.appendChild(sw);
  } else if (kind === 'size') {
    const bar = document.createElement('div');
    bar.style.height = '10px';
    bar.style.width = value;
    bar.style.maxWidth = '240px';
    bar.style.background = 'var(--sds-color-background-neutral-tertiary)';
    bar.style.border = '1px solid var(--sds-color-border-default-default)';
    bar.style.borderRadius = '6px';
    td1.appendChild(bar);
  } else {
    td1.textContent = '';
  }

  const tdToken = document.createElement('td');
  tdToken.className = 'py-2 pr-3 font-mono text-xs';
  tdToken.textContent = token;

  const tdValue = document.createElement('td');
  tdValue.className = 'py-2 pr-3 font-mono text-xs text-sds-text-default-secondary';
  tdValue.textContent = value;

  const tdExtra = document.createElement('td');
  tdExtra.className = 'py-2 pr-3';

  if (kind === 'typo') {
    const sample = document.createElement('div');
    sample.textContent = 'Sample';
    sample.style.fontFamily = getComputedStyle(document.documentElement).getPropertyValue('--sds-typography-body-font-family') || 'Inter';
    // Best-effort: if the token name suggests size/weight/family apply it.
    if (token.includes('font-family')) sample.style.fontFamily = value.replace(/["']/g, '');
    if (token.includes('size')) sample.style.fontSize = value;
    if (token.includes('weight')) sample.style.fontWeight = value;
    tdExtra.appendChild(sample);
  }

  const tdCopy = document.createElement('td');
  tdCopy.className = 'py-2 pr-3';
  const btn = document.createElement('button');
  btn.className = 'chip hover:text-sds-text-default';
  btn.textContent = 'Copy';
  btn.addEventListener('click', () => copyText(token));
  tdCopy.appendChild(btn);

  if (kind === 'color') {
    tr.appendChild(td1);
    tr.appendChild(tdToken);
    tr.appendChild(tdValue);
    tr.appendChild(tdCopy);
    return tr;
  }

  if (kind === 'typo') {
    tr.appendChild(tdToken);
    tr.appendChild(tdValue);
    tr.appendChild(tdExtra);
    tr.appendChild(tdCopy);
    return tr;
  }

  // size
  tr.appendChild(tdToken);
  tr.appendChild(tdValue);
  tr.appendChild(td1);
  tr.appendChild(tdCopy);
  return tr;
}

function collectTokens() {
  const styles = getComputedStyle(document.documentElement);
  const tokens = [];

  for (let i = 0; i < styles.length; i++) {
    const name = styles[i];
    if (!name.startsWith('--sds-')) continue;
    const value = formatValue(styles.getPropertyValue(name));
    if (!value) continue;
    tokens.push({ token: name, value });
  }

  tokens.sort((a, b) => a.token.localeCompare(b.token));
  return tokens;
}

function renderTokens(filterText) {
  const filter = (filterText || '').trim().toLowerCase();

  const all = collectTokens().filter(({ token, value }) => {
    if (!filter) return true;
    return token.toLowerCase().includes(filter) || value.toLowerCase().includes(filter);
  });

  const colors = all.filter(({ token, value }) => token.includes('color') && isColorLike(value));
  const typography = all.filter(({ token }) => token.includes('typography'));
  const sizes = all.filter(({ token }) => token.includes('size'));

  document.getElementById('colorCount').textContent = `${colors.length} tokens`;
  document.getElementById('typoCount').textContent = `${typography.length} tokens`;
  document.getElementById('sizeCount').textContent = `${sizes.length} tokens`;

  const colorTbody = document.getElementById('colorTokens');
  const typoTbody = document.getElementById('typoTokens');
  const sizeTbody = document.getElementById('sizeTokens');

  colorTbody.innerHTML = '';
  typoTbody.innerHTML = '';
  sizeTbody.innerHTML = '';

  for (const t of colors) colorTbody.appendChild(tokenRow({ ...t, kind: 'color' }));
  for (const t of typography) typoTbody.appendChild(tokenRow({ ...t, kind: 'typo' }));
  for (const t of sizes) sizeTbody.appendChild(tokenRow({ ...t, kind: 'size' }));
}

document.getElementById('updatedAt').textContent = new Date().toLocaleString();

const filterEl = document.getElementById('tokenFilter');
filterEl.addEventListener('input', () => renderTokens(filterEl.value));

renderTokens('');

