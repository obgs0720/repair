(() => {
  const list = document.querySelector('#repair-list');
  const form = document.querySelector('#repair-form');
  const dialog = document.querySelector('#repair-dialog');
  const toast = document.querySelector('#toast');
  let timer;
  const show = message => { toast.textContent = message; toast.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('show'), 2600); };
  const iconClass = type => type === '水電' ? 'water' : 'device';
  const statusClass = status => status === '已完成' || status === '已結案' ? 'complete' : status === '處理中' ? 'processing' : 'pending';
  const date = value => new Date(value).toLocaleDateString('zh-TW', { year:'numeric', month:'2-digit', day:'2-digit' });
  const render = () => {
    const items = RepairStore.all().filter(item => item.requester === '林怡君');
    list.innerHTML = items.length ? items.map(item => `<article class="repair-card" data-id="${item.id}"><span class="repair-icon ${iconClass(item.type)}">${item.type.slice(0,1)}</span><div class="repair-info"><div><small>#${item.id}</small><span class="status ${statusClass(item.status)}">${item.status}</span></div><h3>${item.title}</h3><p>${item.location} · ${date(item.createdAt)} 提交</p></div><b class="arrow">→</b></article>`).join('') : '<p class="muted">目前沒有報修紀錄。</p>';
    list.querySelectorAll('[data-id]').forEach(card => card.addEventListener('click', () => openDetail(card.dataset.id)));
  };
  const openDetail = id => { const item = RepairStore.all().find(entry => entry.id === id); if (!item) return; document.querySelector('#detail-title').textContent = item.title; document.querySelector('#detail-content').innerHTML = `<div class="detail-grid"><span>案件編號</span><b>#${item.id}</b><span>目前狀態</span><b><span class="status ${statusClass(item.status)}">${item.status}</span></b><span>類型／地點</span><b>${item.type} · ${item.location}</b><span>問題描述</span><b>${item.description}</b>${item.assignee ? `<span>負責人員</span><b>${item.assignee}</b>` : ''}${item.note ? `<span>處理備註</span><b>${item.note}</b>` : ''}</div>`; dialog.showModal(); };
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  form.addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(form)); const id = `RP-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${Math.random().toString(36).slice(2,5).toUpperCase()}`; RepairStore.add({ id, ...data, requester:'林怡君', status:'待處理', assignee:'', note:'', createdAt:new Date().toISOString() }); form.reset(); render(); show(`報修 ${id} 已送出`); location.hash = 'repairs'; });
  render();
})();
