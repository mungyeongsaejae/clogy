// 오늘 영업 상태 (한국 시간 기준). 공휴일은 주말 시간으로 운영하지만 자동 판별하지 않음.
(function () {
  var el = document.getElementById('status');
  if (!el) return;
  var HOURS = { 0: [570, 1080], 1: null, 2: [600, 1080], 3: [600, 1080], 4: [600, 1080], 5: [600, 1080], 6: [570, 1080] }; // 겨울 영업시간
  function fmt(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
  try {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    var now = parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10);
    var h = HOURS[day], d = el.dataset, txt, state;
    if (!h) { txt = d.off; state = 'closed'; }
    else if (now < h[0]) { txt = d.before.replace('{t}', fmt(h[0])); state = 'closed'; }
    else if (now < h[1]) { txt = d.open.replace('{t}', fmt(h[1])); state = 'open'; }
    else { txt = d.after; state = 'closed'; }
    el.querySelector('span').textContent = txt;
    el.dataset.state = state;
  } catch (e) {}
})();
// GA4: 전화·길찾기·인스타 클릭 측정
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || typeof gtag !== 'function') return;
  var h = a.getAttribute('href'), ev = null, p = { link_url: h, page_lang: document.documentElement.lang };
  if (h.indexOf('tel:') === 0) ev = 'click_call';
  else if (/naver\.me|map\.kakao|maps\.app\.goo\.gl|google\.com\/maps/.test(h)) { ev = 'click_directions'; p.map = /naver/.test(h) ? 'naver' : /kakao/.test(h) ? 'kakao' : 'google'; }
  else if (/instagram\.com/.test(h)) ev = 'click_instagram';
  else if (/m\.place\.naver\.com/.test(h)) ev = 'click_reviews';
  if (ev) gtag('event', ev, p);
});
