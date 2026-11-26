# MOA Amplitude 이벤트 & 플로우

클라이언트 SDK(`@amplitude/analytics-browser`)로만 전송.  
환경변수: `AMPLITUDE_API_KEY`

---

## A/B 테스트

| Variant | 첫 화면 | 설명 |
|---|---|---|
| `a` | `landing` | 기존 퍼널 (랜딩 → 샘플/신청) |
| `b` | `apply` | 뒤집힌 퍼널 (신청 먼저 → 샘플은 CTA로) |

- 배정: `sessionStorage` (`moa.ab_variant`), 50/50
- 강제: `?ab=a` / `?ab=b`
- 모든 이벤트에 `ab_variant` 자동 포함
- Identify user property: `ab_variant`

```
A: landing → preview/offer → apply → success
B: apply ──(제작 샘플 보러가기)──► landing → …
```

---

## 유저 플로우

```
landing
  ├─ 그림책 미리보기 → preview → offer → apply → success
  └─ 무료 제작 신청하기 → offer → apply → success

apply (B first)
  └─ 제작 샘플 보러가기 → landing
```

| Screen | 화면 |
|---|---|
| `landing` | 랜딩 |
| `preview` | 그림책 미리보기 |
| `offer` | 무료 제작 안내 |
| `apply` | 인스타그램 아이디 신청 |
| `success` | 신청 완료 |

---

## 이벤트 목록

공통 프로퍼티: `ab_variant` (`a` \| `b`)

| 이벤트 | 언제 | 추가 프로퍼티 |
|---|---|---|
| `ab_assigned` | 세션 첫 배정 | `ab_variant` |
| `landing_view` | 랜딩 진입 | — |
| `apply_view` | 신청 화면 진입 | — |
| `hero_cta_clicked` | 랜딩 CTA 클릭 | `source` |
| `onboarding_started` | 그림책 미리보기 진입 | — |
| `storybook_preview_viewed` | 미리보기 페이지 | `page` |
| `free_application_clicked` | 무료 제작 CTA | `source` |
| `sample_cta_clicked` | B 신청→홈(샘플) CTA | `source`: `apply_header` \| `apply_body` \| `apply_toast` |
| `application_completed` | 인스타 신청 완료 | `instagram_id` |

---

## Identify (유저 프로퍼티)

1. 배정 시: `ab_variant`
2. 신청 완료 시: `setUserId("ig:{instagram_id}")` + `instagram_id` + `ab_variant`

---

## 전환율 보는 법 (권장)

1. **A 전환**  
   `landing_view` → `application_completed` where `ab_variant = a`

2. **B 전환**  
   `apply_view` → `application_completed` where `ab_variant = b`

3. **B가 샘플을 보고 신청했는지**  
   `sample_cta_clicked` → `landing_view` → `application_completed` (같은 `ab_variant = b`)

---

## 참고

- Autocapture: 세션만 ON
- UTM은 `sessionStorage` 후 신청 API에 전달
- Supabase 미연결이어도 `application_completed` + `instagram_id`는 클라이언트 전송
