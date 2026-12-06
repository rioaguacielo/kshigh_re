# 경신총동문회 홈페이지 리뉴얼 시안

기존 사이트 www.kyungshin.com 의 메뉴·공지·동문광고를 옮겨 새로 디자인한 정적 시안입니다. (공식 홈페이지 아님, 검색엔진 차단)

- 주소: https://omnicanvas.kr/kshigh_re/ (= rioaguacielo.github.io/kshigh_re)
- 동문회지 전자책: `ebook.html`

## 고치는 곳
- 메뉴·공지·행사·하단 흐르는 동문광고·푸터 정보: `js/data.js`
- 동문광고 추가: `js/data.js` 의 `ads` 에 한 줄 추가 (이미지 배너 또는 업체명 카드)
- 동문회지 올리기(권장): 인쇄용 PDF를 재단선 기준으로 쪽마다 JPG로 잘라 `ebook/호이름/p001.jpg~` 로 넣고 `js/data.js` 의 `books` 에 `dir`·`count` 등록. 쪽 순서는 표1 → 표2 → 내지 → 표3 → 표4.
- PDF 그대로 올릴 수도 있음: `pdf: 'ebook/파일명.pdf'` (용량이 크면 느림)

배너·로고 이미지는 현재 기존 사이트(kyungshin.com)의 이미지를 그대로 불러옵니다.
