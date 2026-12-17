# FretBoards

24프렛 기타 · 베이스(4/5현) 스케일 오버레이 & 포지션 연습 웹앱.

**Live:** https://dlghtjq.github.io/FretBoards-Guitar-Bass-scale-/

![FretBoards](og-image.png)

## 기능
- 6현 기타 / 4현 · 5현 베이스, 튜닝 프리셋 및 줄별 음정 조절
- 최대 4개 스케일 레이어 오버레이 (공통음 / 차이음 표시)
- 5포지션 · 3NPS 박스, 블럭 반복 재생 (Space), 메트로놈, 탭 템포
- 지판 2단(12+12) / 한 줄 보기, 지판 클릭 소리 켜기·끄기
- 테크닉 · 이론 · 가이드 섹션, 라이트/다크 모드, 왼손 모드, 모바일·태블릿 레이아웃

## 파일 구조
| 파일 | 설명 |
|---|---|
| `index.html` | 배포용 페이지 (메타 태그, 썸네일, 로딩 화면) |
| `app.jsx` | **앱 소스 코드** (React JSX). 수정은 여기서 합니다 |
| `app.js` | `app.jsx`를 미리 컴파일한 파일. index.html이 이 파일을 불러옵니다 |
| `dev.html` | 개발용 페이지. 컴파일 없이 `app.jsx`를 바로 실행합니다 |
| `og-image.png` | 링크 공유 시 보이는 썸네일 (1200×630) |

## 수정하는 방법
1. `app.jsx`를 수정합니다.
2. `dev.html`로 확인합니다. 로컬에서는 `npx serve .` 등으로 서버를 띄워 열거나, 푸시 후 `.../dev.html` 주소로 확인할 수 있습니다.
3. 배포 전에 `app.js`를 다시 만듭니다.
   ```bash
   npx -p @babel/core -p @babel/cli -p @babel/preset-react babel app.jsx --presets @babel/preset-react -o app.js
   ```
4. `index.html`의 `app.js?v=...` 값을 바꿔서 방문자 브라우저가 새 파일을 받도록 합니다.
