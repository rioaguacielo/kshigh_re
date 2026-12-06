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
        '<div class="gallery">' + [1, 2, 3, 4].map(function () { return '<div>행사 사진</div>'; }).join('') + '</div></div></section>';
  }

  function bizCards() {
    return K.ads.filter(function (a) { return a.type === 'biz'; }).map(function (a) {
      return '<div class="biz"><span class="k">동문 기업</span><h4>' + esc(a.name) + '</h4><p>대표 ' + esc(a.owner) + '</p><p>' + esc(a.copy) + '</p></div>';
    }).join('') + '<a class="biz add" href="#/contact"><b>+ 동문사업 등록하기</b><p>동문 업체를 소개하고 하단 동문광고에도 노출하세요</p></a>';
  }

  var BOARDS = { notice: 1, event: 1, jobs: 1, family: 1, free: 1, news: 1, account: 1, fnotice: 1, fbylaws: 1, faccount: 1 };
  var GALLERY = { album: 1, photo: 1, campus: 1 };

  function boardTable(id) {
    var rows = id === 'notice' ? K.notices : [];
    if (!rows.length) return '<table class="tbl"><tr><th>번호</th><th>제목</th><th>작성일</th></tr></table><p class="ph" style="margin-top:16px">기존 사이트 게시글을 옮겨 올 자리입니다.</p>';
    return '<table class="tbl"><tr><th style="width:70px">번호</th><th>제목</th><th style="width:120px">작성일</th></tr>' +
      rows.map(function (n, i) { return '<tr><td>' + (n.hot ? '<span class="badge">중요</span>' : rows.length - i) + '</td><td class="l">' + esc(n.t) + '</td><td>' + n.d + '</td></tr>'; }).join('') + '</table>';
  }

  function subContent(m, s) {
    var id = s.id;
    if (BOARDS[id]) return boardTable(id);
    if (GALLERY[id]) return '<div class="gallery">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function () { return '<div>사진</div>'; }).join('') + '</div>';
    if (id === 'history') return '<ul class="timeline"><li><b>1885</b><span>언더우드 선교사가 세운 학당에서 경신의 역사가 시작됨</span></li><li><b>…</b><span>기존 사이트 연혁 내용을 연도별로 정리해 옮길 예정입니다.</span></li></ul>';
    if (id === 'biz') return '<p>경신 동문이 운영하는 업체입니다. 등록된 업체는 사이트 하단 <b>동문광고</b>에도 흐르며 노출됩니다.</p><div class="biz-grid" style="margin-top:20px">' + bizCards() + '</div>';
    if (id === 'map') return '<dl class="info-box"><dt>주소</dt><dd>' + K.footer.addr + '</dd><dt>전화</dt><dd>' + K.footer.tel + '</dd><dt>팩스</dt><dd>' + K.footer.fax + '</dd><dt>이메일</dt><dd>' + K.footer.mail + '</dd></dl>' +
      '<div style="margin-top:18px;border-radius:12px;overflow:hidden;border:1px solid var(--line)"><iframe title="지도" src="https://maps.google.com/maps?q=' + encodeURIComponent('서울 종로구 창경궁로 293-1') + '&z=16&output=embed" style="width:100%;height:360px;border:0" loading="lazy"></iframe></div>';
    if (id === 'feeguide' || id === 'feepay') return '<dl class="info-box"><dt>회비 계좌</dt><dd>' + K.footer.bank + '</dd><dt>문의</dt><dd>사무국 ' + K.footer.tel + '</dd></dl><p class="ph" style="margin-top:16px">' + (id === 'feepay' ? '온라인 회비 납부(카드·간편결제) 화면 자리입니다.' : '연회비·종신회비 등 납부 안내 내용을 옮길 자리입니다.') + '</p>';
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
      $('#tabBody').innerHTML = b.dataset.k === 'notice' ? noticeList(K.notices) : '<p class="empty">기존 사이트 게시글을 옮겨 올 자리입니다.</p>';
    };
  }
  window.addEventListener('hashchange', function () { if (location.hash !== '#top') route(); });
  route();

  var top = $('#totop');
  top.onclick = function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 400); });
})();
