# FocusOn 랜딩 페이지

기존 FocusOn 랜딩 디자인을 Next.js App Router로 옮긴 독립 프로젝트입니다. 페이지와 검색용 파일은 **정적 생성(SSG)** 으로 빌드되어 `out/`에 들어갑니다.

## 로컬 실행

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build`로 정적 파일을 만들고 `python3 -m http.server 4173 --directory out`으로 결과를 확인합니다.

## Vercel 배포

이 폴더를 Vercel 프로젝트의 루트로 지정하고 Next.js 프리셋과 Node.js 24를 사용합니다. 빌드 명령은 `pnpm build`, 정적 산출물 폴더는 `out`입니다. Git 배포라면 이 폴더와 `pnpm-lock.yaml`을 배포용 저장소에 함께 올립니다.

| 환경 변수 | 값 |
| --- | --- |
| `FOCUSON_SITE_URL` | 최종 공개 주소. 비워 두면 Vercel의 `VERCEL_PROJECT_PRODUCTION_URL`을 사용합니다. |
| `FOCUSON_MAC_DOWNLOAD_URL` | 검증한 macOS 설치 파일 HTTPS 주소 |
| `FOCUSON_EXTENSION_URL` | 공식 Chrome 확장 ZIP 파일 HTTPS 주소 |

환경 변수는 빌드 시점에 적용됩니다. Preview와 공개 주소가 없는 빌드는 검색 제외로 생성합니다. 환경 변수를 비워 두면 프로젝트의 기존 GitHub 릴리스 파일을 사용합니다. 설정한 URL이 유효하지 않으면 다운로드 안내에 준비 중 상태를 표시합니다. 공개 전에 설치 링크와 시안에서 옮긴 약관·개인정보 안내 내용을 확인합니다.

시안과 같은 결과를 얻도록 `FocusOn-design/landing.html`의 화면 구조와 스타일, 동작 스크립트 및 참조 이미지를 옮겼습니다. 디자인 원본의 스타일·이미지는 변환하거나 재압축하지 않습니다.

공개 후 대표 주소에서 `robots.txt`, `sitemap.xml`, 파비콘을 확인하고, Google Search Console에 사이트맵을 제출합니다.
