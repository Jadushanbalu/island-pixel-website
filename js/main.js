// Island Pixel scripts

// 1. Looping background (added automatically to every page)
(function () {
  var bg = document.createElement('div');
  bg.className = 'bg-loop';
  bg.setAttribute('aria-hidden', 'true');

  var html =
    '<span class="blob b1"></span>' +
    '<span class="blob b2"></span>' +
    '<span class="blob b3"></span>' +
    '<span class="blob b4"></span>' +
    '<span class="ring r1"></span>' +
    '<span class="ring r2"></span>' +
    '<span class="ring r3"></span>' +
    '<span class="orb o1"></span>' +
    '<span class="orb lime o2"></span>' +
    '<span class="orb o3"></span>' +
    '<span class="orb lime o4"></span>' +
    '<span class="orb o5"></span>';

  var colours = ['', '', 'lime', 'coral'];
  for (var i = 0; i < 16; i++) {
    var size = 6 + Math.floor(Math.random() * 10);
    var left = Math.floor(Math.random() * 98);
    var dur = 12 + Math.floor(Math.random() * 14);
    var delay = -Math.floor(Math.random() * 20);
    var colour = colours[Math.floor(Math.random() * colours.length)];
    html += '<span class="px ' + colour + '" style="left:' + left + '%;--s:' + size + 'px;--dur:' + dur + 's;--delay:' + delay + 's"></span>';
  }

  bg.innerHTML = html;
  document.body.prepend(bg);
})();

// 2. Scroll reveal: items with class "reveal" fade in as they appear
(function () {
  document.documentElement.classList.add('js');

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (el) { observer.observe(el); });
})();
