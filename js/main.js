// Island Pixel scripts

// Looping glass background (added to every page)
(function () {
  var bg = document.createElement('div');
  bg.className = 'bg-loop';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML =
    '<span class="disc d1"></span>' +
    '<span class="disc ring d2"></span>' +
    '<span class="disc lime d3"></span>' +
    '<span class="disc sage d4"></span>' +
    '<span class="disc ring d5"></span>' +
    '<span class="disc d6"></span>' +
    '<span class="disc lime d7"></span>';
  document.body.prepend(bg);
})();
