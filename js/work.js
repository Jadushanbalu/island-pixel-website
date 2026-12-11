// Island Pixel: Work page (filters + full-screen viewer)
(function () {
  var grid = document.querySelector('.work-grid');
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll('.work-item'));
  var tabs = document.querySelectorAll('.tab');

  // ---- Tab counts ----
  tabs.forEach(function (tab) {
    var f = tab.getAttribute('data-filter');
    var n = f === 'all'
      ? items.length
      : items.filter(function (i) { return i.getAttribute('data-cat') === f; }).length;
    var c = tab.querySelector('.count');
    if (c) c.textContent = n;
  });

  // ---- Filtering ----
  function applyFilter(f) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === f;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var k = 0;
    items.forEach(function (it) {
      var show = f === 'all' || it.getAttribute('data-cat') === f;
      if (show) {
        it.classList.remove('hide', 'pop');
        it.classList.add('in');
        it.style.animationDelay = (k * 0.07) + 's';
        void it.offsetWidth;
        it.classList.add('pop');
        k++;
      } else {
        it.classList.add('hide');
      }
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { applyFilter(t.getAttribute('data-filter')); });
  });

  // ---- Full-screen viewer ----
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML =
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>' +
    '<div class="lb-stage"></div>' +
    '<button class="lb-nav lb-next" aria-label="Next">&#8250;</button>' +
    '<div class="lb-caption"></div>';
  document.body.appendChild(box);

  var stage = box.querySelector('.lb-stage');
  var cap = box.querySelector('.lb-caption');
  var idx = 0;

  function visible() {
    return items.filter(function (i) { return !i.classList.contains('hide'); });
  }

  function show(i) {
    var list = visible();
    if (!list.length) return;
    idx = (i + list.length) % list.length;
    var it = list[idx];
    var src = it.getAttribute('data-full');
    var title = it.getAttribute('data-title');
    stage.innerHTML = '';
    var el;
    if (/\.(mp4|webm|mov)$/i.test(src)) {
      el = document.createElement('video');
      el.src = src;
      el.controls = true;
      el.autoplay = true;
      el.loop = true;
      el.playsInline = true;
    } else {
      el = document.createElement('img');
      el.src = src;
      el.alt = title;
    }
    stage.appendChild(el);
    cap.textContent = title + '   ' + (idx + 1) + ' / ' + list.length;
  }

  function openBox(it) {
    items.forEach(function (x) {
      var v = x.querySelector('video');
      if (v) v.pause();
    });
    show(visible().indexOf(it));
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeBox() {
    box.classList.remove('open');
    stage.innerHTML = '';
    document.body.style.overflow = '';
  }

  box.querySelector('.lb-close').addEventListener('click', closeBox);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target === stage) closeBox();
  });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') closeBox();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });

  // ---- Card behaviour: open on click, preview reels on hover ----
  items.forEach(function (it) {
    var v = it.querySelector('video');
    if (v) {
      it.addEventListener('mouseenter', function () {
        if (box.classList.contains('open')) return;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      });
      it.addEventListener('mouseleave', function () { v.pause(); });
    }
    it.addEventListener('click', function () { openBox(it); });
    it.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBox(it);
      }
    });
  });
})();
