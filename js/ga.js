/* =========================================================
   Googleアナリティクス（GA4）
   ---------------------------------------------------------
   GA4の「測定ID」（G-から始まる文字列）を下の '' の中に入れるだけで動きます。
   空のままなら何も読み込みません。
   電話ボタン・LINEボタンのタップも自動で計測します（イベント名 tel_click / line_click）。
========================================================= */
(function () {
  var GA_ID = '';   // 例：'G-XXXXXXXXXX'
  if (!GA_ID) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = (a.className || a.textContent || '').toString().trim().slice(0, 40);
    if (href.indexOf('tel:') === 0) gtag('event', 'tel_click', { link_text: where, page_path: location.pathname });
    else if (href.indexOf('lin.ee') > -1 || href.indexOf('line.me') > -1) gtag('event', 'line_click', { link_text: where, page_path: location.pathname });
  }, true);
})();
