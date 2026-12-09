# 대교 하이캠퍼스 장자학원 · 2027 겨울방학 영어 특강

순수 HTML/CSS/JS로 만든 안내 페이지입니다. 빌드 과정이 없어서 그대로 GitHub에 올리면 됩니다.

## 파일 구성

- `index.html` : 본문 (문구·시간·달력 수정)
- `style.css` : 디자인 (색상은 맨 위 `:root` 변수에서 변경)
- `script.js` : 눈 내리는 효과, 흐르는 띠, 스크롤 등장, 사진 슬라이드, 하단 상담 바
- `assets/logo-jangja.png` : 학원 로고 (투명 배경)
- `assets/img/` : 교재·수업 사진 (블로그 순서대로)

## GitHub Pages로 배포하기

1. GitHub에서 새 저장소를 만들고 이 폴더의 파일을 올립니다.
2. 저장소 `Settings` → `Pages` → `Deploy from a branch` → `main` / `/ (root)` 선택 후 저장합니다.
3. 잠시 뒤 `https://<계정>.github.io/<저장소>/` 주소로 접속할 수 있습니다.

## 수정 위치

| 바꿀 내용 | 위치 |
| --- | --- |
| 전화번호 | `index.html`의 `tel:0315589109`, `031-558-9109` (여러 곳) |
| 네이버 플레이스 링크 | `index.html`의 `https://naver.me/G8UUiSO2` (3곳) |
| 과정별 시간·일정 | `index.html`의 `id="c1"` ~ `id="c4"` 영역과 첫 화면 목록 |
| 달력 | `index.html`의 `class="cal-grid"` 영역 (`hl`=강조, `off`=휴강) |
| 흐르는 띠 문구 | `script.js` 맨 위 `items` 목록 |
| 사진 교체 | `assets/img/` 안의 같은 이름 파일로 교체 |

## 숫자 폰트
숫자는 Playfair Display(assets/fonts/pf-*.ttf)로 표시됩니다. style.css 맨 위 @font-face "Num"에서 바꿀 수 있습니다.
