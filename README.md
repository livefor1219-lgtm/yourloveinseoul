# 유럽인서울 (Europe in Seoul)

서울에서 만나는 유럽 감성 소셜링 커뮤니티 **유럽인서울** 상세/랜딩 페이지입니다.

## 구성

- **Main Hero** — 메인 비주얼 & 캐치프레이즈
- **Why Us** — 지루한 일상, 새로운 인연, 감성 충전
- **Our Program** — Euro Socialing, Global Mindset, Secret Match
- **Community Rules** — Respect First, Open Mind, No Bad Vibes, Safety
- **Members** — 회원 후기 슬라이더
- **Pricing** — ONE-DAY / MEMBERSHIP / SECRET 1:1 참여 안내
- **Director** — 이설(천다혜) 소개
- **CTA** — 이번 주 모임 확인·가입 문의

## 실행 방법

`index.html`을 브라우저에서 열거나, 로컬 서버로 실행하세요.

```bash
# 예: Python
python3 -m http.server 8000
# http://localhost:8000
```

## 커스터마이징

- **히어로 배경**: `styles.css`의 `.hero-bg::before`에서 `background: url('...')`을 실제 이미지 URL로 교체하세요.
- **디렉터 사진**: `.director-image`에 `background-image`를 넣거나 `<img>`로 교체할 수 있습니다.

## Git 푸시 & 배포 (GitHub Pages)

1. **GitHub에서 새 저장소 생성**  
   [github.com/new](https://github.com/new)에서 저장소 이름 예: `yourloveinseoul` (Public, README 추가 안 함 권장).

2. **원격 추가 후 푸시** (아래 `YOUR_USERNAME`/`YOUR_REPO`를 본인 값으로 변경):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

3. **GitHub Pages 활성화**  
   저장소 **Settings → Pages → Build and deployment**  
   - Source: **Deploy from a branch**  
   - Branch: **main** / **/ (root)**  
   - Save 후 수 분 뒤 `https://YOUR_USERNAME.github.io/YOUR_REPO/` 에서 확인.

## 파일 구조

```
yourloveinseoul/
├── index.html   # 메인 페이지
├── styles.css   # 스타일
├── script.js    # 메뉴·슬라이더
└── README.md
```
