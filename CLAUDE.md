# CLAUDE.md — 일일 국어 비문학·영어 독해 훈련 웹앱

## 1. 프로젝트 개요
- 매일 **국어 비문학 5편 + 영어 독해 5편(총 10편)**을 제공하는 일일 독해 훈련 웹앱.
- 난이도 및 분량 **4단계(`h1` 고1 / `h2` 고2 / `h3` 고3 / `univ` 대학교)**:
  - **국어 비문학:** 고1(700~900자), 고2(950~1,200자), 고3(1,300~1,700자), 대학교(1,800~2,500자)
  - **영어 독해:** 고1(150~200단어), 고2(220~280단어), 고3(300~400단어), 대학교(450~650단어)
- **하루 세트 구성(2026-12-30 변경, 난이도 관련 서술 중 우선):**
  - 국어 5편은 모두 **고3 수능 비문학 형식**(`h3`, 5지선다).
  - 영어 5편은 **고1·고2·고3·수능 수준을 골고루** 섞는다. `univ`는 화면에 `수능`으로 표시한다.
  - 저장소가 공개이므로 기출 원문은 싣지 않고, 같은 형식으로 새로 쓴 지문만 쓴다.
- **학습 흐름(2026-12-30 추가, 우선 적용):**
  - 새 지문은 **3일마다 한 세트(10편)**. 크론은 매일 돌면서 빠진 지문만 채운다.
  - 틀리면 문제마다 **총 3번**까지 다시 고를 수 있고, 그동안 정답·해설은 숨긴다. 끝나면 지문의 단어·구문·숙어·콜로케이션·구동사·슬랭을 아래에 보여 준다.
  - 달력에서 **다시 연습할 날짜와 지문**을 고른다.
  - 영어 지문은 **듣기·말하기 연습**을 제공한다(브라우저 음성 기능).
- 지문당 **문제 2~3개**(객관식 4~5지선다: 주제/요지, 세부 정보 일치/불일치, 추론, 어휘/문맥).
- 모든 지문에 **분야 태그**(인문/사회/경제/법/과학/기술/예술/철학), **예상 읽기 시간**, **정답·상세 해설**, **정답 근거 문장(`evidence_quote`)** 포함.
- 영어 지문은 추가로 **핵심 어휘·표현(구동사·콜로케이션 포함) 5~8개**와 **한국어 해석 토글** 지원.
- **초기 비용 원칙:** 기본은 사용자가 선택한 주력 난이도 1단계 기준 **하루 10편(국어 5 + 영어 5)** 생성. 추후 설정에서 복수 난이도 일괄 생성으로 확장 가능하게 설계.

## 2. 기술 스택
- **Framework:** Next.js (App Router, TypeScript, strict mode)
- **Styling:** Tailwind CSS + 최소 컴포넌트(shadcn/ui 선택)
- **Validation:** Zod (API 입력 및 LLM JSON 응답 검증)
- **DB & Auth:** Supabase (PostgreSQL + RLS + Email/Google OAuth)
- **Deploy & Scheduler:** Vercel + Vercel Cron Jobs (`0 20 * * *` UTC = 매일 KST 05:00)
- **AI 생성:** 서버 사이드 Route Handler에서만 호출(API 키 클라이언트 노출 절대 금지)

## 3. 데이터베이스 스키마 (`supabase/migrations/`)
1. `passages`
   - `id` (uuid, PK)
   - `study_date` (date, NOT NULL)
   - `language` (`'ko' | 'en'`, NOT NULL)
   - `level` (`'h1' | 'h2' | 'h3' | 'univ'`, NOT NULL)
   - `slot_no` (smallint, 1~5, NOT NULL)
   - `topic_category` (text, NOT NULL)
   - `title` (text, NOT NULL)
   - `body` (text, NOT NULL)
   - `translation_ko` (text, nullable — 영어 지문 전용)
   - `key_vocab` (jsonb, default `'[]'` — 영어 어휘·표현 배열)
   - `word_or_char_count` (int, NOT NULL)
   - `est_read_sec` (int, NOT NULL)
   - `created_at` (timestamptz, default now())
   - **UNIQUE:** `(study_date, language, level, slot_no)`
2. `questions`
   - `id` (uuid, PK)
   - `passage_id` (uuid, FK → `passages.id` on delete cascade)
   - `question_no` (smallint, 1~3, NOT NULL)
   - `question_type` (text, NOT NULL)
   - `prompt` (text, NOT NULL)
   - `choices` (jsonb, string[], NOT NULL)
   - `answer_index` (smallint, NOT NULL)
   - `explanation` (text, NOT NULL)
   - `evidence_quote` (text, NOT NULL)
   - **UNIQUE:** `(passage_id, question_no)`
