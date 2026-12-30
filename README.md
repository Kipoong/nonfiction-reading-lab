# 비문학 독해 연습실

매일 국어 비문학 5편과 영어 독해 5편을 읽고 푸는 웹앱입니다. 전체 요구사항은 [CLAUDE.md](CLAUDE.md)에 있습니다.

- 국어: 고3 수능 비문학 형식(5지선다)
- 영어: 고1·고2·고3·수능 수준을 섞어서 제공

수록 지문은 모두 새로 쓴 글이며, 기출 원문은 포함하지 않습니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 을 엽니다. API 키나 `.env` 없이 샘플 지문으로 동작합니다.

## 진행 상황

- [x] Phase 1: 5개 화면, 샘플 지문, DB 마이그레이션
- [ ] Phase 2: AI 지문 생성기와 Vercel Cron
- [ ] Phase 3: Supabase 연동과 로그인
- [ ] Phase 4: 배포 문서

Phase 1의 답안·북마크·설정은 브라우저 localStorage에 저장됩니다.

## 구조

| 경로 | 역할 |
| --- | --- |
| `src/app` | 화면(`/`, `/passages/[id]`, `/archive`, `/review`, `/settings`) |
| `src/lib/schema.ts` | 타입, 분량 기준, Zod 검증 규칙 |
| `src/lib/passages.ts` | 지문 조회. Phase 3에서 Supabase 쿼리로 교체 |
| `src/lib/seed` | 샘플 지문 |
| `src/lib/store.ts` | 학습 기록 저장소 |
| `supabase/migrations` | 테이블과 RLS 정책 |

## 검사

```bash
npm run typecheck
npm run lint
npm run validate:seed
npm run build
```
