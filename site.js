/* UNEX — storefront logic */
(function () {
  'use strict';

  var PRODUCTS = [
    { id:'olive-bomber', name:'بومبر «سيدج»', cat:'jackets', catLabel:'جاكيتات', price:2450,
      fabric:'قطن مبطّن · قَصّة واسعة', img:'p-olive-bomber', sizes:['S','M','L','XL','XXL'],
      colors:[{n:'سيدج',h:'#8b8b62'},{n:'أسود',h:'#141414'}],
      desc:'بومبر قطن تقيل بلون سيدج، بياقة عالية وسحّاب معدني. واسع من غير ما يبقى مبلبلة، وبيستحمل الشتا.' },
    { id:'green-leather', name:'جاكيت جلد «زيتي»', cat:'jackets', catLabel:'جاكيتات', price:4200,
      fabric:'جلد طبيعي · بطانة قطن', img:'p-green-leather', sizes:['M','L','XL','XXL'],
      colors:[{n:'زيتي',h:'#3f4a37'},{n:'أسود',h:'#141414'}],
      desc:'جاكيت جلد طبيعي بلون زيتي غامق. قَصّة مستقيمة، بطانة قطن، وسحّاب معدني تقيل. الجلد بيظبط على كتفك مع الوقت.' },
    { id:'black-leather', name:'جاكيت جلد «ليل»', cat:'jackets', catLabel:'جاكيتات', price:4350,
      fabric:'جلد طبيعي مدبوغ · بطانة قطن', img:'p-black-leather', sizes:['M','L','XL','XXL'],
      colors:[{n:'أسود',h:'#111'},{n:'بني غامق',h:'#3a2b22'}],
      desc:'القطعة الأساسية في الكابسول. جلد طبيعي أسود، بياقة مقلوبة وسحّاب مخفي. بتلبسها فوق تيشيرت أو قميص وتقفل اللوك.' },
    { id:'brown-leather', name:'جاكيت جلد «بني»', cat:'jackets', catLabel:'جاكيتات', price:3950,
      fabric:'جلد طبيعي · تفصيل مزدوج', img:'p-brown-leather', sizes:['M','L','XL','XXL'],
      colors:[{n:'بني',h:'#4a2f22'},{n:'أسود',h:'#141414'}],
      desc:'بني دافي بلمعة خفيفة، بياخد شكل أحسن كل ما تلبسه أكتر. خياطة مزدوجة عند الأكتاف والكوع.' },
    { id:'brown-bomber', name:'بومبر «بني»', cat:'jackets', catLabel:'جاكيتات', price:2650,
      fabric:'قطن تقيل · بطانة مبطّنة', img:'p-brown-bomber', sizes:['S','M','L','XL'],
      colors:[{n:'بني',h:'#6a4a33'}],
      desc:'بومبر بقَصّة واسعة ولون بني محروق. مبطّن من جوه، بيستحمل برد القاهرة الصبح.' },
    { id:'sand-bomber', name:'بومبر «رمل»', cat:'jackets', catLabel:'جاكيتات', price:2550,
      fabric:'قطن مبطّن · سحّاب معدني', img:'p-sand-bomber', sizes:['S','M','L','XL'],
      colors:[{n:'رمل',h:'#cbb59a'}],
      desc:'لون رمل هادي بيطلع أحسن مع أسود ودنيم غامق. قَصّة واسعة وكتف مسطّح.' },
    { id:'black-bomber', name:'بومبر «أسود»', cat:'jackets', catLabel:'جاكيتات', price:2750,
      fabric:'قطن تقيل · تفصيل مزدوج', img:'p-black-bomber', sizes:['S','M','L','XL','XXL'],
      colors:[{n:'أسود',h:'#111'}],
      desc:'بومبر أسود مطفي، تفصيل بسيط من غير زحمة. القطعة اللي تلبسها كل يوم ومش بتبان مكررة.' },
    { id:'denim-hoodie', name:'هودي دنيم', cat:'denim', catLabel:'دنيم', price:1850,
      fabric:'دنيم مغسول · نصف سحّاب', img:'p-denim-hoodie', sizes:['S','M','L','XL'],
      colors:[{n:'أزرق مغسول',h:'#7f97b0'}],
      desc:'هودي دنيم بنصف سحّاب وكابوشة. مغسول قبل ما توصلك، فبيجي طري من أول لبسة.' },
    { id:'brown-trouser', name:'بنطال سويت «بني»', cat:'trousers', catLabel:'بناطيل', price:950,
      fabric:'قطن مبطن · قَصّة واسعة', img:'p-brown-trouser', sizes:['S','M','L','XL'],
      colors:[{n:'بني',h:'#5a3a2c'},{n:'أسود',h:'#141414'}],
      desc:'بنطال سويت تقيل بقَصّة واسعة ورباط خصر. بيقع على الحذاء صح من غير تعديل.' },
    { id:'navy-trouser', name:'بنطال سويت «كحلي»', cat:'trousers', catLabel:'بناطيل', price:950,
      fabric:'قطن مبطن · قَصّة واسعة', img:'p-navy-trouser', sizes:['S','M','L','XL'],
      colors:[{n:'كحلي',h:'#22304a'}],
      desc:'كحلي غامق بيتماشى مع الجلد الأسود والبني. نفس قَصّة البنطال البني، خامة تقيلة.' },
    { id:'grey-trouser', name:'بنطال سويت «رمادي»', cat:'trousers', catLabel:'بناطيل', price:890,
      fabric:'قطن مبطن · قَصّة واسعة', img:'p-grey-trouser', sizes:['S','M','L','XL'],
      colors:[{n:'رمادي فاتح',h:'#c9c4b8'}],
      desc:'رمادي فاتح بلمسة دافية. أسهل بنطال تلبسه مع أي جاكيت في الكابسول.' },
    { id:'wine-trouser', name:'بنطال سويت «نبيتي»', cat:'trousers', catLabel:'بناطيل', price:950,
      fabric:'قطن مبطن · قَصّة واسعة', img:'p-wine-trouser', sizes:['S','M','L','XL'],
      colors:[{n:'نبيتي',h:'#5e1b25'}],
      desc:'نبيتي غامق، لون UNEX الأساسي. بيقفل اللوك مع بومبر أسود أو جاكيت جلد.' }
  ];

  var SHIP_FREE = 3000, SHIP = 90;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var nf = new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 });
  function money(n) { return nf.format(n) + ' ج.م'; }
  function arNum(n) { return nf.format(n); }

  /* ---------- grid ---------- */
  var grid = $('#grid');
  function card(p, i) {
    return '<button class="card" data-id="' + p.id + '" aria-label="' + p.name + '">' +
      '<span class="card-media"><img src="' + p.img + '.webp" width="820" height="1025" alt="' + p.name + '" loading="lazy" decoding="async">' +
      '<span class="card-add">أضف للسلة</span></span>' +
      '<span class="card-body">' +
        '<span class="card-idx">' + arNum(i + 1) + ' / ' + p.catLabel + '</span>' +
        '<span class="card-name">' + p.name + '</span>' +
        '<span class="card-fab">' + p.fabric + '</span>' +
        '<span class="card-price">' + money(p.price) + '</span>' +
      '</span></button>';
  }
  function render(filter) {
    var list = PRODUCTS.filter(function (p) { return filter === 'all' || p.cat === filter; });
    grid.innerHTML = list.map(card).join('');
  }
  render('all');

  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.chip').forEach(function (x) { x.classList.remove('is-on'); });
      c.classList.add('is-on');
      render(c.dataset.filter);
    });
  });
  $$('.cat').forEach(function (a) {
    a.addEventListener('click', function () {
      var f = a.dataset.cat;
      var chip = $('.chip[data-filter="' + f + '"]');
      if (chip) chip.click();
    });
  });

  /* ---------- cart ---------- */
  var KEY = 'unex-cart-v1';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function count() { return cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (n, l) { var p = byId(l.id); return n + (p ? p.price * l.qty : 0); }, 0); }

  function paintCount() {
    var c = count(), el = $('#cartCount'), d = $('#drawerCount');
    el.textContent = arNum(c);
    el.dataset.empty = c === 0 ? 'true' : 'false';
    d.textContent = arNum(c);
  }

  function lineKey(l) { return l.id + '|' + l.size + '|' + l.color; }

  function addLine(id, size, color, qty) {
    var k = id + '|' + size + '|' + color;
    var found = cart.filter(function (l) { return lineKey(l) === k; })[0];
    if (found) found.qty += qty; else cart.push({ id: id, size: size, color: color, qty: qty });
    save(); paintCount(); paintDrawer();
  }

  function paintDrawer() {
    var body = $('#drawerBody'), foot = $('#drawerFoot');
    if (!cart.length) {
      body.innerHTML = '<div class="empty"><p>السلة فاضية لسه.</p><button class="btn ghost" id="emptyGo">اتفرج على المجموعة</button></div>';
      foot.innerHTML = '';
      var go = $('#emptyGo');
      if (go) go.addEventListener('click', function () { closeDrawer(); location.hash = '#collection'; });
      return;
    }
    body.innerHTML = cart.map(function (l, i) {
      var p = byId(l.id); if (!p) return '';
      return '<div class="ci">' +
        '<img src="' + p.img + '.webp" alt="' + p.name + '" width="64" height="80" loading="lazy">' +
        '<div><div class="ci-n">' + p.name + '</div>' +
          '<div class="ci-m">مقاس ' + l.size + ' · ' + l.color + '</div>' +
          '<div class="ci-p">' + money(p.price * l.qty) + '</div></div>' +
        '<div class="ci-r"><div class="qty"><button data-dec="' + i + '" aria-label="قلل">−</button>' +
          '<span>' + arNum(l.qty) + '</span><button data-inc="' + i + '" aria-label="زود">+</button></div>' +
          '<button class="ci-rm" data-rm="' + i + '">شيل</button></div></div>';
    }).join('');

    var sub = subtotal(), ship = sub >= SHIP_FREE ? 0 : SHIP;
    foot.innerHTML =
      '<div class="row"><span>المجموع الفرعي</span><span>' + money(sub) + '</span></div>' +
      '<div class="row"><span>الشحن</span><span>' + (ship === 0 ? 'مجاني' : money(ship)) + '</span></div>' +
      '<div class="row total"><span>الإجمالي</span><span>' + money(sub + ship) + '</span></div>' +
      '<button class="btn solid wide" id="checkout">إتمام الطلب</button>' +
      '<p class="fine">الطلب بيتأكد على الواتساب قبل الشحن. مفيش دفع أونلاين.</p>';

    $$('[data-inc]', body).forEach(function (b) { b.addEventListener('click', function () { cart[+b.dataset.inc].qty++; save(); paintCount(); paintDrawer(); }); });
    $$('[data-dec]', body).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.dec;
        if (cart[i].qty > 1) cart[i].qty--; else cart.splice(i, 1);
        save(); paintCount(); paintDrawer();
      });
    });
    $$('[data-rm]', body).forEach(function (b) { b.addEventListener('click', function () { cart.splice(+b.dataset.rm, 1); save(); paintCount(); paintDrawer(); }); });
    var co = $('#checkout');
    if (co) co.addEventListener('click', function () {
      var ref = 'UX-' + String(Math.floor(Math.random() * 9000) + 1000);
      foot.innerHTML =
        '<div class="empty" style="text-align:start;justify-items:start;padding:8px 0 4px">' +
        '<p style="color:var(--bone);font-family:var(--display);font-weight:600;font-size:15px">تم استلام طلبك — ' + ref + '</p>' +
        '<p class="fine">ده عرض تصميمي، فمفيش طلب حقيقي اتسجل. في المتجر الحقيقي كنت هتستلم رسالة تأكيد على الواتساب خلال دقايق.</p></div>' +
        '<button class="btn ghost wide" id="afterOrder">تمام</button>';
      cart = []; save(); paintCount();
      $('#afterOrder').addEventListener('click', function () { closeDrawer(); });
    });
  }

  /* ---------- drawer ---------- */
  var drawer = $('#drawer'), scrim = $('#scrim');
  function openDrawer() { drawer.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('on'); document.body.classList.add('locked'); }
  function closeDrawer() { drawer.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('on'); document.body.classList.remove('locked'); }
  $('#cartBtn').addEventListener('click', function () { paintDrawer(); openDrawer(); });
  $('#cartBtn2').addEventListener('click', function () { paintDrawer(); openDrawer(); });
  $('#drawerClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', function () { closeDrawer(); closeSheet(); });

  /* ---------- product sheet ---------- */
  var sheet = $('#sheet'), cur = null, curSize = null, curColor = null, curQty = 1;
  function openSheet(id) {
    var p = byId(id); if (!p) return;
    cur = p; curSize = p.sizes[Math.min(1, p.sizes.length - 1)]; curColor = p.colors[0].n; curQty = 1;
    $('#sh-img').src = '' + p.img + '.webp';
    $('#sh-img').alt = p.name;
    $('#sh-cat').textContent = 'UNEX / ' + p.catLabel;
    $('#sh-name').textContent = p.name;
    $('#sh-price').textContent = money(p.price);
    $('#sh-desc').textContent = p.desc;
    $('#sh-sizes').innerHTML = p.sizes.map(function (s) {
      return '<button data-size="' + s + '" class="' + (s === curSize ? 'on' : '') + '">' + s + '</button>';
    }).join('');
    $('#sh-colors').innerHTML = p.colors.map(function (c) {
      return '<button data-color="' + c.n + '" title="' + c.n + '" style="background:' + c.h + '" class="' + (c.n === curColor ? 'on' : '') + '" aria-label="' + c.n + '"></button>';
    }).join('');
    $('#sh-qty').textContent = arNum(curQty);
    $$('#sh-sizes button').forEach(function (b) { b.addEventListener('click', function () {
      curSize = b.dataset.size; $$('#sh-sizes button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
    }); });
    $$('#sh-colors button').forEach(function (b) { b.addEventListener('click', function () {
      curColor = b.dataset.color; $$('#sh-colors button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
    }); });
    sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  }
  function closeSheet() { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); if (!drawer.classList.contains('on')) document.body.classList.remove('locked'); }
  $('#sheetClose').addEventListener('click', closeSheet);
  $$('#sheet .qty button').forEach(function (b) {
    b.addEventListener('click', function () {
      curQty = Math.max(1, Math.min(9, curQty + (+b.dataset.q)));
      $('#sh-qty').textContent = arNum(curQty);
    });
  });
  $('#sh-add').addEventListener('click', function () {
    if (!cur) return;
    addLine(cur.id, curSize, curColor, curQty);
    closeSheet();
    paintDrawer(); openDrawer();
  });

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    if (e.target.closest('.card-add')) {
      var p = byId(card.dataset.id);
      addLine(p.id, p.sizes[Math.min(1, p.sizes.length - 1)], p.colors[0].n, 1);
      paintDrawer(); openDrawer();
      return;
    }
    openSheet(card.dataset.id);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (sheet.classList.contains('on')) closeSheet();
    else if (drawer.classList.contains('on')) closeDrawer();
  });

  /* ---------- header ---------- */
  var hdr = $('#hdr');
  function onScroll() { hdr.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- booking form ---------- */
  var form = $('#bookForm'), msg = $('#bookMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), phone = form.phone.value.trim();
    if (name.length < 2) { msg.className = 'form-msg'; msg.textContent = 'اكتب اسمك الأول.'; form.name.focus(); return; }
    if (!/^0?1[0-9]{9}$/.test(phone.replace(/\s|-/g, ''))) { msg.className = 'form-msg'; msg.textContent = 'رقم الموبايل مش مظبوط — اكتبه ٠١xxxxxxxxx.'; form.phone.focus(); return; }
    msg.className = 'form-msg ok';
    msg.textContent = 'ده عرض تصميمي: الطلب ما اتبعتش لأي حد، ومفيش حجز اتسجل. في المتجر الحقيقي كنت هتوصلك رسالة تأكيد على الواتساب.';
    form.reset();
  });

  paintCount();
  paintDrawer();
})();

