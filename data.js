const RepairStore = (() => {
  const client = window.supabaseClient;
  const toItem = row => row && ({ id: row.case_number, dbId: row.id, title: row.title, type: row.type, location: row.location, priority: row.priority, description: row.description, requester: row.requester_name, requesterContact: row.requester_contact, status: row.status, assignee: row.assignee, note: row.note, createdAt: row.created_at, updatedAt: row.updated_at });
  const fail = error => { if (error) throw error; };
  const all = async () => { const { data, error } = await client.from('repair_requests').select('*').order('created_at', { ascending: false }); fail(error); return (data || []).map(toItem); };
  const publicAll = async () => { const { data, error } = await client.from('repair_public').select('*').order('created_at', { ascending: false }); fail(error); return (data || []).map(toItem); };
  const add = async item => { const { error } = await client.from('repair_requests').insert({ case_number:item.id, title:item.title, type:item.type, location:item.location, priority:item.priority || '一般', description:item.description, requester_name:item.requester || '匿名使用者', requester_contact:item.requesterContact || '', status:item.status || '待處理', assignee:item.assignee || '', note:item.note || '' }); fail(error); const now=new Date().toISOString(); return {...item, dbId:null, requesterContact:item.requesterContact || '', createdAt:now, updatedAt:now}; };
  const update = async (id, changes) => { const payload = {}; if (changes.status !== undefined) payload.status=changes.status; if (changes.assignee !== undefined) payload.assignee=changes.assignee; if (changes.note !== undefined) payload.note=changes.note; const { data, error } = await client.from('repair_requests').update(payload).eq('case_number', id).select().single(); fail(error); return toItem(data); };
  const signIn = async (email,password) => { const { data,error }=await client.auth.signInWithPassword({email,password}); fail(error); return data.user; };
  const signOut = () => client.auth.signOut();
  const profile = async userId => { const {data,error}=await client.from('profiles').select('id,name,role,active').eq('id',userId).single(); fail(error); return data; };
  return { all, publicAll, add, update, signIn, signOut, profile };
})();
