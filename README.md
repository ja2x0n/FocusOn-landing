<div align="center">

<br>

<img src="docs/images/icon.png" alt="FocusOn" width="128">

<br>
<br>

<h1>FocusOn 랜딩 페이지</h1>

**딴 데로 샌 순간, 포키가 알려줄게요**

macOS 학습 보조 앱 [FocusOn](https://github.com/What-a-move/FocusOn)을 소개하고<br>
앱과 Chrome 확장 프로그램 설치를 안내하는 웹사이트입니다.

[**사이트 열기**](https://focuson-landing.vercel.app) · [FocusOn 저장소](https://github.com/What-a-move/FocusOn) · [앱 릴리스](https://github.com/What-a-move/FocusOn/releases/latest)

<img src="docs/images/hero.jpg" alt="FocusOn 랜딩 첫 화면" width="800">

</div>

## 화면

| 기능 소개 | 포키 |
| --- | --- |
| ![기능 소개 섹션](docs/images/features.jpg) | ![포키 알림 섹션](docs/images/poki.jpg) |
| 할 일 다듬기부터 돌아보기까지 보여 줍니다. | 알림 세기를 눌러 포키의 반응을 비교합니다. |

| 사용 방법 | 기록 |
| --- | --- |
| ![사용 방법 섹션](docs/images/how.jpg) | ![기록 섹션](docs/images/records.jpg) |
| 집중 한 번의 흐름을 네 단계로 보여 줍니다. | 달력·목표·노트·패턴을 소개합니다. |

| 개인정보 | Chrome 확장 설치 |
| --- | --- |
| ![개인정보 섹션](docs/images/privacy.jpg) | ![Chrome 확장 설치 섹션](docs/images/extension.jpg) |
| 화면을 어디까지 보는지 알려 줍니다. | 확장 파일 받기부터 앱 연결까지 안내합니다. |

이용약관은 `/terms/`, 개인정보처리방침은 `/privacy/`에 있습니다.

## 기술

| 구분 | 기술 |
| --- | --- |
| 화면 | Next.js 16 App Router, React 19, TypeScript |
| 스타일·동작 | CSS, JavaScript |
| 글꼴 | Paperlogy |
| 빌드 | 정적 생성(SSG), `out/`으로 내보내기 |
| 배포 | Vercel |

### 구성

- `app/page.tsx`: 랜딩 화면
- `app/site.ts`: 사이트 주소, 다운로드 주소, 검색용 제목과 설명
- `app/terms`, `app/privacy`: 이용약관과 개인정보처리방침
- `app/robots.ts`, `app/sitemap.ts`: 검색용 파일
- `public/landing.css`, `public/landing.js`: 랜딩 스타일과 동작
- `public/assets`: 포키 이미지, 로고, 글꼴
- `scripts/subset-fonts.py`: 글꼴을 필요한 글자만 남겨 줄이는 스크립트

## 시작하기

Node.js 24와 pnpm을 사용합니다.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

### 빌드

```bash
pnpm typecheck
pnpm build
python3 -m http.server 4173 --directory out
```

## 배포

이 폴더를 Vercel 프로젝트의 루트로 지정하고 Next.js 프리셋과 Node.js 24를 사용합니다. 빌드 명령은 `pnpm build`, 산출물 폴더는 `out`입니다.

| 환경 변수 | 값 | 비워 두면 |
| --- | --- | --- |
| `FOCUSON_SITE_URL` | 공개 주소 | Vercel의 `VERCEL_PROJECT_PRODUCTION_URL` 사용 |
| `FOCUSON_MAC_DOWNLOAD_URL` | macOS 설치 파일 HTTPS 주소 | `app/site.ts`의 GitHub 릴리스 파일 사용 |
| `FOCUSON_EXTENSION_URL` | Chrome 확장 ZIP HTTPS 주소 | `app/site.ts`의 GitHub 릴리스 파일 사용 |

- 환경 변수는 빌드할 때 적용됩니다.
- Preview 배포와 공개 주소가 없는 빌드는 검색에서 제외됩니다.
- 다운로드 주소가 올바르지 않으면 준비 중으로 표시됩니다.

### 새 버전 반영

1. `app/site.ts`의 `RELEASE`와 dmg 파일 이름을 새 버전으로 바꿉니다.
2. 배포한 뒤 앱과 확장 프로그램이 내려받아지는지 확인합니다.
3. 주소가 바뀌었다면 `robots.txt`와 `sitemap.xml`을 확인하고 Google Search Console에 사이트맵을 다시 제출합니다.
