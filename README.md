# 🎹 피아노 연습 기록 (Piano Practice Log)

피아노 연습 시간과 곡별 진도(시작 → 연습 중 → 완성)를 기록하는 React SPA입니다.
"버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기" 미션 결과물이며,
미션 1 포트폴리오 [From Music to AI](https://coolgirl2046.github.io)와 이어지는 작업입니다.

- 배포 URL: https://piano-practice-log.vercel.app
- 소스 코드: https://github.com/coolgirl2046/piano-practice-log

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React 19 (JavaScript) |
| 빌드 도구 | Vite |
| 라우팅 | React Router |
| 백엔드(DB) | Firebase Cloud Firestore |
| 스타일 | 순수 CSS (CSS 변수로 라이트/다크 테마) |
| 배포 | Vercel |

## 로컬 실행 방법

```bash
# 1. 코드 받기
git clone https://github.com/coolgirl2046/piano-practice-log.git
cd piano-practice-log

# 2. 패키지 설치
npm install

# 3. 환경변수 파일 만들기 (.env.example 을 복사한 뒤 값 채우기)
cp .env.example .env
#   VITE_FIREBASE_API_KEY=... 등 6개 값

# 4. 개발 서버 실행 → http://localhost:5173
npm run dev
```

Firebase 콘솔에서 Firestore Database를 만든 뒤, **규칙(Rules)** 탭에 `firestore.rules` 내용을 붙여넣고 게시합니다.
`practices` 컬렉션은 앱에서 첫 기록을 저장할 때 자동으로 생깁니다.

> `.env` 는 `.gitignore` 에 포함되어 있어 GitHub에 올라가지 않습니다.
> 배포 시에는 Vercel 대시보드 → Settings → Environment Variables 에 같은 6개 값을 등록합니다.

## 이 앱만의 컨셉: 연습 기록을 "악보"처럼

음악 전공자의 시선으로, 흔한 카드 게시판 대신 악보의 언어로 데이터를 보여줍니다.

- **진도 = 셈여림**: 시작 `pp` → 연습 중 `mf` → 완성 `ff`. 곡이 점점 "커지는" 과정을 크레셴도(`pp < mf < ff`)로 표시
- **이번 주 연습 악보**: 최근 7일 연습 시간을 오선지 위 음표 높이로 표현, 쉰 날은 쉼표(𝄽)
- **레퍼토리 화면**: 같은 곡의 여러 연습 기록을 곡 단위로 묶어 누적 시간·연습 횟수·진도 흐름을 보여줌
- **흑백 건반 팔레트**: 색은 흰건반·검은건반 두 가지만. 진도 배지도 흰건반(테두리) → 회색 → 검은건반(꽉 참)으로 채워짐. 빨강은 오류 표시에만 사용
- **피아노 건반 UI**: 메뉴 아래 건반 띠, 진도 필터는 누르면 눌려 들어가는 건반 모양
- **마디 디자인**: 카드 왼쪽은 세로줄, 완성한 곡은 악보 끝의 겹세로줄처럼 표시
- **연습 명언**: 홈에 들어올 때마다 다른 명언 (예: "아주 천천히 연습하면, 아주 빠르게 발전합니다." — 슈테판 헬러, 이시도르 필리프 인용)
- **상태 문구**: 로딩은 "조율 중", 빈 상태는 "쉼표뿐", 404는 "빈 마디"

## 라우트 (8개)

| 주소 | 화면 |
| --- | --- |
| `/` | 홈: 통계, 이번 주 연습 오선 그래프, 최근 기록 3개 |
| `/practices` | 목록: 진도 필터, 곡명/작곡가 검색, 합계 시간 |
| `/practices/new` | 새 기록 등록 폼 |
| `/practices/:id` | 상세 + 삭제 |
| `/practices/:id/edit` | 수정 폼 |
| `/repertoire` | 곡별 레퍼토리: 누적 시간, 진도 흐름, 회차 펼치기 |
| `/about` | 소개 |
| `*` | 404 Not Found |

## 핵심 데이터: Firestore `practices` 컬렉션

| 필드 | 의미 |
| --- | --- |
| `title` | 곡명 (필수) |
| `composer` | 작곡가 (필수, 편곡자는 "바흐 (부조니 편곡)"처럼 함께 적음) |
| `minutes` | 연습 시간(분, 1~600) |
| `practiced_on` | 연습 날짜 |
| `status` | 진도: `started`(시작) / `practicing`(연습 중) / `done`(완성) |
| `memo` | 메모 (선택) |
| `createdAt` | 생성 시각 (서버 시간, 같은 날짜 정렬용) |

## 폴더 구조

```
src/
├─ pages/        # 라우트 하나 = 페이지 하나 (데이터를 불러오고 화면을 조립)
├─ components/   # 재사용 UI 컴포넌트 (Layout을 뺀 16개는 props로 동작)
├─ hooks/        # 커스텀 훅: usePractices, usePracticeDetail
├─ lib/          # Firebase 연결, API 함수, 검증/포맷 같은 순수 함수
└─ context/      # 전역 상태: 테마, 알림(토스트)
```

### 재사용 컴포넌트 (props로 표시나 동작이 달라지는 16개 + 공통 레이아웃 1개)

`Button`(variant, loading) · `FormField`(label, error, as) · `Loading`(message) · `ErrorState`(message, onRetry) ·
`EmptyState`(message, action) · `StatusBadge`(status) · `StatusFilter`(value, onChange) · `SearchInput`(value, onChange) ·
`StatCard`(label, value) · `PracticeCard`(practice) · `PracticeList`(practices) · `PracticeForm`(initialValues, onSubmit) ·
`Toast`(message, type) · `WeeklyStaff`(days) · `QuoteBlock`(quotes) · `RepertoireItem`(piece)

공통 레이아웃: `Layout`(props 없음. 헤더·네비게이션·건반 띠를 그리고 `<Outlet />` 자리에 각 페이지를 표시)

**쪼갠 기준**: ① 두 군데 이상에서 쓰이는가 ② 데이터를 몰라도 props만으로 그릴 수 있는가.
그래서 "데이터를 불러오는 일"은 페이지와 훅이, "그리는 일"은 컴포넌트가 맡습니다.

## 상태는 어디에 두었나

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값·검증 에러·제출 중 | `PracticeForm` | 폼 안에서만 쓰임 (controlled input) |
| 목록/상세 데이터, 로딩, 에러 | `usePractices` / `usePracticeDetail` 훅 | 여러 페이지가 같은 흐름을 재사용 |
| 회차 펼침 여부 | `RepertoireItem` | 곡마다 따로 열고 닫아야 하므로 각 곡 컴포넌트가 가짐 |
| 진도 필터, 검색어 | `PracticeListPage` | 필터 버튼과 목록 둘 다 필요 → 공통 부모로 끌어올림 |
| 테마, 알림 | Context (전역) | 페이지를 이동해도 유지되어야 함 |

데이터는 **위에서 아래로**(props), 이벤트는 **아래에서 위로**(`onChange`, `onSubmit` 콜백) 흐릅니다.

## 상태 변경 → 렌더링 변화 지점

1. 진도 필터 클릭 / 검색어 입력 → 보이는 카드 목록과 합계 시간 변경
2. 연습 시간 입력 → 폼 아래 "= 1시간 30분" 미리보기 변경
3. 저장/삭제 성공 → 화면 하단 알림(토스트) 표시 후 페이지 이동
4. 테마 버튼 클릭 → 전체 색상 라이트/다크 전환
5. 제출 시작 → 버튼 비활성화 + 스피너 + "저장 중…"
6. 홈 "다른 문구 ↻" 클릭 → 연습 명언이 다른 문구로 바뀜
7. 레퍼토리 "회차 보기" 클릭 → 그 곡의 연습 기록 목록 펼침/접힘

## useEffect와 데이터 요청

`usePracticeDetail(id)` 안의 `useEffect`는 **화면이 처음 나타날 때**, 그리고 **주소의 `id`가 바뀔 때** 실행됩니다.
실행되면 `loading=true` → Firestore 요청 → 성공 시 `practice` 저장 / 실패 시 `error` 저장 → `loading=false` 순서로
상태가 바뀌고, 페이지는 이 상태에 따라 `Loading` / `ErrorState` / `EmptyState` / 실제 내용 중 하나를 그립니다.

## 미션 1(바닐라 JS)과 비교

| | 미션 1: From Music to AI | 미션 2: 이 프로젝트 |
| --- | --- | --- |
| 화면 갱신 | `innerHTML`, `classList`로 DOM을 **직접** 수정 | state만 바꾸면 React가 화면을 **알아서** 다시 그림 |
| 로딩/에러/빈 상태 | 함수 안에서 if문으로 HTML 문자열 교체 | `Loading`·`ErrorState`·`EmptyState` 컴포넌트로 통일 |
| 페이지 | 한 페이지 + 스크롤 섹션 | React Router로 8개 라우트, 새로고침 없이 전환 |
| 데이터 | GitHub API **읽기만** | Firestore로 **등록/조회/수정/삭제** |
| 다크모드 | 버튼 이벤트에서 직접 클래스 토글 | `ThemeContext` 전역 상태 → `data-theme` 반영 |

## 보너스 과제

- **전역 상태**: `ThemeContext`(테마), `ToastContext`(알림)
- **성능 최적화**: `useMemo`(필터 결과·통계·레퍼토리 묶음 계산), `useCallback`(훅의 load 함수), `React.memo`(`PracticeCard`)
