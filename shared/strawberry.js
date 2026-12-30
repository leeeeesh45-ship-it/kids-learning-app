/* 토닥토닥 한글·숫자 놀이터 — 종이 콜라주 대상물 스티커 5종
   문제마다 이 중 한 종류를 무작위로 골라 쓴다(직전 문제와 같은 종류 연속 금지).
   경로는 이 스크립트를 불러오는 페이지(math/*.html) 기준 상대 경로. */
(function () {
  "use strict";
  var BASE = "../assets/";
  var ITEMS = [
    { key: "strawberry", name: "딸기", ga: "가", obj: "딸기를", file: "paper-strawberry.png" },
    { key: "flower", name: "꽃", ga: "이", obj: "꽃을", file: "paper-flower.png" },
    { key: "butterfly", name: "나비", ga: "가", obj: "나비를", file: "paper-butterfly.png" },
    { key: "cloud", name: "구름", ga: "이", obj: "구름을", file: "paper-cloud.png" },
    { key: "sun", name: "해님", ga: "이", obj: "해님을", file: "paper-sun.png" }
  ].map(function (it) {
    it.src = BASE + it.file;
    return it;
  });

  var lastIndex = -1;
  window.PAPER_ITEMS = ITEMS;
  window.currentPaperItem = ITEMS[0];

  /* 문제 시작 시 호출: 직전 문제와 다른 종류를 골라 반환 */
  window.pickPaperItem = function () {
    var candidates = [];
    for (var i = 0; i < ITEMS.length; i++) if (i !== lastIndex) candidates.push(i);
    if (!candidates.length) candidates = [0];
    lastIndex = candidates[Math.floor(Math.random() * candidates.length)];
    window.currentPaperItem = ITEMS[lastIndex];
    return window.currentPaperItem;
  };

  /* 기존 이름 호환: 현재 선택된 대상물 이미지 경로 */
  window.makeStrawberry = function () { return window.currentPaperItem.src; };
  /* 메뉴 카드 등에서 쓰는 기본 딸기 스티커 경로 */
  window.STRAWBERRY_SRC = ITEMS[0].src;
})();
