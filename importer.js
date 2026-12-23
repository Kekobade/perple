const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const statusEl = document.getElementById('status');
const fontListEl = document.getElementById('fontList');

function sanitizeName(name) {
  return String(name || '').replace(/['"\\;{}<>]/g, '').trim();
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function setStatus(msg, cls = '') {
  statusEl.textContent = msg;
  statusEl.className = `status ${cls}`.trim();
}

async function renderList() {
  const data = await chrome.storage.local.get(['customFonts']);
  const list = Array.isArray(data.customFonts) ? data.customFonts : [];
  fontListEl.innerHTML = '';
  for (const f of list) {
    const row = document.createElement('div');
    row.className = 'item';
    const label = document.createElement('span');
    label.textContent = `${f.name} (${f.source || 'custom'})`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'del';
    btn.textContent = 'Remove';
    btn.addEventListener('click', async () => {
      const next = list.filter((x) => x.id !== f.id);
      await chrome.storage.local.set({ customFonts: next });
      renderList();
    });
    row.appendChild(label);
    row.appendChild(btn);
    fontListEl.appendChild(row);
  }
}

async function handleFile(file) {
  if (!file) return;
  if (file.size > 2.5 * 1024 * 1024) {
    setStatus('File must be under 2.5 MB.', 'err');
    return;
  }
  setStatus('Validating & saving font…');
  try {
    const buf = await file.arrayBuffer();
    const baseName = sanitizeName(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')) || 'My Font';
    const ff = new FontFace(baseName, buf);
    await ff.load();
    document.fonts.add(ff);

    const isMono = /mono|code|console|courier/i.test(baseName);
    const newFont = {
      id: `custom_${Date.now()}`,
      name: baseName,
      source: 'upload',
      google: null,
      dataBase64: arrayBufferToBase64(buf),
      stack: `'${baseName}', ${isMono ? 'monospace' : '-apple-system, BlinkMacSystemFont, sans-serif'}`,
      isMono
    };

    const data = await chrome.storage.local.get(['customFonts']);
    const list = Array.isArray(data.customFonts) ? data.customFonts : [];
    list.push(newFont);
    await chrome.storage.local.set({ customFonts: list });

    setStatus(`Imported "${baseName}"! Open Perple on any website to select it.`, 'ok');
    renderList();
  } catch {
    setStatus('Could not load that font file. Please choose a valid .ttf, .otf, or .woff2 file.', 'err');
  }
}

fileInput.addEventListener('change', () => {
  handleFile(fileInput.files && fileInput.files[0]);
  fileInput.value = '';
});

dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('over');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('over'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('over');
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
    handleFile(e.dataTransfer.files[0]);
  }
});

renderList();
