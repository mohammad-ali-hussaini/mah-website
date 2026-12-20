const SITE_CONFIG = {
  supabaseUrl: "https://xltfknosateyzoguvsnz.supabase.co",
  supabaseKey: "sb_publishable_K51L8bzfYc2rl94sPHxGAQ_YqoOlgSc"
};
const siteDb = window.supabase?.createClient(SITE_CONFIG.supabaseUrl, SITE_CONFIG.supabaseKey);
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));
});
