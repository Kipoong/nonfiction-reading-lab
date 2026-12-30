# 비문학 독해 연습실

3일마다 새로 나오는 국어 비문학 5편과 영어 독해 5편을 읽고 푸는 웹앱입니다. 전체 요구사항은 [CLAUDE.md](CLAUDE.md)에 있습니다.

- 국어: 고3 수능 비문학 형식(5지선다)
- 영어: 고1·고2·고3·수능 수준을 섞어서 제공
- 문제마다 3번까지 다시 고를 수 있고, 끝나면 해설과 지문 속 표현(단어·구문·숙어·콜로케이션·구동사·슬랭)을 보여 줍니다
- 달력에서 다시 연습할 날짜와 지문을 고릅니다
- 영어는 문장별 듣기와 따라 말하기를 연습합니다. 말하기는 Chrome, Edge, Safari에서 동작합니다

수록 지문은 모두 새로 쓴 글이며, 기출 원문은 포함하지 않습니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 을 엽니다. API 키나 `.env` 없이 샘플 지문으로 동작하며, 기록은 브라우저에 저장됩니다. Supabase를 연결하면 로그인이 켜지고 지문과 기록을 DB에서 읽고 씁니다.

## Supabase 연결

1. [supabase.com](https://supabase.com)에서 프로젝트를 만듭니다.
2. SQL Editor에서 `supabase/migrations`의 파일을 이름 순서대로 하나씩 실행합니다.
3. `.env.example`을 `.env.local`로 복사하고 API 키 화면의 값을 넣습니다. 새 형식의 키라면 publishable 키를 `NEXT_PUBLIC_SUPABASE_ANON_KEY`에, secret 키를 `SUPABASE_SERVICE_ROLE_KEY`에 넣습니다.
4. Authentication의 URL Configuration에서 Site URL을 배포 주소로 정하고, Redirect URLs에 `http://localhost:3000/**`와 `https://배포주소/**`를 추가합니다.
5. Google 로그인을 쓰려면 Authentication의 Google 제공자를 켭니다. 켜기 전에는 "Google 계정으로 계속하기"가 오류 화면으로 이어집니다.
6. 샘플 지문을 DB에도 넣으려면 `npm run seed:db`를 실행합니다. 이미 지문이 있는 자리는 건너뜁니다. 앞날의 세트를 미리 넣어 두면 앱에는 그 날짜(한국 시각)부터 나옵니다.

가입 확인과 비밀번호 재설정은 메일로 진행됩니다. Supabase 기본 메일은 발송량과 받는 주소가 제한되므로 여러 사람이 쓴다면 SMTP를 따로 설정하세요.

로그인하지 않은 방문자에게 지문을 공개하려면 `supabase/optional/public_demo.sql`을 실행합니다. 이때 방문자의 기록은 각자의 브라우저에 저장됩니다.

## 진행 상황

- [x] Phase 1: 5개 화면, 샘플 지문, DB 마이그레이션
- [x] Phase 2: AI 지문 생성기와 Vercel Cron
- [x] Phase 3: Supabase 연동과 로그인
- [ ] Phase 4: 배포 문서

난이도, 글자 크기, 테마 같은 화면 설정은 로그인해도 브라우저별로 저장됩니다.

## 지문 자동 생성

`vercel.json`의 크론이 매일 20:00 UTC(한국 시각 05:00)에 `/api/cron/generate-daily`를 호출합니다. 세트는 2026-12-30부터 3일마다 바뀝니다. 이번 세트가 다 차 있으면 AI를 부르지 않고 끝나며, 빠진 지문이 있으면 다음 날 채웁니다. 국어 5편과 영어 5편을 동시에 만들고, 검증을 통과한 지문만 Supabase에 저장합니다. 검증에 걸리면 문제점을 알려 주며 최대 2회 다시 만듭니다.

필요한 환경 변수(모두 서버 전용, `NEXT_PUBLIC_SUPABASE_URL` 제외):

| 이름 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 주소 |
| `SUPABASE_SERVICE_ROLE_KEY` | 지문을 저장할 때 쓰는 키 |
| `CRON_SECRET` | 16자 이상의 무작위 문자열. Vercel이 Bearer 토큰으로 보냅니다 |
| `LLM_API_KEY` | Claude API 키 |
| `LLM_MODEL` | 선택. 기본값 `claude-opus-5-6` |

먼저 `supabase/migrations`의 SQL을 파일 이름 순서대로 적용해야 합니다. 직접 실행하려면 설정 화면의 "지문 수동 생성"을 쓰거나 다음처럼 호출합니다.

```bash
curl -H "Authorization: Bearer $CRON_SECRET" http://localhost:3000/api/cron/generate-daily
```

- 이미 있는 지문은 건너뛰므로 여러 번 실행해도 안전합니다.
- 결과는 `generation_logs` 테이블과 Vercel 로그에 남습니다.
- Vercel 무료(Hobby) 플랜에서는 05:00~05:59 사이에 실행됩니다.

## 구조

| 경로 | 역할 |
| --- | --- |
| `src/app` | 화면(`/`, `/passages/[id]`, `/archive`, `/review`, `/settings`, `/login`) |
| `src/proxy.ts` | 로그인 세션 갱신 |
| `src/lib/supabase` | 브라우저용·서버용 Supabase 클라이언트 |
| `src/lib/schema.ts` | 타입, 분량 기준, Zod 검증 규칙 |
| `src/lib/passages.ts` | 지문 조회(Supabase 또는 샘플) |
| `src/lib/seed` | 샘플 지문 |
| `src/lib/generation` | 하루 편성, 프롬프트, 생성·검증·재시도, 저장 |
| `src/lib/store.ts` | 학습 기록 상태. 로그인하면 `remote-records.ts`로 DB에, 아니면 localStorage에 저장 |
| `supabase/migrations` | 테이블과 RLS 정책 |

## 검사

```bash
npm run typecheck
npm run lint
npm test
npm run validate:seed
npm run build
```
