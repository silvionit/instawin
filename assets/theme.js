// Light/dark toggle. Follows the system until the visitor picks, then remembers the choice.
(function () {
  var root = document.documentElement, KEY = 'instawin-theme', mq = matchMedia('(prefers-color-scheme: dark)');
  function current() { return root.dataset.theme || (mq.matches ? 'dark' : 'light'); }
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
  mq.addEventListener('change', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else sync();
})();
