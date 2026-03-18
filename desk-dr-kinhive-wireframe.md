# Desk-Dr x Kinhive 레이아웃 와이어프레임

## 1. 섹션 대응표

| Kinhive 구조 | Desk-Dr 적용 구조 | 목적 |
| --- | --- | --- |
| 헤더 + 로고 + 네비 + CTA | 헤더 + 섹션 네비 + `3분 진단 신청` CTA | 첫 화면에서 빠른 이동과 전환 확보 |
| 풀블리드 히어로 사진 + 오버레이 카드 | 데스크 환경 사진 + 진단 카드 | 서비스 정체성과 1차 CTA를 즉시 설명 |
| 다크 밴드 + 대형 선언문 + 3개 기능 | 다크 Problem 밴드 + 마찰 진단 3카드 | 사용자의 문제 인식을 먼저 선명하게 만듦 |
| 좌측 이미지 / 우측 인용문 스플릿 | Before/After 비주얼 / 후기 및 지표 | 감성보다 결과 중심 신뢰 형성 |
| 컬러 카드 CTA 섹션 + 좌우 분할 | Solution 프로토콜 카드 + 단계 설명 + CTA | 서비스가 어떻게 작동하는지 구조적으로 설명 |
| 2단 가격 카드 | 2단 산출물 카드 | “무엇을 보게 되고 무엇을 받게 되는지”를 명확히 전달 |
| 블로그 카드 섹션 | 포트폴리오 스냅샷 4카드 | 빠르게 사례의 결을 훑으며 신뢰 보강 |
| 다크 푸터 + 브랜드/링크/뉴스레터 | About + Contact + 사업정보 푸터 | 브랜드 철학, 문의 경로, 운영 정보를 마지막에 집약 |

## 2. 데스크톱 와이어프레임

```text
[Sticky Header]
Brand                         Problem Proof Solution About Contact     CTA

[Hero / Full-bleed Workspace Photo]
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│  [Overlay Diagnostic Card]                                                 │
│  Eyebrow                                                                   │
│  Main headline                                                             │
│  Supporting paragraph                                                      │
│  Primary CTA / Secondary CTA                                               │
│  Trust chips                                                               │
│                                                                            │
│                                              [floating diagnostic note]    │
│                                          01            02                  │
│                               03                                           │
└────────────────────────────────────────────────────────────────────────────┘
[Metric Rail x4]

[Problem Band / Dark]
┌────────────────────────────────────────────────────────────────────────────┐
│ Eyebrow                                                                    │
│ Large editorial headline                                                   │
│ Supporting paragraph                                                       │
│                                           + posture + cable noise + ...    │
│                                                                            │
│ [Problem Card 01] [Problem Card 02] [Problem Card 03]                     │
└────────────────────────────────────────────────────────────────────────────┘

[Proof Split]
┌──────────────────────────────────────┬─────────────────────────────────────┐
│ [Before visual] [After visual]       │ Eyebrow                             │
│                                      │ Large testimonial quote             │
│                                      │ Attribution                         │
│                                      │ Detail paragraph                    │
│                                      │ Metric 1                            │
│                                      │ Metric 2                            │
│                                      │ Text link                           │
└──────────────────────────────────────┴─────────────────────────────────────┘

[Solution]
Eyebrow
Section headline
Support paragraph

┌──────────────────────────────────────┬─────────────────────────────────────┐
│ Step intro                           │ [Consultant / desk visual]         │
│ Step 01                              │ [floating note]                    │
│ Step 02                              │                                     │
│ Step 03                              │                                     │
│ CTA / CTA                            │                                     │
└──────────────────────────────────────┴─────────────────────────────────────┘

[Output Cards]
┌──────────────────────────────────────┬─────────────────────────────────────┐
│ During Diagnosis                     │ After Consulting                    │
│ Summary                              │ Summary                             │
│ Bullet list                          │ Bullet list                         │
│ Button                               │ Button                              │
└──────────────────────────────────────┴─────────────────────────────────────┘

[Portfolio Strip]
Heading + support
[Case 01] [Case 02] [Case 03] [Case 04]

[About + Contact Footer Scene]
┌──────────────────────────┬──────────────────────┬───────────────────────────┐
│ Brand statement          │ Consultant visual    │ Contact form              │
│ About stats              │ Profile bullets      │ Fields + submit           │
└──────────────────────────┴──────────────────────┴───────────────────────────┘
Channels / Business info
Legal statement
```

## 3. 모바일 와이어프레임

```text
[Sticky Header]
Brand                                  Menu

[Hero]
[Photo]
[Overlay card full width]
Headline
Body
CTA / CTA
Trust chips
[Metric card]
[Metric card]
[Metric card]
[Metric card]

[Problem Band]
Headline
Body
Tag chips
[Card]
[Card]
[Card]

[Proof]
[Before]
[After]
[Quote panel]

[Solution]
Heading
[Step card]
[Visual]

[Output]
[Card]
[Card]

[Portfolio]
[Card]
[Card]
[Card]
[Card]

[About / Contact]
About
Profile visual
Form
Channels
Business info
Legal
```

## 4. 구현 메모

- Kinhive의 “사진 위 카드” 구조는 Desk-Dr에서 `진단 카드` 역할로 전환한다.
- 가격표 구조는 실제 요금제 대신 `진단 중 보는 기준 / 진단 후 받는 결과물` 2열 카드로 치환한다.
- 블로그 카드 스트립은 `포트폴리오 스냅샷`으로 바꿔 2차 KPI인 사례 검토를 지원한다.
- 마지막 푸터는 단순 링크 영역이 아니라 `About + Contact`를 묶은 브랜드 엔딩 장면으로 사용한다.
