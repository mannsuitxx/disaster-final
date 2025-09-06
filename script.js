
// Simple nav active state based on location
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  const map = {
    'index.html': 'home',
    'dashboard.html': 'dashboard',
    'modules.html': 'modules',
    'drills.html': 'drills',
    'contacts.html': 'contacts',
    'admin.html': 'admin'
  };
  const key = map[path];
  if (key) {
    document.querySelectorAll('.navlink').forEach(a => {
      if (a.dataset.nav === key) a.classList.add('bg-gray-900','text-white');
    });
  }
  // Demo counters
  const n = num => Math.floor(Math.random()*num);
  const m = document.getElementById('stat-modules');
  const d = document.getElementById('stat-drills');
  const s = document.getElementById('stat-score');
  if (m) m.textContent = 3 + n(5);
  if (d) d.textContent = 2 + n(4);
  if (s) s.textContent = 70 + n(30);
})();
