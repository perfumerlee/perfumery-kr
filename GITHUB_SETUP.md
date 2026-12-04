# perfumery.kr · GitHub 배포 안내 (프로젝트 아카이브 통합본)

**배포 준비본**입니다. 현재 운영 중인 사이트에는 자동으로 배포되지 않습니다.

## 포함된 파일

- `index.html` — 기존 홈에 PROJECT ARCHIVE 섹션과 내비게이션 연결을 추가
- `projects/index.html` — `/projects/` 목록/상세 페이지
- `assets/project-archive.css`, `assets/project-archive.js` — 전용 디자인 및 필터
- `assets/approved-projects.json` — **공개 승인된 사례만** 포함하는 공개용 파일 (현재 0건)
- `sitemap.xml` — `/projects/` 포함
- `manufacturing/`, `capabilities/`, `guide/`, `assets/manufacturing/` 등 기존 사이트 유지

## GitHub 저장소에 바로 업로드

1. 현재 운영 사이트의 **최신** `index.html`과 기존 리포지토리를 먼저 백업하세요.
2. GitHub에서 웹사이트 저장소를 열어 **Add file → Upload files** 또는 Git으로 업로드합니다.
3. 이 ZIP의 **폴더 안 내용물 전체를 저장소 루트**에 올립니다. (`index.html`이 최상단에 있어야 합니다.)
4. **중요:** 이 버전은 기존에 보관된 `perfumery-kr-root-v0.34` 파일을 바탕으로 만들었습니다. 현재 운영 저장소가 그 이후 업데이트되었다면 **기존 `index.html` 전체를 덮어쓰지 마세요.** 아래의 최소 수동 패치만 최신 파일에 적용하는 것이 안전합니다.
5. 배포 방식이 GitHub Pages라면 Settings → Pages에서 실제 배포 branch/folder를 확인합니다. 별도의 호스팅/배포라면 기존 배포 방법을 유지합니다.
6. 브라우저에서 `/`, `/projects/`, `/manufacturing/`, `/capabilities/`를 확인하고 기존 상담 폼/시뮬레이터를 테스트합니다.

### 최신 사이트가 다른 경우: 안전한 최소 패치

1. 최신 `index.html`의 `</head>` 직전에 다음 추가:

```html
<link rel="stylesheet" href="/assets/project-archive.css">
<script src="/assets/project-archive.js" defer></script>
```

2. `homepage-section.html` (이 ZIP에 별도 포함)의 `<section>...</section>`을 **메인 HERO 아래 또는 시뮬레이터 위**에 추가.
3. `assets/project-archive.*`, `assets/approved-projects.json`, `projects/index.html`을 그대로 추가.
4. 상단 내비게이션에 `<a href="/projects/">제작 사례</a>` 추가.
5. `sitemap.xml`에 `https://perfumery.kr/projects/` 추가.
6. 섹션 문의 CTA의 `href="#contact"`가 현재 홈페이지의 상담 폼 ID와 일치하는지 확인.

## 첫 사례 게시 과정

1. 내부 Google Sheets `프로젝트아카이브`에서 **실제 수행 범위/증빙**을 기록.
2. NDA·계약·고객 식별 위험·디자인/사진 권리·출시 시점 검토. 가능하면 고객사의 명시적 서면 동의 확보.
3. 원장의 `자료 공개 권한` = **허용**, `게시 상태` = **게시 승인** 으로 확정.
4. `공개승인사례` 탭에 표시된 공개용 필드만 **직접 검수 후** `assets/approved-projects.json`에 입력.
5. 이미지 사용 권한이 확인되면 이미지를 `assets/projects/`에 저장.
6. JSON/이미지에서 고객명, 연락처, 내부 Lead ID, 처방, 견적 및 식별 가능한 미공개 정보가 없는지 최종 확인 후 GitHub 커밋.

**비밀 유지:** 구글시트 자체를 공개하거나 API 키, 고객 데이터, 원본 CSV, Apps Script 비밀값을 저장소에 넣지 마세요. 공개 JSON은 정적 파일이며 Google Sheets와 자동 동기화하지 않습니다. 승인된 사례 외에는 표시되지 않습니다.

## JSON 데이터 스키마

```json
{
  "version": 1,
  "updated_at": "2026-12-04",
  "cases": [
    {
      "id": "CASE-2026-001",
      "status": "published",
      "title": "실제 공개 승인된 익명 프로젝트 제목",
      "type": "제조·생산",
      "format": "향수",
      "spec": "30ml · 소량 제조",
      "summary": "검증 후 승인된 진행 과정 소개",
      "result": "증빙이 확인된 실제 결과",
      "image": "/assets/projects/approved-image.webp"
    }
  ]
}
```

위 JSON은 설명용 예시이고 실제 데이터에는 `cases: []` 상태로 저장되어 있습니다. `id`는 익명 공개 코드이며 내부 Lead ID가 아닙니다.

## 품질 점검

- 목록에서 필터/카드 클릭 → `/projects/?case=CASE-YYYY-NNN` 상세
- 공개 사례가 없을 때 안내 문구가 보이는지
- 50개부터 제조 안내와 기존 OEM 상담 폼이 정상 동작하는지
- 모바일에서 헤더·사례 카드가 겹치지 않는지
- 민감한 원본 정보가 public JSON 또는 Git 기록에 없는지
