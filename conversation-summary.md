# Desk-Dr 프로젝트 대화 요약

## 1. 프로젝트 개요
- 프로젝트명: Desk-Dr (데스크테리어 닥터)
- 목적: 서비스 신뢰도 구축 및 컨설팅 문의 전환
- 핵심 타겟: 재택근무 직장인, 프리랜서, 1인 창업가
- 현재 범위: 홈 1페이지 랜딩페이지 기획, PRD, 초기 구현

## 2. 초기 기획안 정리
- 사용자가 제공한 홈페이지 기획안을 바탕으로 메인 랜딩페이지 구조를 정리했다.
- 핵심 섹션은 다음 순서로 정의했다.
  - Hero
  - Problem
  - Solution
  - Proof
  - About
  - Footer & Contact
- 주요 메시지는 "예쁜 책상"이 아니라 "몰입과 생산성을 높이는 데스크 환경 진단"에 맞췄다.

## 3. 저장한 주요 문서
- 홈페이지 기획안 저장:
  - [desk-dr-homepage-plan.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/desk-dr-homepage-plan.md)
- 프로젝트 디자인 컨텍스트 문서 생성:
  - [.impeccable.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/.impeccable.md)
- 구현용 상세 PRD 작성:
  - [desk-dr-homepage-prd.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/desk-dr-homepage-prd.md)

## 4. `.impeccable.md` 기준으로 정리한 디자인 방향
- 라이트 모드 우선
- 블루/그레이 기반의 정밀하고 신뢰감 있는 톤
- 편집적 레이아웃과 강한 타이포그래피 대비
- 진단, 측정, 정렬, 분석을 암시하는 시각 언어 활용
- 모바일 우선 반응형 설계
- 피해야 할 방향:
  - 보라 계열 SaaS 그라디언트
  - 의미 없는 글래스모피즘
  - 반복적인 카드 그리드
  - 기존 포트폴리오와 유사한 안전한 템플릿형 히어로

## 5. 작성한 PRD 핵심 내용
- PRD는 홈 1페이지 기준의 구현 문서로 작성했다.
- 주요 포함 항목:
  - 문서 개요
  - 제품 목표
  - 타겟 유저 분석
  - 포지셔닝
  - 정보 구조
  - 섹션 상세 명세
  - 전환 설계
  - 디자인 시스템 가이드
  - 콘텐츠 가이드
  - UX/UI 가이드
  - 개발 가정
  - 수용 기준
- 핵심 전환 목표는 `3분 만에 내 책상 진단받기` CTA를 통한 문의 폼 이동으로 정의했다.

## 6. 실제 구현한 초기 랜딩페이지
- 정적 웹페이지 형태로 초기 버전을 구현했다.
- 생성 파일:
  - [index.html](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/index.html)
  - [styles.css](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/styles.css)
  - [script.js](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/script.js)
  - [favicon.svg](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/favicon.svg)
- 구현 순서는 PRD 기준으로 `Hero → Problem → Solution → Proof → About → Contact`를 따랐다.
- `script.js`는 문법 확인을 마쳤다.

## 7. 로컬 참고 자료 조사 내용
- 현재 프로젝트 내부에는 Desk-Dr 관련 기획 및 구현 파일이 존재한다.
- 상위 `website` 폴더에는 이전 포트폴리오 작업들이 있으며, 다음 경로들이 주요 레퍼런스로 확인됐다.
  - `/Users/jihoonyoon/Desktop/business/website/portfolio-4`
  - `/Users/jihoonyoon/Desktop/business/website/portfolio-5`
  - `/Users/jihoonyoon/Desktop/business/website/portpolio-6`
- 다만 이 이전 작업들이 시각적으로 비슷한 패턴을 만들어내는 원인이 되기도 했다.

## 8. `impeccable` 설치 관련 정리
- 사용자는 `npx skills add pbakaus/impeccable`로 스킬을 설치했다.
- 설치 결과:
  - `~/.agents/skills/` 아래에 21개 스킬이 전역 설치됨
- 대표 스킬:
  - `frontend-design`
  - `teach-impeccable`
  - `polish`
  - `adapt`
- 이후 프로젝트 루트에 `.impeccable.md`를 별도로 만들어 Desk-Dr 전용 디자인 컨텍스트를 저장했다.

## 9. 현재 구현본에 대한 문제 인식
- 사용자는 현재 랜딩페이지가 이전 프로젝트와 너무 비슷하다고 지적했다.
- 분석 결과, 실제로 다음 패턴이 반복되고 있었다.
  - 연한 블루/그레이 배경과 흐린 그라디언트
  - 둥근 pill형 헤더와 CTA
  - 왼쪽 큰 카피, 오른쪽 비주얼 보드 구조
  - 메인 보드 위에 떠 있는 보조 카드/패널
- 결론:
  - 브랜드는 Desk-Dr로 바뀌었지만 시각 문법은 이전 프로젝트와 크게 다르지 않았다.
  - 현재 첫 화면은 전면 재설계가 필요한 상태로 판단했다.

## 10. 현재 서버 상태
- 로컬 서버를 열어 확인 가능한 상태로 두었다.
- 접속 주소:
  - [http://127.0.0.1:4173](http://127.0.0.1:4173)
- 최근 확인 시 정상 응답(`200 OK`) 상태였다.

## 11. 다음 작업을 위한 현재 합의
- 다음 디자인 작업에서는 기존 포트폴리오와 겹치는 시각 문법을 버리고 처음부터 다시 설계해야 한다.
- 특히 다음 요소는 재사용하지 않는 방향으로 진행한다.
  - pill 헤더
  - 둥근 유리 카드 중심 히어로
  - 익숙한 좌카피/우비주얼 템플릿
  - 장식용 플로팅 카드 반복
- 새 시안은 [.impeccable.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/.impeccable.md)를 최대한 반영해 보다 고유한 디자인 언어로 다시 만드는 것이 목표다.

## 12. 현재 기준 파일 목록
- [desk-dr-homepage-plan.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/desk-dr-homepage-plan.md)
- [desk-dr-homepage-prd.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/desk-dr-homepage-prd.md)
- [.impeccable.md](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/.impeccable.md)
- [index.html](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/index.html)
- [styles.css](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/styles.css)
- [script.js](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/script.js)
- [favicon.svg](/Users/jihoonyoon/Desktop/business/website/portfolio-7-desk/favicon.svg)
