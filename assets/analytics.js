/* ============================================================
   블루독 방문 분석 (구글 애널리틱스)
   ✏️ 여기만 바꾸면 돼요: "G-"로 시작하는 측정 ID를 "" 안에 붙여넣기
   비워두면 아무것도 기록하지 않아요.
   ============================================================ */
var GA_ID = "G-K092N4BMH8";

/* ---------- 아래는 손대지 않아도 돼요 ---------- */
(function () {
  if (!GA_ID) return;
  // 실제 홈페이지에서만 기록 (내 컴퓨터에서 미리보기할 때는 제외)
  if (!/(^|\.)bluedogfreediving\.com$/.test(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);

  // 버튼 누름 기록: 카톡 문의, 네이버 지도·플레이스, 인스타그램, 블로그
  var EVENTS = [
    [/^pf\.kakao\.com$/, 'kakao_click'],
    [/^(map|m\.place)\.naver\.com$|^map\.kakao\.com$/, 'map_click'],
    [/^(www\.)?instagram\.com$/, 'instagram_click'],
    [/^blog\.naver\.com$/, 'blog_click']
  ];
  // 같은 카톡 버튼이라도 어느 자리의 버튼인지 구분
  function place(a) {
    if (a.closest('.float-kakao')) return '떠있는 버튼(컴퓨터)';
    if (a.closest('.sticky-cta')) return '아래 고정 바(휴대폰)';
    if (a.closest('nav, header')) return '상단 메뉴';
    if (a.closest('footer')) return '맨 아래';
    return '본문';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    EVENTS.forEach(function (ev) {
      if (ev[0].test(a.hostname)) {
        gtag('event', ev[1], { button_place: place(a), link_url: a.href, transport_type: 'beacon' });
      }
    });
  }, true);
})();