3. `user_attempts`
   - `id`, `user_id` (FK → `auth.users`), `question_id` (FK), `passage_id` (FK), `selected_index`, `is_correct`, `read_duration_sec`, `attempted_at`
4. `bookmarks`
   - `id`, `user_id` (FK → `auth.users`), `passage_id` (FK), `memo`, `created_at`
   - **UNIQUE:** `(user_id, passage_id)`
5. `generation_logs`
   - `id`, `study_date`, `language`, `level`, `status`, `total_created`, `error_message`, `created_at`

### RLS 규칙
- `passages`, `questions`: 로그인 사용자(또는 공개 데모 모드 설정 시 anon) **SELECT만 허용**. 쓰기는 `service_role` 서버 라우트 전용.
- `user_attempts`, `bookmarks`: `auth.uid() = user_id` 인 본인 데이터만 CRUD 허용.
- `generation_logs`: `service_role` 전용.

## 4. 화면 구성
1. `/` **오늘의 지문:** 날짜, 국어/영어 탭, 난이도 칩(`고1`/`고2`/`고3`/`대학교`), 진행률(`X / 10`), 정답률, 지문 카드 목록.
2. `/passages/[id]` **독해 + 문제 풀이:**
   - 데스크톱: 좌측 지문 / 우측 문제 분할. 모바일: 탭 전환.
   - 읽기 타이머, 글자 크기(작게/보통/크게), 폰트(명조/고딕), 영어 해석 토글·핵심 어휘 카드.
   - 채점 후 상세 해설 + 지문 내 `evidence_quote` 자동 하이라이트.
   - 북마크 및 한 줄 메모 저장.
3. `/archive` **달력 아카이브:** 월간 달력, 날짜별 완료 배지, 키워드·분야·언어·난이도 필터/검색.
4. `/review` **오답노트 & 통계:** 틀린 문제 다시 풀기, 북마크 목록, 언어/난이도/분야별 정답률.
5. `/settings` **설정:** 기본 난이도, 하루 목표 시간, 다크모드, 수동 생성 트리거(`CRON_SECRET` 보호).

## 5. 디자인 원칙
- 장시간 독해해도 눈이 편한 **미니멀 에디토리얼(전자책) 스타일**.
- 넉넉한 여백, 본문 최대 너비 `68ch`, 줄간격 `1.8`, 모바일/데스크톱 반응형 필수.

## 6. 구현 단계 (한 번에 다 짜지 말고 단계별 승인 후 진행)
- **Phase 1 (MVP UI + 더미 데이터):** 폴더 구조, `.env.example`, Supabase SQL 마이그레이션, 고1~대학교 국어/영어 샘플 시드 데이터, 5개 화면 UI. (API 키 없이 즉시 실행 가능해야 함)
- **Phase 2 (AI 생성기 + Vercel Cron):** `/api/cron/generate-daily`, `CRON_SECRET` Bearer 인증, Zod 검증, 실패 시 최대 2회 재시도, `vercel.json` 크론 등록, 난이도·분량·분야 균형 프롬프트.
- **Phase 3 (Supabase 연동 + Auth):** 실제 DB CRUD, 로그인/로그아웃, 오답노트·북마크·통계 쿼리 연결.
- **Phase 4 (검증 & 배포 문서):** TypeScript/린트/빌드 에러 0건, `README.md`에 Supabase 설정 및 Vercel 환경변수 체크리스트 정리.

## 7. 필수 규칙 & 금지 사항
- API 키(`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`)는 **서버 전용**. `NEXT_PUBLIC_` 접두사 금지.
- 페이지 조회 시 AI 호출 금지. 항상 DB(또는 Phase 1 더미 시드)에서 조회.
- `user_attempts`/`bookmarks`에 클라이언트에서 임의 `user_id`를 신뢰하지 말고 서버/RLS에서 `auth.uid()` 기준으로 처리.
- 변경 완료 후 반드시 실행:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- 새 패키지 추가나 구조 변경 전에는 이유를 짧게 설명하고 진행.

## 8. 환경 변수 (`.env.example`)
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CRON_SECRET=
LLM_PROVIDER=anthropic
LLM_API_KEY=
LLM_MODEL=
```
