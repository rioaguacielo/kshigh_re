(function () {
  var K = window.KS, $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var flip = null, W = 560, H = 790;
  if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/lib/pdf.worker.min.js';

  /* 견본 페이지 (실제 PDF가 등록되기 전 보여줄 샘플) */
  function samplePages() {
    var e = K.event;
    var ads = K.ads.slice(0, 4).map(function (a) {
      return a.img ? '<div class="ad"><img src="' + K.img + a.img + '" alt="' + esc(a.name) + '" onerror="this.outerHTML=\'<div class=txt><small>동문광고</small><b>' + esc(a.name) + '</b><span>' + esc(a.copy) + '</span></div>\'"></div>'
        : '<div class="ad"><div class="txt"><small>동문사업 · 대표 ' + esc(a.owner) + '</small><b>' + esc(a.name) + '</b><span>' + esc(a.copy) + '</span></div></div>';
    }).join('');
    return [
      '<div class="pg cover"><small>KYUNGSHIN ALUMNI</small><div class="line"></div><b>경신<br>동문회지</b><span>견본호 · 전자책 뷰어 예시</span><div class="line"></div></div>',
      '<div class="pg"><h2>차례</h2><ul class="toc"><li><span>회장 인사말</span><span>3</span></li><li><span>2026 정기총회 · 경신인의 밤</span><span>4</span></li><li><span>동문사업 소개</span><span>5</span></li><li><span>동문광고</span><span>6</span></li><li><span>편집 후기</span><span>7</span></li></ul><span class="no">2</span></div>',
      '<div class="pg"><h2>회장 인사말</h2><p>이 자리에는 실제 동문회지의 회장 인사말이 들어갑니다.</p><p>동문회지 PDF를 올리면 이 견본 대신 실제 지면이 책처럼 넘어가며 보입니다.</p><span class="no">3</span></div>',
      '<div class="pg"><h2>' + e.tag + ' · ' + e.title + '</h2><p>' + e.desc + '</p><ul><li>일시: ' + e.when + '</li><li>장소: ' + e.where + '</li></ul><span class="no">4</span></div>',
      '<div class="pg"><h2>동문사업 소개</h2>' + K.ads.filter(function (a) { return a.type === 'biz'; }).map(function (a) { return '<p><b>' + esc(a.name) + '</b> (대표 ' + esc(a.owner) + ')<br>' + esc(a.copy) + '</p>'; }).join('') + '<span class="no">5</span></div>',
      '<div class="pg ads-pg"><h2>동문광고</h2>' + ads + '<span class="no">6</span></div>',
      '<div class="pg"><h2>편집 후기</h2><p>동문회지를 언제 어디서나 볼 수 있도록 전자책으로 함께 펴냅니다.</p><p>원고와 사진은 총동문회 사무국(' + K.footer.tel + ')으로 보내 주세요.</p><span class="no">7</span></div>',
      '<div class="pg cover"><small>경신 중·고등학교 총동문회</small><div class="line"></div><span>' + K.footer.addr + '<br>TEL ' + K.footer.tel + '</span></div>'
    ];
  }

  function freshBook() {
    if (flip) { try { flip.destroy(); } catch (e) {} flip = null; }
    var old = $('#book'); if (old) old.remove();
    var b = document.createElement('div'); b.id = 'book';
    $('#stage').insertBefore(b, $('#loading'));
    return b;
  }

  function opts() {
    // 화면(무대) 높이에 맞춰 책 크기 제한 — 컨트롤 버튼이 항상 보이도록
    var st = $('#stage'), maxH = Math.max(320, st.clientHeight - 48), maxW = Math.round(maxH * W / H);
    return { width: W, height: H, size: 'stretch', minWidth: 200, maxWidth: maxW, minHeight: Math.round(200 * H / W), maxHeight: maxH,
      showCover: true, maxShadowOpacity: 0.5, mobileScrollSupport: false, usePortrait: true };
  }

  function bind() {
    var upd = refresh;
    flip.on('flip', upd); flip.on('changeOrientation', upd); upd();
  }

  var rebuild = null;
  function showHTML(pages) {
    rebuild = function () { showHTML(pages); };
    W = 560; H = 790;
    var el = freshBook();
    el.innerHTML = pages.map(function (p) { return '<div class="page">' + p + '</div>'; }).join('');
    flip = new St.PageFlip(el, opts());
    flip.loadFromHTML(el.querySelectorAll('.page'));
    bind();
  }

  function showPDF(src) {
    $('#loading').classList.add('on');
    return pdfjsLib.getDocument(src).promise.then(function (pdf) {
      var urls = [], n = pdf.numPages, chain = Promise.resolve();
      for (var i = 1; i <= n; i++) (function (i) {
        chain = chain.then(function () { return pdf.getPage(i); }).then(function (page) {
          var vp = page.getViewport({ scale: 1 });
          if (i === 1) { W = Math.round(vp.width); H = Math.round(vp.height); }
          var scale = 1600 / vp.height, v = page.getViewport({ scale: scale });
          var c = document.createElement('canvas'); c.width = v.width; c.height = v.height;
          $('#loading').textContent = '동문회지를 불러오는 중… ' + i + ' / ' + n;
          return page.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () { urls.push(c.toDataURL('image/jpeg', 0.85)); });
        });
      })(i);
      return chain.then(function () {
        rebuild = function () { var el = freshBook(); flip = new St.PageFlip(el, opts()); flip.loadFromImages(urls); bind(); };
        rebuild();
      });
    }).catch(function (err) {
      alert('PDF를 열 수 없습니다: ' + err.message);
    }).finally(function () { $('#loading').classList.remove('on'); $('#loading').textContent = '동문회지를 불러오는 중…'; });
  }

  function pad(n) { return ('00' + n).slice(-3); }

  /* 쪽 이미지로 된 동문회지 — 보이는 쪽만 그때그때 불러옴(lazy) */
  function showImages(b) {
    rebuild = function () { showImages(b); };
    W = b.w || 1133; H = b.h || 1602;
    var el = freshBook(), html = '';
    for (var i = 1; i <= b.count; i++)
      html += '<div class="page"><img loading="lazy" decoding="async" src="' + b.dir + 'p' + pad(i) + '.jpg" alt="' + esc(b.issue) + ' ' + i + '쪽"></div>';
    el.innerHTML = html;
    flip = new St.PageFlip(el, opts());
    flip.loadFromHTML(el.querySelectorAll('.page'));
    bind();
  }

  function openBook(id) {
    var b = K.books.filter(function (x) { return x.id === id; })[0] || K.books[0];
    if (b.count) showImages(b);
    else if (b.pdf) showPDF(b.pdf);
    else showHTML(samplePages());
  }

  var sel = $('#bookSel');
  sel.innerHTML = K.books.map(function (b) { return '<option value="' + b.id + '">' + esc(b.title) + ' · ' + esc(b.issue) + '</option>'; }).join('');
  var q = new URLSearchParams(location.search).get('book');
  if (q) sel.value = q;
  sel.onchange = function () { openBook(sel.value); };
  $('#file').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    f.arrayBuffer().then(function (buf) { showPDF({ data: new Uint8Array(buf) }); });
  };

  $('#prev').onclick = function () { flip && flip.flipPrev(); };
  $('#next').onclick = function () { flip && flip.flipNext(); };
  $('#first').onclick = function () { flip && flip.turnToPage(0); refresh(); };
  $('#last').onclick = function () { flip && flip.turnToPage(flip.getPageCount() - 1); refresh(); };
  function refresh() {
    if (!flip) return;
    var i = flip.getCurrentPageIndex(), n = flip.getPageCount(), txt = (i + 1) + '';
    // 두 쪽 펼침일 때 '2–3' 처럼 표시
    if (flip.getOrientation && flip.getOrientation() === 'landscape' && i > 0 && i < n - 1) txt = (i + 1) + '–' + (i + 2);
    $('#num').textContent = txt + ' / ' + n;
  }
  /* 크기가 바뀌면(전체화면·화면 회전) 보던 쪽을 유지한 채 책을 다시 맞춤 */
  function relayout() {
    if (!flip || !rebuild) return;
    var at = 0; try { at = flip.getCurrentPageIndex(); } catch (e) {}
    rebuild();
    if (at) try { flip.turnToPage(at); } catch (e) {}
    refresh();
  }
  var rt; function relayoutSoon() { clearTimeout(rt); rt = setTimeout(relayout, 250); }
  window.addEventListener('resize', relayoutSoon);
  window.addEventListener('orientationchange', relayoutSoon);

  /* 전체화면 — 아이폰 사파리처럼 전체화면 기능이 없는 브라우저는 화면을 꽉 채우는 보기로 대신함 */
  var de = document.documentElement;
  var reqFS = de.requestFullscreen || de.webkitRequestFullscreen;
  var exitFS = document.exitFullscreen || document.webkitExitFullscreen;
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function setLabel() { $('#fs').textContent = (fsEl() || document.body.classList.contains('fsmode')) ? '✕ 닫기' : '⛶ 전체화면'; }
  $('#fs').onclick = function () {
    if (fsEl()) { exitFS.call(document); return; }
    if (document.body.classList.contains('fsmode')) { document.body.classList.remove('fsmode'); setLabel(); relayoutSoon(); return; }
    var p = null;
    if (reqFS) { try { p = reqFS.call(de); } catch (e) { p = null; } }
    var fallback = function () { document.body.classList.add('fsmode'); setLabel(); relayoutSoon(); window.scrollTo(0, 0); };
    if (!reqFS) fallback();
    else if (p && p.catch) p.catch(fallback);
  };
  document.addEventListener('fullscreenchange', function () { setLabel(); relayoutSoon(); });
  document.addEventListener('webkitfullscreenchange', function () { setLabel(); relayoutSoon(); });
  document.addEventListener('keydown', function (e) {
    if (!flip) return;
    if (e.key === 'ArrowRight') flip.flipNext();
    if (e.key === 'ArrowLeft') flip.flipPrev();
  });

  openBook(sel.value);
})();
