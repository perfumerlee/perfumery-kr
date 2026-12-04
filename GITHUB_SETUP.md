# perfumery.kr · 프로젝트 아카이브 운영 메모

## 설치 상태 (2026-12-04)
- GitHub 저장소: `perfumerlee/perfumery-kr` (`main`).
- 기존 최신 `index.html`에 메인 프로젝트 소개 섹션과 상단 `제작 사례` 메뉴 연결 완료.
- 전용 `projects/index.html`, `assets/project-archive.css`, `assets/project-archive.js` 연결 완료.
- `sitemap.xml`에 `https://perfumery.kr/projects/` 등록 완료.
- 현재 `assets/approved-projects.json`의 `cases`는 빈 배열: 실제 공개 승인 프로젝트 0건.
- 기존 상담 폼, Google Apps Script, 상담 이메일 알림은 변경하지 않음.

**이미 설치된 코드를 다시 업로드하거나 홈페이지 파일을 덮어쓸 필요가 없습니다.**

## 다음부터 프로젝트 게시할 때
1. 비공개 Google Sheets `프로젝트아카이브`에서 작업 기록 및 결과 증빙 관리.
2. 계약/NDA, 고객 재식별 위험, 이미지·디자인 저작권, 출시 전 정보 확인.
3. 자료 공개 권한 `허용` + 게시 상태 `게시 승인`을 모두 충족한 사례만 사용.
4. `공개승인사례`에 표시된 내용 중 공개용 필드만 별도 검수하여 `assets/approved-projects.json`에 기록.
5. 권리 확인된 이미지만 `assets/projects/`에 추가하고 GitHub 배포.
6. 메인페이지 3개 카드와 `/projects/` 목록은 공개 JSON을 기준으로 자동 렌더링.

### 공개 JSON의 최소 예시
```json
{
  "version": 1,
  "updated_at": "2026-12-04",
  "cases": [
    {
      "id": "CASE-2026-001",
      "status": "published",
      "title": "공개 승인된 익명 프로젝트 제목",
      "type": "제조·생산",
      "format": "롤온 향수",
      "spec": "10ml · 소량 제조",
      "summary": "승인된 실제 작업 내용",
      "result": "확인 가능한 실제 수행 결과",
      "image": "/assets/projects/approved-image.webp"
    }
  ]
}
```
※ 위 예시는 스키마 참고용이며 실제 게시물이 아님. 공식 배포 JSON은 아직 `cases: []`.

## 보안 원칙
- 내부 Google Sheets 전체를 웹에 공개하거나 웹 브라우저에서 직접 읽지 않음.
- 고객명, 연락처, 계약서, 조향 처방, 미공개 제품 사진 및 Lead ID를 GitHub에 올리지 않음.
- 익명화만으로 NDA 공개 의무가 면제되지 않음.
- 고객이 특정될 수 있는 수량·시기·독창적 콘셉트 조합은 공개 전 검토.
- 무단으로 실제 완료/납품 실적을 추정하거나 게시하지 않음.

## 확인 URL
- 홈: https://perfumery.kr/
- 아카이브: https://perfumery.kr/projects/
- 승인된 공개 데이터: https://perfumery.kr/assets/approved-projects.json
- 사이트맵: https://perfumery.kr/sitemap.xml

문제 확인 시 GitHub의 마지막 변경 커밋만 되돌리면 기존 상담 시스템은 그대로 유지됨.
