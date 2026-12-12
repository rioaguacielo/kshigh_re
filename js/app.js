(function () {
  var K = window.KS, $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return n.toLocaleString('ko-KR'); };

  function subHref(m, s) { return s.ext || s.href || ('#/' + m.id + '/' + s.id); }
  function subAttr(s) { return s.ext ? ' target="_blank" rel="noopener"' : ''; }

  /* ---------- header / nav ---------- */
  $('#util').innerHTML = K.util.map(function (u) { return '<a href="' + u.h + '">' + u.t + '</a>'; }).join('');
  $('#gnb').innerHTML = K.menu.map(function (m) {
    return '<a data-m="' + m.id + '" href="' + subHref(m, m.sub[0]) + '">' + m.t + (m.isNew ? '<span class="new">N</span>' : '') + '</a>';
  }).join('');
  $('#megaIn').innerHTML = K.menu.map(function (m) {
    return '<div><h4>' + m.t + '</h4>' + m.sub.map(function (s) { return '<a href="' + subHref(m, s) + '"' + subAttr(s) + '>' + s.t + (s.ext ? ' ↗' : '') + '</a>'; }).join('') + '</div>';
  }).join('');
  var mega = $('#mega');
  $('#gnb').addEventListener('mouseenter', function () { mega.classList.add('show'); });
  $('.hd').addEventListener('mouseleave', function () { mega.classList.remove('show'); });

  $('#drawerIn').innerHTML = '<div class="d-util">' + K.util.map(function (u) { return '<a href="' + u.h + '">' + u.t + '</a>'; }).join('') + '</div>' +
    K.menu.map(function (m) {
      return '<details><summary>' + m.t + '</summary>' + m.sub.map(function (s) { return '<a href="' + subHref(m, s) + '"' + subAttr(s) + '>' + s.t + '</a>'; }).join('') + '</details>';
    }).join('');
  var drawer = $('#drawer');
  $('#burger').onclick = function () { drawer.classList.add('open'); };
  drawer.onclick = function (e) { if (e.target === drawer || e.target.tagName === 'A') drawer.classList.remove('open'); };

  /* ---------- flowing ads ---------- */
  function adHtml(a) {
    var inner = a.img
      ? '<img src="' + K.img + esc(a.img) + '" alt="' + esc(a.name + ' ' + a.copy) + '" onerror="this.outerHTML=\'<div class=txt><small>동문광고</small><b>' + esc(a.name) + '</b><span>' + esc(a.copy) + '</span></div>\'">'
      : '<div class="txt"><small>동문사업' + (a.owner ? ' · 대표 ' + esc(a.owner) : '') + '</small><b>' + esc(a.name) + '</b><span>' + esc(a.copy) + '</span></div>';
    var ext = /^https?:/.test(a.href);
    return '<a class="ad" href="' + esc(a.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' title="' + esc(a.name) + '">' + inner + '</a>';
  }
  var adList = K.ads.map(adHtml).join('') + '<a class="ad add" href="#/find/biz"><div class="txt"><small>광고 문의</small><b>동문광고 모집 중</b><span>사무국 ' + K.footer.tel + '</span></div></a>';
  $('#adRail').innerHTML = adList + adList; // 두 번 이어 붙여 끊김 없이 흐르게

  /* ---------- footer ---------- */
  var f = K.footer;
  $('#ftBody').innerHTML = '<p><b>' + f.name + '</b></p><p>' + f.addr + '</p><p>TEL ' + f.tel + ' · FAX ' + f.fax + ' · E-mail ' + f.mail + '</p><p>회비계좌 ' + f.bank + '</p>';

  /* ---------- pages ---------- */
  function noticeList(items) {
    return '<ul class="list">' + items.map(function (n) {
      return '<li>' + (n.hot ? '<span class="badge">중요</span>' : '') + '<a class="t" href="#/board/notice">' + esc(n.t) + '</a><span class="d">' + n.d + '</span></li>';
    }).join('') + '</ul>';
  }

  function home() {
    var e = K.event;
    var quick = [
      ['📒', '회원수첩', '#/find/members'], ['💳', '회비납부', '#/fee/feepay'], ['🏢', '동문사업', '#/find/biz'],
      ['🕊️', '경조사', '#/board/family'], ['📖', '동문회지', 'ebook.html'], ['🎓', '장학재단', '#/found/fnotice']
    ];
    return '' +
      '<section class="hero"><div class="wrap"><div>' +
        '<span class="eyebrow">SINCE 1885 · KYUNGSHIN ALUMNI ASSOCIATION</span>' +
        '<h1>1885년부터 이어온 이름,<br><em>다시 하나 되는</em> 경신 동문</h1>' +
        '<p>경신 중·고등학교 총동문회는 모교와 동문을 잇고<br>후배들의 내일을 함께 준비합니다.</p>' +
        '<div class="cta"><a class="btn gold" href="#/join">동문 회원가입</a><a class="btn line" href="#/assoc/greeting">총동문회 소개</a></div>' +
      '</div>' +
      '<div class="evcard"><span class="tag">' + e.tag + '</span><h3>' + e.title + '</h3><p class="desc">' + e.desc + '</p>' +
        '<dl><dt>일시</dt><dd>' + e.when + '</dd><dt>장소</dt><dd>' + e.where + '</dd></dl>' +
        '<div class="cta" style="margin-top:20px"><a class="btn gold" href="#/board/notice">행사 안내 보기</a></div></div>' +
      '</div></section>' +

      '<div class="quick wrap"><ul>' + quick.map(function (q) {
        return '<li><a href="' + q[2] + '"><span class="ic">' + q[0] + '</span>' + q[1] + '</a></li>';
      }).join('') + '</ul></div>' +

      '<section class="sec"><div class="wrap grid-main">' +
        '<div class="card"><div class="sec-h" style="margin-bottom:8px"><h2><small>NEWS</small>동문회 소식</h2><a href="#/board/notice">더보기 +</a></div>' +
          '<div class="tabs" id="tabs"><button class="on" data-k="notice">공지사항</button><button data-k="event">행사/모임</button><button data-k="family">경조사</button><button data-k="jobs">동문일터</button></div>' +
          '<div id="tabBody">' + noticeList(K.notices) + '</div></div>' +
        '<div class="card login"><h3>회원 로그인</h3>' +
          '<input placeholder="아이디" aria-label="아이디"><input type="password" placeholder="비밀번호" aria-label="비밀번호">' +
          '<a class="btn navy" href="#/login">로그인</a>' +
          '<div class="lk"><a href="#/login">아이디/비밀번호 찾기</a><a href="#/join">회원가입</a></div>' +
          '<div class="mymenu"><a href="#/find/members">회원수첩</a><a href="#/login">내가본회원</a><a href="#/login">내 메모</a><a href="#/login">내 회원메모</a><a href="#/board/event">행사참석</a><a href="#/find/members">주변회원</a></div>' +
          '<div class="stats"><div><small>전체 회원</small><b>' + fmt(K.stats.members) + '</b></div><div><small>누적 방문</small><b>' + fmt(K.stats.visitors) + '</b></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec gray"><div class="wrap"><div class="sec-h"><h2><small>ALUMNI BUSINESS</small>동문사업</h2><a href="#/find/biz">전체보기 +</a></div>' +
        '<div class="biz-grid">' + bizCards() + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="ebook-promo">' +
        (K.books[0].count ? '<a class="book3d img" href="ebook.html?book=' + K.books[0].id + '"><img src="' + K.books[0].dir + 'p001.jpg" alt="' + esc(K.books[0].title + ' ' + K.books[0].issue) + ' 표지"></a>'
          : '<div class="book3d"><small>KYUNGSHIN</small><b>경신<br>동문회지</b><span>전자책으로 만나는 동문 소식</span></div>') +
        '<div><small style="color:var(--gold);font-weight:700;letter-spacing:.1em">동문회지 「' + esc(K.books[0].title) + '」 ' + esc(K.books[0].issue) + '</small><h2>동문회지, 이제 화면에서 넘겨 보세요</h2><p>책장을 넘기듯 동문회지를 읽을 수 있는 전자책 뷰어를 새로 마련했습니다.<br>PC와 휴대폰 모두에서 확대·전체화면으로 볼 수 있습니다.</p>' +
        '<a class="btn navy" href="ebook.html?book=' + K.books[0].id + '">최신호 읽기 →</a></div>' +
      '</div></div></section>' +

      '<section class="sec gray"><div class="wrap"><div class="sec-h"><h2><small>GALLERY</small>행사앨범</h2><a href="#/board/album">더보기 +</a></div>' +
        gallery((C.album || []).filter(function (g, i, a) { return a.findIndex(function (x) { return x.t === g.t; }) === i; }).slice(0, 4)) + '</div></section>';
  }

  function bizCards() {
    return K.ads.filter(function (a) { return a.type === 'biz'; }).map(function (a) {
      return '<div class="biz"><span class="k">동문 기업</span><h4>' + esc(a.name) + '</h4><p>대표 ' + esc(a.owner) + '</p><p>' + esc(a.copy) + '</p></div>';
    }).join('') + '<a class="biz add" href="#/contact"><b>+ 동문사업 등록하기</b><p>동문 업체를 소개하고 하단 동문광고에도 노출하세요</p></a>';
  }

  var C = window.KSC || {};
  var MEMBER_ONLY = { family: '경조사', free: '자유게시판', news: '동문회보', account: '회계결산보고', chat: '대화방' };

  function imgs(list, alt) {
    return (list || []).map(function (u) { return '<img class="doc-img" src="' + u + '" alt="' + alt + '" loading="lazy" referrerpolicy="no-referrer">'; }).join('');
  }

  function boardTable(id) {
    var bd = (C.boards || {})[id];
    var rows = bd ? bd.rows : [];
    if (!rows.length) return '<p class="ph">기존 사이트 게시글을 옮겨 올 자리입니다.</p>';
    var total = bd.total || rows.length, n = total;
    return '<p class="count">전체 <b>' + total + '</b>개의 글 · 최근 글 ' + rows.length + '개</p>' +
      '<table class="tbl"><tr><th style="width:70px">번호</th><th>제목</th><th style="width:120px">작성일</th></tr>' +
      rows.map(function (r) { return '<tr><td>' + (r.n ? '<span class="badge">공지</span>' : n--) + '</td><td class="l">' + esc(r.t) + '</td><td>' + r.d + '</td></tr>'; }).join('') + '</table>' +
      (total > rows.length ? '<p class="more-note">지난 글은 기존 사이트에서 함께 옮겨 옵니다.</p>' : '');
  }

  function gallery(list) {
    if (!list || !list.length) return '<p class="ph">사진을 옮겨 올 자리입니다.</p>';
    return '<div class="gallery photos">' + list.map(function (g) {
      return '<figure><img src="' + g.img + '" alt="' + esc(g.t) + '" loading="lazy" referrerpolicy="no-referrer"><figcaption><b>' + esc(g.t) + '</b><span>' + g.d + '</span></figcaption></figure>';
    }).join('') + '</div>';
  }

  function memberOnly(name) {
    return '<div class="lock"><b>회원 전용 게시판</b><p>「' + name + '」은 동문 회원 정보가 담긴 곳이라 로그인한 동문만 볼 수 있습니다.</p><a class="btn navy" href="#/login">로그인</a></div>';
  }

  function bylaws(lines) {
    var h = '<div class="bylaws">';
    (lines || []).forEach(function (l) {
      if (/^제\d+장/.test(l)) h += '<h3>' + esc(l) + '</h3>';
      else if (/^제\d+조/.test(l) && l.length < 40) h += '<h4>' + esc(l) + '</h4>';
      else h += '<p>' + esc(l) + '</p>';
    });
    return h + '</div>';
  }

  function historyView() {
    var H = C.history || [], E = C.eras || [];
    var key = { '1885': 1, '1905': 1, '1955.04.01': 1, '1976.10.16': 1, '2003.11.14': 1 };
    function era(y) { y = parseInt(y, 10); return y <= 1910 ? 0 : y <= 1970 ? 1 : y <= 2000 ? 2 : 3; }
    var yrs = new Date().getFullYear() - 1885;
    var h = '<div class="hist-hero"><div><span>SINCE 1885</span><h3>' + yrs + '년, 경신이 걸어온 길</h3><p>1885년 언더우드(원두우) 선교사가 세운 학당에서 시작해, 정동·연지동·정릉동을 거쳐 혜화동에 이르기까지.</p></div>' +
      '<dl><div><dt>개교</dt><dd>1885</dd></div><div><dt>교명 제정</dt><dd>1905</dd></div><div><dt>혜화동 이전</dt><dd>1955</dd></div></dl></div>';
    h += '<nav class="era-nav">' + E.map(function (e, i) { return '<a href="javascript:void(0)" data-era="' + i + '"><b>' + e[0] + '</b>' + e[1] + '</a>'; }).join('') + '</nav>';
    E.forEach(function (e, i) {
      var items = H.filter(function (x) { return era(x[0]) === i; });
      h += '<section class="era" id="era' + i + '"><header><span>' + e[0] + '</span><h3>' + e[1] + '</h3><p>' + e[2] + '</p></header><ol class="tl">' +
        items.map(function (x) {
          var d = x[0].split('.'), y = d[0], md = d.slice(1).join('.');
          return '<li class="' + (key[x[0]] ? 'key' : '') + '"><div class="when"><b>' + y + '</b>' + (md ? '<small>' + md + '</small>' : '') + '</div><div class="what">' + esc(x[1]).replace(' / ', '<br>') + '</div></li>';
        }).join('') + '</ol></section>';
    });
    return h;
  }

  function mottoView() {
    var M = C.motto2 || {};
    return '<div class="motto-hero"><span>校訓 · 교훈</span><strong>' + esc(M.motto || '') + '</strong><p>1885년부터 이어 온 경신 교육의 바탕입니다</p></div>' +
      '<h3 class="sec-t">교육목표</h3><ol class="goal-grid">' + (M.goals || []).map(function (g, i) { return '<li><em>' + ('0' + (i + 1)).slice(-2) + '</em><span>' + esc(g) + '</span></li>'; }).join('') + '</ol>' +
      '<h3 class="sec-t">생활지도의 기본방향</h3><div class="guide">' + (M.guide || []).map(function (g, i) {
        return '<div class="gd"><div class="gd-h"><em>' + (i + 1) + '</em><b>' + esc(g[0]) + '</b></div><ul>' + g[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>';
  }

  function scoreCard(sc, title, cls) {
    if (!sc) return '';
    return '<figure class="score ' + (cls || '') + '"><figcaption><b>' + title + '</b><span>' + esc(sc.meta) + '</span></figcaption>' +
      '<button class="score-img" data-zoom="' + sc.img + '" aria-label="' + title + ' 악보 크게 보기"><span class="crop"><img src="' + sc.img + '" alt="' + title + ' 악보" referrerpolicy="no-referrer"></span></button>' +
      '<p class="zoom-hint">악보를 누르면 크게 볼 수 있습니다</p></figure>';
  }

  function songView() {
    return scoreCard((C.scores || {}).song, '경신 교가', 'song') +
      '<h3 class="sec-t">경신의 상징</h3><div class="symbols">' + (C.symbols || []).map(function (s) {
        return '<div class="sym"><div class="ph-crop"><img src="' + s.img + '" alt="' + s.k + ' ' + s.v + '" referrerpolicy="no-referrer"></div><span>' + s.k + '</span><b>' + s.v + '</b></div>';
      }).join('') + '</div>';
  }

  function openZoom(src) {
    var z = document.createElement('div'); z.className = 'zoom';
    z.innerHTML = '<img src="' + src + '" alt="" referrerpolicy="no-referrer"><button aria-label="닫기">×</button>';
    z.onclick = function () { z.remove(); };
    document.body.appendChild(z);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-zoom]'); if (b) openZoom(b.dataset.zoom); });
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-era]'); if (a) { var el = document.getElementById('era' + a.dataset.era); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); } });

  function greetingView() {
    var G = C.greeting; if (!G) return '';
    var body = G.paras.slice(1, -1);
    return '<article class="letter"><div class="letter-top"><img src="' + (C.emblem || G.photo) + '" alt="경신 교표" referrerpolicy="no-referrer"><div><span>GREETING</span><h3>' + esc(G.paras[0]) + '</h3></div></div>' +
      '<blockquote>‘총동문회 활성화’를 최우선 과제로 삼겠습니다.</blockquote>' +
      body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<footer><span>' + esc(G.paras[G.paras.length - 1]) + '</span><b>경신중·고등학교 총동문회장</b></footer></article>';
  }

  function officersView() {
    return '<p class="lead-s">2026년 총동문회를 이끄는 회장단입니다.</p><div class="off-grid">' + (C.officers || []).map(function (o, i) {
      return '<div class="off2' + (i === 0 ? ' head' : '') + '"><div class="av">' + o[2].charAt(0) + '</div><span>' + o[0] + '</span><b>' + o[2] + '</b><em>' + o[1] + ' 졸업</em></div>';
    }).join('') + '</div><p class="note-s">개인정보 보호를 위해 이름 가운데 글자를 가렸습니다.</p>';
  }

  function chips(names) { return names.split(',').map(function (n) { return '<i>' + esc(n.trim()) + '</i>'; }).join(''); }

  function directorsView() {
    var D = (C.directors || []).slice(1);
    return D.map(function (g) {
      var cnt = g.rows.reduce(function (a, r) { return a + r[2].split(',').length; }, 0);
      return '<section class="dir-g"><header><h3>' + g.title + '</h3><span>' + cnt + '명</span></header>' +
        g.rows.map(function (r) { var showRole = g.rows.some(function (x) { return x[1] !== g.rows[0][1]; }); return '<div class="dir-row"><b>' + r[0] + '</b><div class="chips">' + (showRole ? '<em>' + r[1] + '</em>' : '') + chips(r[2]) + '</div></div>'; }).join('') + '</section>';
    }).join('') + '<p class="note-s">역대 회장은 「역대회장」 메뉴에서 볼 수 있습니다. 이름 가운데 글자는 가렸습니다.</p>';
  }

  function pastpresView() {
    var R = (C.directors && C.directors[0] ? C.directors[0].rows : []).slice().sort(function (a, b) { return parseInt(a[1]) - parseInt(b[1]); });
    return '<p class="lead-s">경신총동문회를 이끌어 온 역대 회장입니다.</p><div class="pres-grid">' + R.map(function (r) {
      return '<div class="pres"><span>' + r[1].replace(' 회장', '') + '</span><b>' + r[2] + '</b><em>' + r[0] + '</em></div>';
    }).join('') + '</div>';
  }

  function orgView() {
    return '<div class="org">' +
      '<div class="org-row"><div class="node side">역대회장</div><div class="node top">총동문회장</div><div class="node side alt">명예회장</div></div>' +
      '<div class="org-row"><div class="sp"></div><div class="node">수석부회장</div><div class="node side alt2">감사</div></div>' +
      '<div class="org-row"><div class="sp"></div><div class="node">사무총장</div><div class="sp"></div></div>' +
      '<div class="org-row"><div class="sp"></div><div class="node light">간사</div><div class="sp"></div></div></div>' +
      '<dl class="org-desc"><div><dt>총동문회장</dt><dd>본회를 대표하고 회무를 총괄합니다.</dd></div><div><dt>수석부회장</dt><dd>회장을 보좌하고, 회장이 궐위되면 직무를 대행합니다.</dd></div><div><dt>감사</dt><dd>본회의 운영과 회계를 감사합니다.</dd></div><div><dt>사무총장</dt><dd>회장을 보좌하며 회무 전반을 관장합니다.</dd></div><div><dt>명예회장</dt><dd>직전 회장이 맡아 회장의 직무에 협조하고 자문합니다.</dd></div><div><dt>역대회장</dt><dd>임기를 마친 역대 회장은 당연직 고문이 됩니다.</dd></div></dl>';
  }

  function bylawsView(lines) {
    var ch = [], cur = null;
    (lines || []).forEach(function (l) { if (/^제\d+장/.test(l)) { cur = { t: l.replace(/\s/g, '').replace(/^(제\d+장)/, '$1 '), items: [] }; ch.push(cur); } else if (cur) cur.items.push(l); });
    return '<p class="lead-s">총 ' + ch.length + '장으로 이루어진 경신총동문회 회칙입니다. 장 제목을 누르면 내용이 펼쳐집니다.</p><div class="acc">' + ch.map(function (c, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(c.t) + '</summary><div>' + c.items.map(function (l) {
        return /^제\d+조/.test(l) && l.length < 40 ? '<h4>' + esc(l) + '</h4>' : '<p>' + esc(l) + '</p>';
      }).join('') + '</div></details>';
    }).join('') + '</div>';
  }

  function subContent(m, s) {
    var id = s.id;
    if (MEMBER_ONLY[id]) return memberOnly(MEMBER_ONLY[id]);
    if (id === 'album' || id === 'photo') return gallery(C[id]);
    if ((C.boards || {})[id]) return boardTable(id);
    if (id === 'history') return historyView();
    if (id === 'motto') return mottoView();
    if (id === 'song') return songView();
    if (id === 'campus') return imgs(C.campus, '모교 전경');
    if (id === 'cheer') return scoreCard((C.scores || {}).cheer, '경신 응원가', 'cheer');
    if (id === 'org') return orgView();
    if (id === 'greeting') return greetingView();
    if (id === 'officers') return officersView();
    if (id === 'directors') return directorsView();
    if (id === 'pastpres') return pastpresView();
    if (id === 'bylaws') return bylawsView(C.bylaws);
    if (id === 'biz') return '<p>경신 동문이 운영하는 업체입니다. 등록된 업체는 사이트 하단 <b>동문광고</b>에도 흐르며 노출됩니다.</p><div class="biz-grid" style="margin-top:20px">' + bizCards() + '</div>';
    if (id === 'map') return '<dl class="info-box"><dt>주소</dt><dd>' + K.footer.addr + '</dd><dt>전화</dt><dd>' + K.footer.tel + '</dd><dt>팩스</dt><dd>' + K.footer.fax + '</dd><dt>이메일</dt><dd>' + K.footer.mail + '</dd>' +
      (C.transit ? '<dt>지하철</dt><dd>' + C.transit.subway.join(', ') + '</dd><dt>버스 정류장</dt><dd>' + C.transit.bus.join(', ') + '</dd>' : '') + '</dl>' +
      '<div style="margin-top:18px;border-radius:12px;overflow:hidden;border:1px solid var(--line)"><iframe title="지도" src="https://maps.google.com/maps?q=' + encodeURIComponent('서울 종로구 창경궁로 293-1') + '&output=embed" width="100%" height="340" style="border:0" loading="lazy"></iframe></div>' +
      (C.parking ? '<h3>주변 주차장</h3><ul class="check">' + C.parking.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '');
    if (id === 'feeguide' || id === 'feepay') {
      var f = C.fee || { guide: [], kinds: [] };
      return '<div class="fee-cards">' + f.kinds.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div>' +
        '<dl class="info-box"><dt>입금 계좌</dt><dd>' + K.footer.bank + '</dd><dt>문의</dt><dd>사무국 ' + K.footer.tel + '</dd></dl>' +
        (f.note ? '<p class="more-note">※ ' + f.note + '</p>' : '') +
        (id === 'feeguide' ? '<h3>회비 납부 안내</h3><ol class="num">' + f.guide.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol>' :
          '<div class="lock"><b>온라인 회비 납부</b><p>로그인하면 카드·휴대폰으로 회비를 내고 납부 내역을 바로 확인할 수 있습니다.</p><a class="btn navy" href="#/login">로그인</a></div>');
    }
    if (id === 'members') return '<div class="card" style="display:flex;gap:8px;flex-wrap:wrap"><input style="flex:1;min-width:160px;border:1px solid var(--line);border-radius:8px;padding:10px" placeholder="이름 검색"><input style="width:120px;border:1px solid var(--line);border-radius:8px;padding:10px" placeholder="기수"><button class="btn navy">검색</button></div><p class="ph" style="margin-top:16px">회원수첩은 로그인한 동문만 볼 수 있습니다.</p>';
    if (id === 'archive') return '<p>지난 동문회지를 전자책으로 볼 수 있습니다.</p><div class="biz-grid" style="margin-top:16px">' + K.books.map(function (b) { return '<a class="biz" href="ebook.html?book=' + b.id + '">' + (b.count ? '<img src="' + b.dir + 'p001.jpg" alt="" style="border-radius:6px;margin-bottom:8px;box-shadow:0 6px 16px rgba(0,0,0,.15)">' : '') + '<span class="k">' + esc(b.issue) + '</span><h4>' + esc(b.title) + '</h4><p>전자책으로 보기 →</p></a>'; }).join('') + '</div>';
    return '<p class="ph">기존 사이트의 「' + s.t + '」 내용을 새 디자인에 맞춰 옮겨 올 자리입니다.</p>';
  }

  function sub(m, s) {
    return '<section class="subhero"><div class="wrap"><small>경신총동문회 · ' + m.t + '</small><h1>' + m.t + '</h1></div></section>' +
      '<div class="wrap subwrap"><aside class="lnb"><h3>' + m.t + '</h3>' + m.sub.map(function (x) {
        return '<a class="' + (x.id === s.id ? 'on' : '') + '" href="' + subHref(m, x) + '"' + subAttr(x) + '>' + x.t + (x.ext ? ' ↗' : '') + '</a>';
      }).join('') + '</aside>' +
      '<div class="content"><p class="crumb">홈 › ' + m.t + ' › ' + s.t + '</p><h2>' + s.t + '</h2>' + subContent(m, s) + '</div></div>';
  }

  function simple(title, body) {
    return '<section class="subhero"><div class="wrap"><small>경신총동문회</small><h1>' + title + '</h1></div></section><div class="wrap" style="padding:40px 20px 70px"><div class="content">' + body + '</div></div>';
  }

  var SIMPLE = {
    sitemap: function () {
      return simple('사이트맵', '<div class="sitemap">' + K.menu.map(function (m) {
        return '<div><h4>' + m.t + '</h4>' + m.sub.map(function (s) { return '<a href="' + subHref(m, s) + '"' + subAttr(s) + '>' + s.t + '</a>'; }).join('') + '</div>';
      }).join('') + '</div>');
    },
    faq: function () { return simple('자주묻는질문', '<p class="ph">자주 묻는 질문을 옮길 자리입니다.</p>'); },
    login: function () { return simple('로그인', '<div class="card login" style="max-width:420px;margin:0 auto"><input placeholder="아이디"><input type="password" placeholder="비밀번호"><a class="btn navy" href="#/">로그인</a><div class="lk"><a href="#/login">아이디/비밀번호 찾기</a><a href="#/join">회원가입</a></div></div>'); },
    join: function () { return simple('회원가입', '<p class="ph">동문 인증(기수·성명) 후 가입하는 화면 자리입니다.</p>'); },
    contact: function () { return simple('문의/건의', '<dl class="info-box"><dt>전화</dt><dd>' + K.footer.tel + '</dd><dt>이메일</dt><dd>' + K.footer.mail + '</dd></dl>'); },
    policy: function () { return simple('개인정보 취급방침', '<p class="ph">기존 사이트의 개인정보 취급방침을 옮길 자리입니다.</p>'); }
  };

  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var html, mid = null;
    if (!p[0]) html = home();
    else if (SIMPLE[p[0]]) html = SIMPLE[p[0]]();
    else {
      var m = K.menu.filter(function (x) { return x.id === p[0]; })[0];
      if (m) {
        var s = m.sub.filter(function (x) { return x.id === p[1]; })[0] || m.sub[0];
        html = sub(m, s); mid = m.id;
      } else html = home();
    }
    $('#view').innerHTML = html;
    document.querySelectorAll('#gnb a').forEach(function (a) { a.classList.toggle('on', a.dataset.m === mid); });
    mega.classList.remove('show');
    window.scrollTo(0, 0);
    var tabs = $('#tabs');
    if (tabs) tabs.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      tabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var k = b.dataset.k, bd = (C.boards || {})[k];
      $('#tabBody').innerHTML = k === 'notice' ? noticeList(K.notices) : k === 'family' ? '<p class="empty">경조사는 로그인한 동문만 볼 수 있습니다.</p>' : bd ? noticeList(bd.rows.slice(0, 7).map(function (r) { return { t: r.t, d: r.d, hot: r.n }; })) : '<p class="empty">기존 사이트 게시글을 옮겨 올 자리입니다.</p>';
    };
  }
  window.addEventListener('hashchange', function () { if (location.hash !== '#top') route(); });
  route();

  var top = $('#totop');
  top.onclick = function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 400); });
})();
