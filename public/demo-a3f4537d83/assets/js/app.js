/* MIEROOT 共通の動き：印（アイコン）の束と、左のメニュー。file:// でそのまま動く */
(function () {
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    minutes: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    danger: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
    warn: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6.5M12 16.3v.2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
    hand: '<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v5.5M17 10a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 15.5"/>',
    ai: '<path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z"/><path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    rule: '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>',
    phone: '<path d="M5 4h3.5l2 5-2.3 1.4a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    chat: '<path d="M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1 0-2-.2-2.9-.5L4 20l1.3-3.7A7 7 0 0 1 3.5 11.5C3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5z"/>',
    note: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6 6 0 0 1 3.5 6"/>',
    store: '<path d="M3.5 4h17l1 5.5h-19z"/><path d="M4.5 9.5V20h15V9.5M10 20v-5h4v5"/>',
    up: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    down: '<path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/>',
    good: '<path d="M7 10v11H3.5V10zM7 10l4-7a2 2 0 0 1 3 2.2L13 9h5.6a2 2 0 0 1 2 2.4l-1.5 7.6a2.5 2.5 0 0 1-2.4 2H7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
    right: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
    downchev: '<path d="m5.5 9 6.5 6.5L18.5 9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.4L4 8.5M4 3.5v5h5M4 13a8 8 0 0 0 14.6 4.4l1.4-1.9M20 20.5v-5h-5"/>',
    upload: '<path d="M12 15V3.5M7 8.5l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    yen: '<path d="M6 3.5l6 8.5 6-8.5M12 12v9M7 13.5h10M7 17.5h10"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
    lock: '<rect x="5.5" y="11" width="13" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
    building: '<path d="M4 21V5.5L12 3v18M12 9h8v12M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
    flag: '<path d="M5 21V4M5 4h12.5l-2.5 4 2.5 4H5"/>',
    wallet: '<path d="M4 7a2 2 0 0 1 2-2h12v4M4 7v11a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2z"/><path d="M16 14.5h.5"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    gift: '<rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3.5 8 4.5 9 8 12 8zM12 8s1.5-4.5 4-3.5S15 8 12 8z"/>',
    out: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    more: '<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>',
    // 議事録の画面で足した印
    swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5M3.5 3.5v5h5"/><path d="M12 7.5V12l3 2"/>',
    download: '<path d="M12 3.5V15M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>'
  };

  // <i data-i="home"></i> を SVG に置き換える
  function paint(root) {
    var els = (root || document).querySelectorAll('i[data-i]');
    for (var k = 0; k < els.length; k++) {
      var el = els[k], name = el.getAttribute('data-i');
      var cls = 'i' + (el.className ? ' ' + el.className : '');
      var svg = '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || '') + '</svg>';
      el.insertAdjacentHTML('afterend', svg);
      el.parentNode.removeChild(el);
    }
  }

  var ROUTE_MARK = '<svg class="logo-mark" viewBox="0 0 34 20" aria-hidden="true"><path d="M3 15 C 10 15, 12 5, 19 5 S 27 10, 31 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="3" cy="15" r="2.6" fill="currentColor"/><circle cx="19" cy="5" r="2.6" fill="currentColor"/><circle cx="31" cy="10" r="3.4" fill="#fff" stroke="currentColor" stroke-width="2.4"/></svg>';

  function side() {
    var host = document.getElementById('side');
    if (!host) return;
    var b = document.body;
    var page = b.getAttribute('data-page') || '';
    var root = b.getAttribute('data-root') || '';
    var s = root + 'screens/';
    var store = b.getAttribute('data-industry') === 'store';

    var nav = store ? [
      ['store', 'ホーム', s + '11_store-home.html', 'home'],
      ['', 'お客様カルテ', '#', 'users'],
      ['', '接客の記録', '#', 'note'],
      ['', '知らせ', '#', 'bell', '9'],
      ['', '商談の記録', '#', 'minutes'],
      ['', 'データのつながり', '#', 'plug'],
      ['', '設定', s + '10_settings-flow.html', 'sliders']
    ] : [
      ['home', 'ホーム', s + '01_president-home.html', 'home'],
      ['cases', '案件', s + '04_case-list.html', 'folder'],
      ['alerts', '知らせ', s + '06_alerts.html', 'bell', b.getAttribute('data-alerts') || '14'], // 見え方ごとの件数（部長は9件）
      ['minutes', '議事録', s + '12_minutes-list.html', 'minutes'],
      ['mail', 'メールの仕分け', s + '08_mail-sorting.html', 'mail', '6'],
      ['data', 'データのつながり', s + '09_data-connections.html', 'plug'],
      ['settings', '設定', s + '10_settings-flow.html', 'sliders']
    ];
    var active = { president: 'home', manager: 'home', case: 'cases', cases: 'cases' }[page] || page;

    var h = '';
    h += '<a class="logo" href="' + root + 'index.html" title="目次へ">' + ROUTE_MARK + '<span class="logo-word">MIEROOT</span></a>';
    h += '<div class="co"><div class="co-name">' + (store ? '株式会社ひかり宝飾' : '株式会社ミライ内装') + '</div><div class="co-meta">' + (store ? '宝飾店・6店舗' : '内装工事・東京／大阪') + '</div></div>';
    h += '<nav class="nav" aria-label="メニュー">';
    nav.forEach(function (n) {
      var on = n[0] && n[0] === active;
      h += '<a href="' + n[2] + '"' + (on ? ' class="on" aria-current="page"' : '') + '><i data-i="' + n[3] + '"></i>' + n[1] + (n[4] ? '<span class="cnt">' + n[4] + '</span>' : '') + '</a>';
    });
    h += '</nav>';
    if (!store) {
      h += '<div><div class="side-h">見え方を切り替える</div><div class="roles">';
      // いまの見え方に印を付ける。画面ごとに data-role（president／manager／staff）を渡す。無ければ社長
      var role = b.getAttribute('data-role') || { manager: 'manager', staff: 'staff' }[page] || 'president';
      h += '<a href="' + s + '01_president-home.html"' + (role === 'president' ? ' class="on"' : '') + '><i data-i="building"></i>社長</a>';
      h += '<a href="' + s + '02_manager-home.html"' + (role === 'manager' ? ' class="on"' : '') + '><i data-i="users"></i>部長</a>';
      h += '<a href="' + s + '03_staff-mobile.html"' + (role === 'staff' ? ' class="on"' : '') + '><i data-i="user"></i>担当者</a>';
      h += '</div></div>';
    } else {
      h += '<div><div class="side-h">ほかの業種の例</div><div class="roles"><a href="' + s + '01_president-home.html"><i data-i="building"></i>内装工事の会社</a></div></div>';
    }
    var who = (b.getAttribute('data-user') || '大森 正樹|社長').split('|');
    h += '<div class="side-foot"><span class="av">' + who[0].charAt(0) + '</span><div><div class="sm b">' + who[0] + '</div><div class="xs muted">' + who[1] + '</div></div></div>';
    host.innerHTML = h;
  }

  // 役に立った／外れ を押せるように
  function feedback() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('.fb') : null;
      if (!t) return;
      var grp = t.parentNode.querySelectorAll('.fb');
      for (var k = 0; k < grp.length; k++) grp[k].classList.remove('on');
      t.classList.add('on');
    });
  }

  // 画面の中のタブ：<a class="tab" data-tab="sum" href="#sum"> と <div class="tabp" id="p-sum">。URL の #sum でも開ける
  function tabs() {
    var links = document.querySelectorAll('[data-tab]');
    if (!links.length) return;
    function show(id) {
      var hit = false;
      for (var k = 0; k < links.length; k++) if (links[k].getAttribute('data-tab') === id) hit = true;
      if (!hit) return;
      for (var j = 0; j < links.length; j++) {
        var l = links[j], on = l.getAttribute('data-tab') === id;
        l.classList.toggle('on', on);
        var p = document.getElementById('p-' + l.getAttribute('data-tab'));
        if (p) p.classList.toggle('on', on);
      }
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-tab]') : null;
      if (!t) return;
      e.preventDefault();
      show(t.getAttribute('data-tab'));
    });
    if (location.hash) show(location.hash.slice(1));
  }

  // URL の #rec などを body の印（h-rec）にする。画面の状態を切り替えて見せるため
  function hashState() {
    function apply() {
      var c = document.body.className.replace(/\bh-[\w-]+/g, '').trim();
      document.body.className = c + (location.hash ? ' h-' + location.hash.slice(1) : '');
    }
    apply();
    window.addEventListener('hashchange', apply);
  }

  // すべてのチェックが付くまで押せないボタン（録音の同意の確認）。data-gate と data-gate-src を同じ名前でつなぐ
  function gate() {
    var btns = document.querySelectorAll('[data-gate]');
    for (var k = 0; k < btns.length; k++) (function (btn) {
      var name = btn.getAttribute('data-gate');
      var src = document.querySelector('[data-gate-src="' + name + '"]');
      var left = document.querySelector('[data-gate-left="' + name + '"]');
      if (!src) return;
      function upd() {
        var cbs = src.querySelectorAll('input[type=checkbox]'), n = 0;
        for (var j = 0; j < cbs.length; j++) {
          if (!cbs[j].checked) n++;
          var lab = cbs[j].closest('label');
          if (lab) lab.classList.toggle('ok', cbs[j].checked);
        }
        btn.disabled = n > 0;
        if (left) left.textContent = n > 0 ? 'あと ' + n + ' つ確かめると、録音を始められます' : '確かめました。録音を始められます';
      }
      src.addEventListener('change', upd);
      upd();
    })(btns[k]);
  }

  side();
  paint();
  feedback();
  tabs();
  hashState();
  gate();
  window.MIE = { paint: paint };
})();
