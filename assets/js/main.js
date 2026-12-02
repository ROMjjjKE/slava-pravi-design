(function () {
  var b = document.querySelector('.burger'), d = document.querySelector('.drawer');
  if (b && d) {
    b.addEventListener('click', function () {
      var o = d.classList.toggle('is-open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    d.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { d.classList.remove('is-open'); }); });
  }
  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
  var t = document.querySelector('.tick__track');
  if (t) t.innerHTML = t.innerHTML + t.innerHTML;
})();
