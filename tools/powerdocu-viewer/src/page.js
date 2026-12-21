/* PowerDocu Viewer — script ajouté à chaque page PowerDocu. */
(function () {
  var root = document.documentElement;
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed || location.search.indexOf('embed=1') !== -1) root.classList.add('embed');

  // Thème : paramètre d'URL, sinon choix mémorisé, sinon préférence système.
  function applyTheme(dark) { root.classList.toggle('pdv-dark', !!dark); }
  var m = /[?&]theme=(dark|light)/.exec(location.search);
  var saved = null;
  try { saved = localStorage.getItem('pdv-theme'); } catch (e) {}
  if (m) applyTheme(m[1] === 'dark');
  else if (saved) applyTheme(saved === 'dark');
  else applyTheme(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  window.addEventListener('message', function (e) {
    if (e.data && e.data.pdv === 'theme') applyTheme(e.data.dark);
  });

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    // Tableaux larges : défilement horizontal propre (hors tableaux imbriqués).
    var tables = document.querySelectorAll('.content table');
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      if (t.parentElement && (t.parentElement.closest('table') || t.parentElement.classList.contains('pdv-table-wrap'))) continue;
      var w = document.createElement('div');
      w.className = 'pdv-table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    }

    // Liens externes : nouvel onglet quand la page est dans le viewer.
    if (framed) {
      var links = document.querySelectorAll('a[href^="http"]');
      for (var j = 0; j < links.length; j++) { links[j].target = '_blank'; links[j].rel = 'noopener noreferrer'; }
    }

    // Diagrammes et captures : visionneuse avec zoom et déplacement.
    document.addEventListener('click', function (e) {
      var img = e.target && e.target.closest && e.target.closest('.content img');
      if (!img || img.classList.contains('icon-inline') || img.naturalWidth < 80) return;
      if (img.closest('a')) return;
      e.preventDefault();
      openLightbox(img.currentSrc || img.src, img.alt || '');
    });

    notify();
  });

  function openLightbox(src, alt) {
    var scale = 1, x = 0, y = 0, drag = null;
    var box = document.createElement('div');
    box.className = 'pdv-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', alt || 'Image');
    box.innerHTML = '<div class="pdv-lightbox-bar">' +
      '<button type="button" data-a="out" aria-label="Zoom arrière">−</button>' +
      '<button type="button" data-a="fit" aria-label="Taille d\'origine">100 %</button>' +
      '<button type="button" data-a="in" aria-label="Zoom avant">+</button>' +
      '<button type="button" data-a="open" aria-label="Ouvrir dans un onglet">↗</button>' +
      '<button type="button" data-a="close" aria-label="Fermer">✕</button></div>' +
      '<div class="pdv-lightbox-stage"><img alt=""></div>';
    var stage = box.querySelector('.pdv-lightbox-stage');
    var im = box.querySelector('img');
    im.src = src; im.alt = alt;
    function render() { im.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'; }
    function zoom(f) { scale = Math.min(8, Math.max(0.2, scale * f)); render(); }
    function close() { document.removeEventListener('keydown', onKey); box.remove(); }
    function onKey(e) { if (e.key === 'Escape') close(); if (e.key === '+') zoom(1.25); if (e.key === '-') zoom(0.8); }
    box.querySelector('.pdv-lightbox-bar').addEventListener('click', function (e) {
      var a = e.target.getAttribute('data-a');
      if (a === 'in') zoom(1.25); else if (a === 'out') zoom(0.8);
      else if (a === 'fit') { scale = 1; x = 0; y = 0; render(); }
      else if (a === 'open') window.open(src, '_blank');
      else if (a === 'close') close();
    });
    stage.addEventListener('wheel', function (e) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.12 : 0.89); }, { passive: false });
    stage.addEventListener('pointerdown', function (e) { drag = { sx: e.clientX - x, sy: e.clientY - y }; stage.setPointerCapture(e.pointerId); stage.style.cursor = 'grabbing'; });
    stage.addEventListener('pointermove', function (e) { if (!drag) return; x = e.clientX - drag.sx; y = e.clientY - drag.sy; render(); });
    stage.addEventListener('pointerup', function () { drag = null; stage.style.cursor = ''; });
    stage.addEventListener('click', function (e) { if (e.target === stage) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
    // Ajuste à l'écran si l'image est plus grande que la fenêtre.
    im.onload = function () {
      var r = Math.min((stage.clientWidth - 40) / im.naturalWidth, (stage.clientHeight - 40) / im.naturalHeight, 1);
      scale = r > 0 ? r : 1; render();
    };
    box.querySelector('[data-a="close"]').focus();
  }

  // Informe le viewer de la page affichée (synchronisation de l'arborescence).
  function notify() {
    if (!framed) return;
    try { window.parent.postMessage({ pdv: 'loaded', href: location.href, title: document.title }, '*'); } catch (e) {}
  }
  window.addEventListener('hashchange', notify);
})();
