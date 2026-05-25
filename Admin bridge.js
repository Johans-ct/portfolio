/**
 * admin-bridge.js
 * ================
 * Sisipkan file ini di index.html SEBELUM closing </body>:
 *
 *   <script src="js/admin-bridge.js"></script>
 *
 * Script ini membaca data yang disimpan Admin Panel (localStorage),
 * lalu meng-override data PROJECTS dan SKILLS di halaman portfolio
 * secara otomatis — tanpa perlu edit index.html secara manual.
 *
 * Cara kerja:
 *   Admin Panel (admin.html) → simpan ke localStorage
 *   index.html (portfolio)   → bridge ini baca localStorage → inject ke React state
 *
 * Karena React portfolio render via JSX+Babel, bridge ini menggunakan
 * CustomEvent agar data bisa dioper ke komponen React sebelum render.
 */

(function() {
  'use strict';

  const KEYS = {
    projects : 'ap_projects',
    skills   : 'ap_skills',
    posts    : 'ap_posts',
  };

  function tryLoad(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('[admin-bridge] gagal baca', key, e);
      return null;
    }
  }

  // Expose ke window agar bisa diakses oleh kode React di index.html
  const savedProjects = tryLoad(KEYS.projects);
  const savedSkills   = tryLoad(KEYS.skills);
  const savedPosts    = tryLoad(KEYS.posts);

  if (savedProjects) {
    window.__AP_PROJECTS = savedProjects;
    console.info('[admin-bridge] loaded', savedProjects.length, 'projects dari admin panel');
  }
  if (savedSkills) {
    window.__AP_SKILLS = savedSkills;
    console.info('[admin-bridge] loaded', savedSkills.length, 'skills dari admin panel');
  }
  if (savedPosts) {
    window.__AP_POSTS = savedPosts;
    console.info('[admin-bridge] loaded', savedPosts.length, 'posts dari admin panel');
  }

  // Helper untuk komponen React: baca dari window atau gunakan default
  window.getPortfolioData = function(key, defaultVal) {
    const map = {
      projects : window.__AP_PROJECTS,
      skills   : window.__AP_SKILLS,
      posts    : window.__AP_POSTS,
    };
    return map[key] || defaultVal;
  };

})();

/**
 * ============================================================
 * CARA INTEGRASI KE index.html (versi keren dari Claude)
 * ============================================================
 *
 * Di dalam script Babel pada index.html, ganti baris data statis:
 *
 * SEBELUM (data hardcoded):
 *   const SKILLS = [ { name:'HTML/CSS', level:80, ... }, ... ];
 *   const PROJECTS = [ { id:1, title:'...', ... }, ... ];
 *
 * SESUDAH (baca dari admin panel):
 *   const _defaultSkills = [ { name:'HTML/CSS', level:80, ... }, ... ];
 *   const _defaultProjects = [ { id:1, title:'...', ... }, ... ];
 *
 *   const SKILLS   = window.getPortfolioData('skills',   _defaultSkills);
 *   const PROJECTS = window.getPortfolioData('projects', _defaultProjects);
 *
 * Selesai! Sekarang setiap edit di admin.html langsung tercermin
 * di portfolio saat halaman di-refresh.
 *
 * ============================================================
 * CATATAN KEAMANAN
 * ============================================================
 * - admin.html sebaiknya tidak di-upload ke folder publik hosting
 *   (atau letakkan di path tersembunyi, mis. /private/admin.html)
 * - localStorage hanya berlaku di domain/browser yang sama
 * - Untuk multi-device, pertimbangkan backend sederhana (Supabase/Firebase)
 */