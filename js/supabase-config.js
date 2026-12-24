// นำค่า URL และ Anon Key จากหน้า Supabase Dashboard -> Project Settings -> API มาใส่ที่นี่
const SUPABASE_URL = "https://jywvvaenzsyjrbonzdpo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BifICK0v5E6LbigCsARkPQ_C4FsYJS0";

window.sb = null;
window.isSupabaseConfigured =
  !SUPABASE_URL.includes("YOUR_PROJECT_REF") &&
  !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY") &&
  typeof window.supabase !== "undefined";

if (window.isSupabaseConfigured) {
  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
