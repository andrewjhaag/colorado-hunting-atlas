/* Web (PC and phone) helpers for the Colorado Hunting Atlas. The TV version ignores this. */
(function () {
  if (!/\bweb\b/.test(document.documentElement.className)) { return; }
  function $(id) { return document.getElementById(id); }
  function ready(cb, n) { if (window.HAPP && window.HAPP.toggleLegend) { cb(); } else if ((n || 0) < 200) { setTimeout(function () { ready(cb, (n || 0) + 1); }, 50); } }
  ready(function () {
    var H = window.HAPP;
    $('legendbtn').onclick = function () { H.toggleLegend(); };
    $('basebtn').onclick = function () { H.nextBase(); };
    $('homebtn').onclick = function () { H.closePop(); H.homeView(); };
    var mh = $('menuhead');
    if (mh && !mh.querySelector('.done')) { var d = document.createElement('span'); d.className = 'done'; d.textContent = 'Done'; d.onclick = function () { H.closeMenu(); }; mh.appendChild(d); }
    var ph = $('pophead');
    if (ph && !ph.querySelector('.x')) { var x = document.createElement('span'); x.className = 'x'; x.innerHTML = '&times;'; x.title = 'Close'; x.onclick = function () { H.closePop(); }; ph.appendChild(x); }
    if (window.innerWidth < 760 && H.legendOn()) { setTimeout(function () { H.toggleLegend(); }, 600); }
  });
})();
