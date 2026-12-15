# 🎹 피아노 연습 기록 (Piano Practice Log)

피아노 연습 시간과 곡별 진도(시작 → 연습 중 → 완성)를 기록하는 React SPA입니다.
"버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기" 미션 결과물이며,
미션 1 포트폴리오 [From Music to AI](https://coolgirl2046.github.io)와 이어지는 작업입니다.

- 배포 URL: https://piano-practice-log.vercel.app
- 소스 코드: https://github.com/coolgirl2046/piano-practice-log
- 배포판 동작 증거: 아래 [배포판 동작 확인](#배포판-동작-확인-crud-증거) 참고 (캡처 5장 + 검증 표)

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

## 배포판 동작 확인 (CRUD 증거)

아래 캡처 5장은 **배포 사이트(piano-practice-log.vercel.app)** 에서 직접 찍은 화면입니다. 주소창에서 배포 주소를 확인할 수 있습니다.
테스트용 기록 "스케일, 아르페지오"(하농, 180분) 하나로 등록 → 조회 → 수정 → 삭제를 차례로 확인했습니다.

| 순서 | 확인한 동작 | 캡처 |
| --- | --- | --- |
| 1 | 빈 폼으로 저장 → 칸마다 오류 문구 표시(필드별 검증) | [1-validation](docs/screenshots/deploy/1-validation.png) |
| 2 | **등록(Create)** 후 상세 화면으로 이동, 저장된 값이 조회됨(Read) | [2-create-detail](docs/screenshots/deploy/2-create-detail.png) |
| 3 | **수정(Update)**: 진도를 pp(시작) → mf(연습 중)로 변경 | [3-update](docs/screenshots/deploy/3-update.png) |
| 4 | **삭제(Delete)** 후 같은 기록 주소로 접속 → "해당 기록을 찾을 수 없습니다" | [4-delete](docs/screenshots/deploy/4-delete.png) |
| 5 | 없는 주소(/abc) 접속 → 404 페이지 | [5-404](docs/screenshots/deploy/5-404.png) |

![배포판 등록 후 상세](docs/screenshots/deploy/2-create-detail.png)
![배포판 수정 후 상세](docs/screenshots/deploy/3-update.png)

### 검증 결과 표

"배포판"은 배포 사이트에서 직접, "로컬"은 같은 Firestore에 연결한 개발 서버에서 브라우저 자동화(puppeteer)로 확인한 결과입니다.
로딩·요청 실패는 배포판에서 일부러 만들기 어려워, 로컬에서 네트워크 요청을 지연하거나 차단해 확인했습니다.

| 확인 항목 | 확인 방법 | 결과 | 환경 |
| --- | --- | --- | --- |
| 필드별 검증 | 빈 폼으로 저장 → 칸마다 오류 문구 | 통과 | 배포판 |
| 등록 → 조회 | 등록 → 상세 화면과 목록에 표시 | 통과 | 배포판 |
| 수정 → 새로고침 후 유지 | 메모 수정 → 상세 화면에서 F5 → 변경값 유지 | 통과 | 배포판 |
| 삭제 | 삭제 → 목록과 Firestore에서 사라짐 | 통과 | 배포판 |
| 목록 새로고침 | /practices에서 F5 → 404 없이 목록 표시 | 통과 | 배포판 |
| 404 | /abc 접속 | 통과 | 배포판 |
| 로딩 상태 | Firestore 응답 4초 지연 → "조율 중…" 표시 ([캡처](docs/screenshots/local/09-loading.png)) | 통과 | 로컬 |
| 검색 결과 없음 | 검색어 "zzzz" → "조건에 맞는 기록이 없습니다" | 통과 | 로컬 |
| 요청 실패(조회) | Firestore 요청 차단 → 오류 화면 + 다시 시도 버튼 ([캡처](docs/screenshots/local/10-error.png)) | 통과 | 로컬 |
| 글자 수 제한 | 곡명 101자, 메모 1001자로 저장 → 칸 아래 오류 문구, 저장 안 됨 | 통과 | 로컬 |
| 보안 규칙(서버 검사) | 화면을 거치지 않고 SDK로 직접 요청: 정상 등록·수정·삭제 3건 허용, 작곡가 없음·곡명 공백·101자·시간 601·시간 문자열·날짜 형식·진도 이상값·메모 1001자·모르는 필드·생성 시각 조작·다른 컬렉션·수정으로 생성 시각 변경·수정으로 시간 0 등 13건 거부 | 통과 (16/16) | 실제 Firestore |
| 저장 응답 시간 초과 | 요청 차단 후 저장 → 10초 뒤 시간 초과 안내, 버튼 다시 활성화 | 통과 | 로컬 |

## 화면 캡처 (주요 라우트)

| 화면 | 캡처 |
| --- | --- |
| `/` 홈 | [01-home](docs/screenshots/local/01-home.png) · [다크 모드](docs/screenshots/local/08-home-dark.png) |
| `/practices` 목록 + "연습 중" 필터 | [02-list-filter](docs/screenshots/local/02-list-filter.png) |
| `/repertoire` 곡별 레퍼토리 | [03-repertoire](docs/screenshots/local/03-repertoire.png) |
| `/practices/new` 폼 오류 · 시간 환산 미리보기 | [04-form-errors](docs/screenshots/local/04-form-errors.png) · [05-form-preview](docs/screenshots/local/05-form-preview.png) |
| `/practices/:id` 상세 | [06-detail](docs/screenshots/local/06-detail.png) |
| `*` 404 | [07-404](docs/screenshots/local/07-404.png) |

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

## 왜 Firebase(Firestore)를 선택했나

처음에는 Supabase로 구현을 시작했지만, 다음 이유로 Firebase Cloud Firestore로 바꾸었습니다.

1. **사용 경험**: 이전에 Firebase를 써 본 적이 있어 콘솔 설정, 웹 앱 등록, 보안 규칙 구조에 익숙했습니다. 3일 안에 끝내야 하는 과제라 처음 보는 도구를 익히는 시간을 줄이는 것이 중요했습니다.
2. **서버 없이 CRUD**: 브라우저에서 Firebase SDK 함수(`addDoc`, `getDocs`, `updateDoc`, `deleteDoc`)로 바로 등록·조회·수정·삭제할 수 있어, 별도 백엔드 서버 없이 프론트엔드 SPA 과제 범위 안에서 끝낼 수 있습니다.
3. **데이터 모양과 잘 맞음**: 다루는 데이터가 "연습 기록" 1종이고 다른 표와의 관계(조인)가 필요 없어, 기록 하나를 문서(document) 하나로 저장하는 Firestore 방식이 단순합니다.
4. **보안 규칙으로 한 번 더 검사**: 화면의 검증과 별개로, Firestore 규칙에서 "곡명은 빈 문자열이 아니어야 하고 연습 시간은 1 이상의 정수"를 서버 쪽에서 다시 검사합니다(`firestore.rules`).

데이터 연결 코드는 `src/lib/firebase.js`와 `src/lib/practiceApi.js` 두 파일에만 있어서, Supabase에서 Firebase로 바꿀 때 페이지·컴포넌트 코드는 고치지 않았습니다.

## Firebase 연동에서 겪은 어려움과 해결

| 어려움 | 원인 | 해결 |
| --- | --- | --- |
| 테스트 모드 30일 만료 | 테스트 모드 규칙은 30일 뒤 모든 접근을 막음 | 프로덕션 모드로 만들고 `practices` 컬렉션만 허용하는 규칙을 직접 작성·게시 |
| 보안 규칙이 화면 검증보다 느슨함 | 처음 규칙은 곡명과 연습 시간만 검사해, 화면을 거치지 않은 요청은 작곡가 없이도 저장 가능 | 화면 검증과 같은 기준(필드 목록, 글자 수, 시간 범위, 날짜 형식, 진도 값, 생성 시각 고정)을 규칙에 추가하고 직접 요청 16건으로 확인 |
| 요청 실패가 "기록 없음"으로 보임 | `getDocs`는 서버에 닿지 못하면 비어 있는 캐시 결과를 돌려줘, 오류 대신 빈 상태가 표시됨 | 조회를 `getDocsFromServer`·`getDocFromServer`로 바꿔 서버에서 못 받으면 오류 화면이 뜨게 함 |
| 연결이 끊기면 "저장 중…"에 멈춤 | 쓰기 요청은 연결이 돌아올 때까지 응답 없이 기다림 | 10초 안에 서버 응답을 확인하지 못하면 시간 초과 안내를 표시하고 버튼을 다시 활성화 (요청은 나중에 늦게 반영될 수 있음) |
| 두 기준으로 정렬 | 날짜와 생성 시각 두 필드로 정렬하려면 Firestore 복합 색인이 필요 | 기록 수가 적어 브라우저에서 정렬(`fetchPractices`) |
| API 키 관리 | 설정값을 코드에 넣으면 GitHub에 올라감 | `.env`(gitignore 처리)에 `VITE_FIREBASE_...` 6개로 두고, 배포는 Vercel 대시보드 Environment Variables에 따로 등록 |

## 폴더 구조

```
src/
├─ main.jsx                 # 앱 시작점: BrowserRouter, ThemeProvider, ToastProvider로 감싸기
├─ App.jsx                  # 라우트 8개 정의 (Layout 안에 페이지가 들어감)
├─ index.css                # 흑백 건반 팔레트, 라이트/다크 테마 변수
├─ pages/                   # 라우트 하나 = 페이지 하나 (데이터를 불러오고 화면을 조립)
│  ├─ HomePage.jsx          #   /
│  ├─ PracticeListPage.jsx  #   /practices
│  ├─ PracticeNewPage.jsx   #   /practices/new
│  ├─ PracticeDetailPage.jsx#   /practices/:id
│  ├─ PracticeEditPage.jsx  #   /practices/:id/edit
│  ├─ RepertoirePage.jsx    #   /repertoire
│  ├─ AboutPage.jsx         #   /about
│  └─ NotFoundPage.jsx      #   * (404)
├─ components/              # 재사용 UI 컴포넌트 16개 + 공통 레이아웃 1개 (아래 표)
├─ hooks/
│  ├─ usePractices.js       # 목록 불러오기 → { practices, loading, error, reload }
│  └─ usePracticeDetail.js  # 기록 하나 불러오기 → { practice, loading, error, reload }
├─ lib/                     # React와 무관한 코드
│  ├─ firebase.js           #   환경변수로 Firebase 연결
│  ├─ practiceApi.js        #   Firestore 등록·조회·수정·삭제 함수
│  ├─ practice.js           #   검증, 진도 상수, 시간 포맷, 곡별 묶기
│  └─ quotes.js             #   홈 제목 문구 30개
└─ context/
   ├─ ThemeContext.jsx      # 전역 상태: 라이트/다크 테마
   └─ ToastContext.jsx      # 전역 상태: 저장·삭제 알림
```

### 재사용 컴포넌트 (props로 표시나 동작이 달라지는 16개 + 공통 레이아웃 1개)

**쪼갠 기준**: ① 두 군데 이상에서 쓰이는가 ② 데이터를 몰라도 props만으로 그릴 수 있는가.
그래서 "데이터를 불러오는 일"은 페이지와 훅이, "그리는 일"은 컴포넌트가 맡습니다.

| 컴포넌트 | 주요 props | 분리한 이유 | 쓰는 곳 |
| --- | --- | --- | --- |
| `Button` | variant, loading | 버튼 모양과 "제출 중 스피너"를 한 곳에서 통일 | 폼, 상세, 오류 화면 등 |
| `FormField` | label, error, as | 라벨·입력칸·오류 문구·접근성 속성을 매번 반복하지 않기 위해 | `PracticeForm`의 6개 칸 |
| `Loading` | message | 로딩 표시를 모든 화면에서 같은 모양으로 | 데이터를 쓰는 5개 페이지 |
| `ErrorState` | message, detail, onRetry | 오류 표시와 "다시 시도"를 같은 모양으로 | 데이터를 쓰는 5개 페이지 |
| `EmptyState` | message, action | 빈 상태·찾을 수 없음·404를 같은 모양으로 | 목록, 홈, 상세, 수정, 레퍼토리, 404 |
| `StatusBadge` | status | 진도 → 셈여림 기호 변환 규칙을 한 곳에 | 카드, 상세 |
| `StatusFilter` | value, onChange | 필터 UI와 상태를 분리 (상태는 부모가 가짐) | 목록 |
| `SearchInput` | value, onChange | 검색칸 UI와 상태를 분리 | 목록 |
| `StatCard` | label, value | 숫자 카드 3개를 같은 모양으로 | 홈 |
| `PracticeCard` | practice | 기록 한 건 표시. `React.memo`로 바뀐 카드만 다시 그림 | 목록, 홈 |
| `PracticeList` | practices | 카드 목록 배치를 한 곳에 | 목록, 홈 |
| `PracticeForm` | initialValues, onSubmit | 등록과 수정이 같은 폼을 쓰고 저장 함수만 다름 | 등록, 수정 |
| `Toast` | message, type | 알림 모양 | `ToastContext` |
| `WeeklyStaff` | days | 오선 그래프 그리기(SVG 계산)를 페이지에서 분리 | 홈 |
| `QuoteBlock` | quotes | 문구 고르기와 "다른 문구" 상태를 홈에서 분리 | 홈 |
| `RepertoireItem` | piece | 곡마다 펼침 상태를 따로 가져야 해서 | 레퍼토리 |
| `Layout` | (없음) | 헤더·네비게이션·건반 띠를 모든 페이지에 공통으로. `<Outlet />` 자리에 현재 페이지 | `App.jsx` |

### 커스텀 훅으로 분리한 기준과 효과

**기준**: "Firestore에서 불러오기 + 로딩 + 오류 + 다시 시도"라는 같은 흐름이 여러 페이지에서 반복되면 훅으로 뺍니다.

- `usePractices()`는 홈, 목록, 레퍼토리 3개 페이지가 함께 씁니다. 훅이 없었다면 같은 `useState` 3개와 `useEffect`, `try/catch`를 세 번 써야 했습니다.
- `usePracticeDetail(id)`는 상세와 수정 2개 페이지가 함께 씁니다.
- **유지보수 효과**: 요청 실패 처리를 고칠 때(아래 "Firebase 연동에서 겪은 어려움" 참고) 페이지 5개가 아니라 `lib/practiceApi.js` 한 파일만 바꿨고, 늦게 도착한 응답을 버리는 처리도 훅 2개만 고쳐 5개 페이지에 한꺼번에 적용됐습니다.
- **역할 분담**: 페이지는 훅이 돌려준 `loading`, `error`, 데이터만 보고 무엇을 그릴지 정합니다. 페이지 안에 Firestore 코드가 한 줄도 없습니다.

## 로딩 · 에러 · 빈 상태 표시 규칙

데이터를 쓰는 5개 페이지(홈, 목록, 상세, 수정, 레퍼토리)는 모두 **같은 순서**로 판단합니다.

| 순서 | 조건 | 그리는 컴포넌트 | 표시 문구 | 사용자가 할 수 있는 일 |
| --- | --- | --- | --- | --- |
| 1 | `loading === true` | `Loading` | "조율 중… 데이터를 불러오고 있어요" | 기다리기 |
| 2 | `error`가 있음 | `ErrorState` | "요청에 실패했습니다. 다시 시도하세요." + 오류 내용 | **다시 시도** 버튼 (`reload`) |
| 3 | 기록이 0개 | `EmptyState` | 목록·레퍼토리: "아직 쉼표뿐이에요. 표시할 기록이 없습니다." / 홈: "아직 연습 기록이 없어요." | **첫 기록 남기기** |
| 3 | 필터·검색 결과가 0개 (목록) | `EmptyState` | "조건에 맞는 기록이 없습니다." | 필터·검색어 바꾸기 |
| 3 | 해당 id의 기록이 없음 (상세·수정) | `EmptyState` | 상세: "해당 기록을 찾을 수 없습니다." / 수정: "수정할 기록을 찾을 수 없습니다." | **목록으로** |
| - | 없는 주소 (404) | `EmptyState` | "페이지를 찾을 수 없습니다. 쉼표만 있는 빈 마디예요." | **홈으로** |
| 4 | 그 외 | 실제 내용 | | |

폼(등록·수정)은 별도 규칙을 따릅니다. 제출 중에는 버튼이 "저장 중…"으로 바뀌고 비활성화되며, 저장이 실패하면 폼 위에 실패 내용을 표시하고 버튼을 다시 활성화합니다.

## 폼 검증 규칙과 오류 문구

검증 함수는 `src/lib/practice.js`의 `validatePractice`에 모아 두었고, 같은 기준을 `firestore.rules`에서 서버 쪽으로 한 번 더 검사합니다.
화면을 거치지 않고 Firestore에 직접 보낸 요청도 이 기준을 통과하지 못하면 저장되지 않습니다.

| 칸 | 규칙 | 오류 문구 |
| --- | --- | --- |
| 곡명 (필수) | 앞뒤 공백을 뺀 값이 비어 있으면 안 됨 | 곡명을 입력해 주세요. |
| | 100자 이하 | 곡명은 100자 이하로 입력해 주세요. |
| 작곡가 (필수) | 비어 있으면 안 됨 | 작곡가를 입력해 주세요. |
| | 100자 이하 | 작곡가는 100자 이하로 입력해 주세요. |
| 연습 시간(분) (필수) | 숫자여야 함 | 연습 시간을 숫자로 입력해 주세요. |
| | 1 이상의 정수 | 1분 이상의 정수로 입력해 주세요. |
| | 600 이하 (하루 10시간) | 하루 600분(10시간) 이하로 입력해 주세요. |
| 날짜 (필수) | 비어 있으면 안 됨 | 날짜를 선택해 주세요. |
| 진도 | 시작·연습 중·완성 중 하나 (선택 상자라 다른 값 입력 불가) | |
| 메모 (선택) | 1000자 이하 | 메모는 1000자 이하로 입력해 주세요. |

오류 문구는 해당 칸 바로 아래에 표시되고, 칸에는 `aria-invalid`와 `aria-describedby`가 붙어 화면 낭독기가 오류 문구를 함께 읽습니다.

## 상태는 어디에 두었나

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값·검증 에러·제출 중 | `PracticeForm` | 폼 안에서만 쓰임 (controlled input) |
| 목록/상세 데이터, 로딩, 에러 | `usePractices` / `usePracticeDetail` 훅 | 여러 페이지가 같은 흐름을 재사용 |
| 회차 펼침 여부 | `RepertoireItem` | 곡마다 따로 열고 닫아야 하므로 각 곡 컴포넌트가 가짐 |
| 진도 필터, 검색어 | `PracticeListPage` | 필터 버튼과 목록 둘 다 필요 → 공통 부모로 끌어올림 |
| 테마, 알림 | Context (전역) | 페이지를 이동해도 유지되어야 함 |

데이터는 **위에서 아래로**(props), 이벤트는 **아래에서 위로**(`onChange`, `onSubmit` 콜백) 흐릅니다.

### 상태 끌어올리기(lifting state up) 예시: 진도 필터

필터 버튼(`StatusFilter`)과 카드 목록(`PracticeList`)은 서로 형제 컴포넌트라 직접 값을 주고받을 수 없습니다.
그래서 "지금 고른 진도" 상태를 두 컴포넌트의 공통 부모인 `PracticeListPage`로 올렸습니다.

```jsx
// PracticeListPage.jsx (요약)
const [status, setStatus] = useState('all')                 // 상태는 부모가 가짐
const filtered = useMemo(() => practices.filter(/* status, query 기준 */), [practices, status, query])

<StatusFilter value={status} onChange={setStatus} />       // 아래로: 현재 값 / 위로: 바꿔 달라는 요청
<PracticeList practices={filtered} />                       // 아래로: 걸러진 목록
```

`StatusFilter`는 상태를 갖지 않고, 눌린 버튼을 `onChange`로 부모에게 알리기만 합니다.

## 상태 변경 → 렌더링 변화 지점

| # | 사용자 이벤트 | 바뀌는 상태 (위치) | 다시 그려지는 곳 |
| --- | --- | --- | --- |
| 1 | 진도 필터 클릭 / 검색어 입력 | `status`, `query` (`PracticeListPage`) | `StatusFilter`의 눌린 건반, `PracticeList`의 카드들, 합계 시간 |
| 2 | 연습 시간 입력 | `values.minutes` (`PracticeForm`) | 폼 아래 "= 1시간 30분" 미리보기 줄 |
| 3 | 저장/삭제 성공 | 알림 메시지 (`ToastContext`) + 주소 이동 | 화면 하단 `Toast`, 이동한 페이지 |
| 4 | 테마 버튼 클릭 | `theme` (`ThemeContext`) | `<html data-theme>` → 전체 색상 |
| 5 | 제출 시작 | `submitting` (`PracticeForm`) | `Button`의 스피너·"저장 중…"·비활성화 |
| 6 | 홈 "다른 문구 ↻" 클릭 | 문구 번호 (`QuoteBlock`) | 홈 제목 자리의 명언/연습 노트 |
| 7 | 레퍼토리 "회차 보기" 클릭 | `open` (`RepertoireItem`) | 그 곡의 회차 목록 펼침/접힘 |

### 라우팅 → 상태 → 렌더링 예시: 목록에서 상세로 이동

1. 목록의 카드(`<Link to="/practices/abc">`)를 누르면 React Router가 **새로고침 없이** 주소만 바꿉니다.
2. `App.jsx`의 `/practices/:id` 라우트가 맞아서, `Layout`의 `<Outlet />` 자리에 `PracticeDetailPage`가 들어갑니다.
3. 페이지가 `useParams()`로 `id = "abc"`를 읽고 `usePracticeDetail("abc")`를 부릅니다.
4. 훅의 `useEffect`가 실행되어 `loading=true` → 페이지는 `Loading`을 그립니다.
5. Firestore 응답이 오면 `practice`가 채워지고 `loading=false` → 페이지는 상세 내용을 그립니다.
6. 다른 기록으로 이동해 `id`가 바뀌면 3~5가 다시 일어납니다.

## useEffect와 데이터 요청

`usePracticeDetail(id)` 안의 `useEffect`는 **화면이 처음 나타날 때**, 그리고 **주소의 `id`가 바뀔 때** 실행됩니다.
실행되면 `loading=true` → Firestore 요청 → 성공 시 `practice` 저장 / 실패 시 `error` 저장 → `loading=false` 순서로
상태가 바뀌고, 페이지는 이 상태에 따라 `Loading` / `ErrorState` / `EmptyState` / 실제 내용 중 하나를 그립니다.

**의존성 배열**: 불러오기 함수 `load`를 `useCallback(..., [id])`로 만들고, `useEffect(..., [load])`에 넣었습니다.
그래서 `id`가 바뀔 때만 `load`가 새로 만들어지고, 그때만 다시 불러옵니다. "다시 시도" 버튼도 같은 `load`를 부릅니다.

**정리(cleanup) 함수**: 요청이 진행 중일 때 다른 기록으로 이동하거나 화면을 떠나면, 늦게 도착한 옛 응답이 새 화면의 상태를 덮어쓸 수 있습니다.
그래서 요청마다 번호를 붙이고(`useRef`), `useEffect`의 정리 함수에서 번호를 올려 둡니다. 응답이 왔을 때 번호가 최신이 아니면 상태를 바꾸지 않고 버립니다.
타이머나 구독(onSnapshot 같은 실시간 연결)은 쓰지 않으므로 그 밖에 정리할 것은 없습니다.

**다시 시도할 때의 상태 변화**: `ErrorState`의 "다시 시도" → `reload()`(= `load`) → `loading=true`, `error=null`로 **먼저 초기화**
→ 화면은 오류 대신 `Loading`으로 바뀜 → 성공하면 데이터 표시, 또 실패하면 새 오류로 `ErrorState` 표시.

## 접근성 (role · aria 사용 이유)

| 위치 | 속성 | 이유 |
| --- | --- | --- |
| `Loading`, `Toast` | `role="status"` | 화면 낭독기가 "불러오는 중", "저장했습니다"를 하던 일을 끊지 않고 읽어 줌 |
| `ErrorState`, 폼 실패 메시지 | `role="alert"` | 오류는 바로 알려야 하므로 즉시 읽어 줌 |
| `FormField` | `aria-invalid`, `aria-describedby` | 잘못된 칸임을 알리고, 칸 아래 오류 문구를 함께 읽게 연결 |
| 시간 환산 미리보기 | `aria-live="polite"` | 입력할 때마다 바뀌는 "= 3시간"을 방해 없이 읽어 줌 |
| `Button` | `aria-busy` | 제출 중임을 알림 |
| `StatusFilter` | `role="group"`, `aria-pressed` | 버튼 묶음임을 알리고, 어느 건반이 눌려 있는지 알림 |
| `RepertoireItem` 회차 보기 | `aria-expanded` | 펼쳐졌는지 접혔는지 알림 |
| `WeeklyStaff` | `role="img"`, `aria-label` | 그래프를 하나의 그림으로 보고 설명을 읽어 줌 |
| 장식 기호(𝄞, 𝄽, ♯♭, 건반 띠) | `aria-hidden="true"` | 의미 없는 기호를 읽지 않게 함 |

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
