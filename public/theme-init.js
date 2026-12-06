(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    if (!saved) {
      localStorage.setItem('theme', theme);
    }
  } catch (e) {}
})();
window.addEventListener('error', function(e) {
  var target = e.target;
  if (target && target.tagName === 'LINK' && target.rel === 'stylesheet') {
    console.warn('CSS Chunk load failed. Force reloading client...');
    if ('caches' in window) {
      caches.keys().then(function(names) {
        names.forEach(function(name) { caches.delete(name); });
      }).then(function() {
        window.location.reload(true);
      });
    } else {
      window.location.reload(true);
    }
  }
}, true);
