const SUPABASE_URL = "https://ixzgamgbhdbzhqexyqez.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_RlZW1Y_GmnEKJ5XqkDdaVQ_0GrVkWi9"; // public key only
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, window.ADMIN ? { auth: { persistSession: false } } : {});
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ST = { pending: "انتظار", approved: "تایید", rejected: "رد" };
const say = m => $("msg").textContent = m;
const login = (email, password, isNew) =>
  db.auth[isNew ? "signUp" : "signInWithPassword"]({ email: email.trim(), password });