/* ---------- rail hero ---------- */
(function () {
  var track = document.getElementById('rail');
  if (!track) return;
  var pieces = [].slice.call(track.querySelectorAll('.piece'));
  var MAP = { rail1:'black-leather', rail2:'brown-leather', rail3:'green-leather',
              rail4:'olive-bomber', rail5:'sand-bomber', rail6:'black-bomber' };
  var up = null;
  function idOf(p){
    var img = p.querySelector('img');
    var f = (img && img.getAttribute('src') || '').split('/').pop().replace('.webp','');
    return MAP[f] || f;
  }
  function lift(p){
    if (up === p) return;
    if (up) up.classList.remove('is-up');
    up = p;
    if (p) { p.classList.add('is-up'); track.classList.add('has-up'); }
    else { track.classList.remove('has-up'); }
  }
  function nearest(x){
    var best = null, bd = 1e9;
    pieces.forEach(function(p){
      var r = p.getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - x);
      if (d < bd) { bd = d; best = p; }
    });
    return best;
  }
  track.addEventListener('pointermove', function(e){
    if (e.pointerType === 'touch') return;
    var t = e.target, p = t && t.closest ? t.closest('.piece') : null;
    lift(p || nearest(e.clientX));
  });
  track.addEventListener('pointerleave', function(){ lift(null); });
  pieces.forEach(function(p){
    p.addEventListener('click', function(e){
      if (p.classList.contains('is-up')) {
        var card = document.querySelector('.card[data-id="' + idOf(p) + '"]');
        if (card) card.click();
        return;
      }
      lift(p);
      if (window.matchMedia('(max-width:820px)').matches && p.scrollIntoView) {
        p.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  });
})();

/* ---------- demo markers: prices, policies and specs are illustrative ---------- */
(function () {
  var css = document.querySelector('link[href*="site.css"]');
  if (css && css.getAttribute('href').indexOf('v=9') < 0) css.setAttribute('href', 'site.css?v=9');
  var head = document.querySelector('.railhead');
  if (head && !document.querySelector('.demo-line') && !document.querySelector('.rail-note')) {
    var p = document.createElement('p');
    p.className = 'demo-line';
    p.innerHTML = '<span class="demo-pill">أسعار توضيحية</span><span class="demo-txt">الأسعار والمواصفات على الصفحة دي للعرض بس — مش أسعار المتجر.</span>';
    head.appendChild(p);
  }
  var meta = document.querySelector('.rail-meta');
  if (meta && !meta.querySelector('.demo-li')) {
    var li = document.createElement('li');
    li.className = 'demo-li';
    li.innerHTML = '<span class="demo-pill">شروط توضيحية</span>';
    meta.appendChild(li);
  }
  var note = document.querySelector('.collection .sec-note');
  if (note && note.textContent.indexOf('معروضة') < 0) {
    note.textContent = '١٢ قطعة معروضة هنا — كلها من شوت UNEX. الأسعار توضيحية.';
  }
  var spec = document.querySelector('.spec');
  if (spec && !document.querySelector('.craft .demo-note')) {
    var n2 = document.createElement('p');
    n2.className = 'demo-note';
    n2.innerHTML = '<b>المواصفات دي توضيحية</b> — مكتوبة لشكل الصفحة، مش مواصفات متأكدة من المتجر.';
    spec.parentNode.insertBefore(n2, spec.nextSibling);
  }
  var form = document.getElementById('bookForm');
  if (form && !document.getElementById('formDemo')) {
    var n3 = document.createElement('p');
    n3.className = 'demo-note';
    n3.id = 'formDemo';
    n3.innerHTML = '<b>الفورم ده عرض تصميمي.</b> مفيش بيانات بتوصل لأي حد، ومفيش رقم واتساب مربوط بالصفحة دي.';
    var btn = form.querySelector('button[type="submit"]');
    if (btn) form.insertBefore(n3, btn.nextSibling);
  }
})();

/* ---------- whatsapp promises are illustrative too ---------- */
(function () {
  var DEMO = 'في المتجر الحقيقي الطلب بيتأكد على الواتساب الأول، وبعدها الدفع عند الاستلام أو تحويل. الصفحة دي عرض تصميمي: مفيش رقم واتساب مربوط ومفيش دفع أونلاين.';
  var ps = [].slice.call(document.querySelectorAll('#faq p'));
  ps.forEach(function (p) {
    var t = p.textContent;
    if (t.indexOf('الواتساب') >= 0 && t.indexOf('عرض تصميمي') < 0) p.textContent = DEMO;
  });
  var step = [].slice.call(document.querySelectorAll('.steps li'));
  step.forEach(function (li) {
    if (li.textContent.indexOf('الواتساب') >= 0 && li.textContent.indexOf('المتجر الحقيقي') < 0) {
      li.innerHTML = '<span>٣</span>في المتجر الحقيقي بنأكد المقاس واللون على الواتساب.';
    }
  });
})();
