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
    // Offline GPS map link at the top of each GMU card (geospatial PDF in the GitHub release)
    var GPSBASE = 'https://github.com/andrewjhaag/colorado-hunting-atlas/releases/latest/download/ColoradoHuntingAtlas_GMU_';
    function addGps() {
      var z = $('popzoom'), t = ($('poptitle') && $('poptitle').textContent) || '';
      var m = /^GMU\s+(\d{3})\b/.exec(t);
      if (!m || !z || z.querySelector('.gpslink') || z.querySelector('.poploading')) { return; }
      var a = document.createElement('a');
      a.className = 'gpslink'; a.href = GPSBASE + m[1] + '.pdf'; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '&#128205; Offline GPS map of GMU ' + m[1] + '<span>Geospatial PDF, about 3 MB &middot; shows your location in Avenza Maps with no signal</span>';
      z.insertBefore(a, z.firstChild);
    }
    if (window.MutationObserver && $('popzoom')) { new MutationObserver(addGps).observe($('popzoom'), { childList: true }); }
    if (window.innerWidth < 760 && H.legendOn()) { setTimeout(function () { H.toggleLegend(); }, 600); }
  });
})();
