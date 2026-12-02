const RepairStore = (() => {
  const key = 'repair-service-requests-v1';
  const seed = [
    { id:'RP-20260418', title:'三樓茶水間水龍頭漏水', type:'水電', location:'行政樓三樓茶水間', priority:'一般', description:'水龍頭持續滴水，需要安排檢修。', requester:'林怡君', status:'處理中', assignee:'王師傅', note:'已安排今日下午檢查。', createdAt:'2026-04-18T09:20:00' },
    { id:'RP-20260417', title:'二樓辦公區冷氣異音', type:'空調', location:'行政樓二樓辦公區', priority:'重要', description:'冷氣運轉時有明顯異音。', requester:'陳柏安', status:'待處理', assignee:'', note:'', createdAt:'2026-04-17T14:10:00' },
    { id:'RP-20260416', title:'會議室 B 網路連線不穩', type:'網路與設備', location:'五樓會議室 B', priority:'一般', description:'連線會間歇性中斷。', requester:'王小美', status:'待處理', assignee:'', note:'', createdAt:'2026-04-16T11:45:00' },
    { id:'RP-20260412', title:'會議室 A 投影機無法開機', type:'網路與設備', location:'五樓會議室 A', priority:'一般', description:'已完成電源與線路檢查。', requester:'林怡君', status:'已完成', assignee:'李工程師', note:'更換電源線後恢復正常。', createdAt:'2026-04-12T10:05:00' }
  ];
  const read = () => { try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(value) ? value : seed.slice(); } catch { return seed.slice(); } };
  const write = items => localStorage.setItem(key, JSON.stringify(items));
  if (!localStorage.getItem(key)) write(seed);
  return { all: read, save: write, add(item) { const items = read(); items.unshift(item); write(items); return item; }, update(id, changes) { const items = read().map(item => item.id === id ? { ...item, ...changes, updatedAt: new Date().toISOString() } : item); write(items); return items.find(item => item.id === id); } };
})();
