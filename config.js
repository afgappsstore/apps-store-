const SUPABASE_URL = "https://ixzgamgbhdbzhqexyqez.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_RlZW1Y_GmnEKJ5XqkDdaVQ_0GrVkWi9"; // public key only
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, window.ADMIN ? { auth: { persistSession: false } } : {});
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ST = { pending: "انتظار", approved: "تایید", rejected: "رد" };
let say = m => $("msg").textContent = m;
const login = (email, password, isNew) =>
  db.auth[isNew ? "signUp" : "signInWithPassword"]({ email: email.trim(), password });

// upload with a progress percentage (supabase-js has none)
const up = async (bucket, path, file, onPct) => {
  const { data: { session } } = await db.auth.getSession();
  return new Promise(done => {
    const x = new XMLHttpRequest();
    x.open('POST', `${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`);
    x.setRequestHeader('Authorization', 'Bearer ' + session.access_token);
    x.setRequestHeader('apikey', SUPABASE_ANON_KEY);
    x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    x.upload.onprogress = e => onPct(e.loaded);
    x.onload = () => done({ error: x.status < 300 ? null : { message: x.responseText } });
    x.onerror = () => done({ error: { message: 'network' } });
    x.send(file);
  });
};
