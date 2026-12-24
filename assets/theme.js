// Light/dark toggle. Starts in light mode and remembers the visitor's choice.
(function () {
  var root = document.documentElement, KEY = 'instawin-theme';
  function current() { return root.dataset.theme || 'light'; }
  function sync() {
    var m = current(); root.dataset.mode = m;
    document.querySelectorAll('.mode').forEach(function (b) {
      var next = m === 'dark' ? 'light' : 'dark';
      b.setAttribute('aria-label', 'Switch to ' + next + ' mode'); b.title = 'Switch to ' + next + ' mode';
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.mode'); if (!b) return;
    var next = current() === 'dark' ? 'light' : 'dark'; root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (err) {}
    sync(); document.dispatchEvent(new CustomEvent('instawin:theme'));
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else sync();
})();
