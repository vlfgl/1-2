
***

SPA(Single Page Application)


-----------------

SPA(Single Page Application)란 **단일 페이지 모던 웹 애플리케이션을** 뜻합니다. 

SPA는 웹사이트에 있는 이런 다양한 페이지를 하나의 페이지로 담는 것입니다. 사용자가 다른 페이지로 이동하면, 페이지에서 변경이 필요한 부분만 로딩하고 전체 페이지를 다시 로딩하지 않아요.

이런 이유로 SPA는 사용자에게 부드럽고 빠른 웹 경험을 제공할 수 있다는 큰 장점이 있어요. SPA는 대표적으로 React, Vue, Angular와 같은 JavaScript 프레임워크 및 라이브러리를 사용하여 구현합니다. 이러한 프레임워크들은 SPA 개발에 필요한 다양한 기능과 도구를 제공하여, 복잡한 웹 애플리케이션을 효율적으로 개발할 수 있도록 돕습니다.


## SPA의 특징

SPA의 특징은 다음과 같습니다.

* **동적 콘텐츠 로딩**: SPA는 필요한 콘텐츠를 서버에서 비동기적으로 가져와서 페이지를 업데이트합니다. 사용자가 페이지를 이동해도 전체 페이지를 다시 로드하지 않고 필요한 부분만 갱신하기 때문에 빠른 웹 경험을 제공할 수 있어요.

* **클라이언트 사이드 라우팅**: SPA는 클라이언트 측에서 JavaScript로 라우팅을 처리합니다. MPA와 다르게 서버로부터 새로운 페이지를 요청하지 않고도 다른 화면으로 전환할 수 있는 것이죠.

* **상태 관리**: SPA는 클라이언트 측에서 애플리케이션 상태를 관리해요. 사용자 인터페이스(UI)의 현재 상태에 따라 서버와 데이터를 주고받아 동기화할 수도 있고요. 덕분에 사용자에게 빠른 인터렉션을 제공할 수 있어요.

* **재사용 가능한 컴포넌트**: SPA는 일반적으로 재사용 가능한 컴포넌트 기반 구조를 가지고 있어, 유지보수성과 확장성이 뛰어나요. 컴포넌트를 독립적으로 개발 및 테스트할 수 있어서 생산성도 향상되고요.

# 🎬 영화 리뷰

내가 본 영화에 별점과 감상을 남기는 **React SPA**입니다.
리뷰를 등록·조회·수정·삭제할 수 있고, 데이터는 Firebase Cloud Firestore에 저장됩니다.

- **배포 주소:** https://movie-review-sigma-eight.vercel.app
- **GitHub:** https://github.com/vlfgl/1-2

<br>

## 1. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프레임워크 | React 19, Vite |
| 라우팅 | React Router |
| 백엔드(데이터) | Firebase Cloud Firestore |
| 스타일링 | 순수 CSS (`index.css`, CSS 변수) |
| 배포 | Vercel |

<br>

## 2. 실행 방법

```bash
git clone https://github.com/vlfgl/1-2.git
cd 1-2
npm install
```

`.env.example`을 복사해 `.env`를 만들고 Firebase 웹 앱 설정값을 입력합니다. (따옴표·쉼표 없이 `이름=값` 형식)

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

```bash
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

> Windows PowerShell에서 `npm` 실행이 막히면 `cmd`로 바꿔서 실행합니다.

<br>

## 3. 최종 결과물 체크

| 요구 사항 | 구현 내용 |
|---|---|
| 라우트 5개 이상 | `/`, `/reviews`, `/reviews/new`, `/reviews/:id`, `/reviews/:id/edit` + Not Found |
| 핵심 데이터 CRUD | 리뷰 등록 / 목록·상세 조회 / 수정 / 삭제 (Firestore 기준) |
| 폼 입력 경험 | 필수값 검증, 필드별 에러 메시지, 저장 중 버튼 비활성화 |
| 상태가 설계된 UI | 로딩 / 에러 / 빈 상태를 공통 컴포넌트로 통일 |
| 배포 | Vercel 배포, 환경변수는 대시보드에 별도 등록 |

<br>

## 4. 페이지 구성

| 주소 | 화면 | 주요 기능 |
|---|---|---|
| `/` | 홈 | 소개, 최근 리뷰 3개 |
| `/reviews` | 리뷰 목록 | 카드 목록, 별점 필터 |
| `/reviews/new` | 리뷰 등록 | 등록 폼 |
| `/reviews/:id` | 리뷰 상세 | 상세 내용, 수정·삭제 버튼 |
| `/reviews/:id/edit` | 리뷰 수정 | 기존 값이 채워진 폼 |
| `*` | Not Found | 잘못된 주소 안내 |

모든 페이지에 공통 헤더(`Layout`)가 적용되어 있고, 헤더 메뉴로 홈과 목록을 이동할 수 있습니다.

<br>

## 5. 폴더 구조

```
src/
├─ pages/        라우트 단위 화면
│   ├─ HomePage, ReviewListPage, ReviewDetailPage
│   ├─ ReviewNewPage, ReviewEditPage, NotFoundPage
├─ components/   재사용 UI 컴포넌트
│   ├─ Layout
│   ├─ Button, Input, StarRating, RatingFilter
│   ├─ ReviewCard, ReviewList, ReviewForm
│   └─ Loading, EmptyState, ErrorState
├─ hooks/        데이터 조회 커스텀 훅
│   └─ useReviews, useReview
└─ lib/          외부 연동과 유틸
    ├─ firebase.js   Firebase 초기화
    └─ reviews.js    Firestore CRUD 함수
```

- **pages**는 "어떤 데이터를 보여줄지"를 정하고, **components**는 "어떻게 보여줄지"만 맡습니다.
- 데이터 요청 코드는 **lib**에, 요청과 로딩·에러 상태 관리는 **hooks**에 모아 페이지가 짧고 단순해지도록 했습니다.

<br>

## 6. 기능 요구 사항 구현

### 6-1. 재사용 컴포넌트 (10개)

| 컴포넌트 | 받는 props | 역할 |
|---|---|---|
| `Button` | `variant`, `type`, `disabled`, `onClick` | `variant`에 따라 primary / secondary / danger 모양 |
| `Input` | `label`, `value`, `onChange`, `error`, `multiline` | 한 줄·여러 줄 입력, 에러 표시 |
| `StarRating` | `value`, `onChange` | 별을 눌러 별점 선택 |
| `RatingFilter` | `value`, `onChange` | 별점 필터 선택 |
| `ReviewCard` | `id`, `title`, `content`, `rating` | 리뷰 하나를 카드로 표시 |
| `ReviewList` | `reviews` | 카드 목록, 비어 있으면 `EmptyState` |
| `ReviewForm` | `initialValues`, `onSubmit` | 등록·수정 공용 폼 |
| `Loading` | `message` | 스피너 + 로딩 문구 |
| `EmptyState` | `message` | "표시할 데이터가 없습니다." |
| `ErrorState` | `message`, `onRetry` | 에러 문구 + 다시 시도 버튼 |

### 6-2. 상태 관리

| 상태 | 위치 | 방식 |
|---|---|---|
| 폼 입력값 (제목, 감상, 별점) | `ReviewForm` | controlled input (`value` + `onChange`) |
| 검증 에러, 제출 중 여부 | `ReviewForm` | `errors`, `submitting` |
| 목록 / 상세 데이터 | `useReviews`, `useReview` | 커스텀 훅 안의 state |
| 로딩 / 에러 | `useReviews`, `useReview` | `loading`, `error` |
| 별점 필터 값 | `ReviewListPage` | `rating` |
| 삭제 중 여부 | `ReviewDetailPage` | `deleting` |

### 6-3. CRUD 흐름

| 기능 | 흐름 |
|---|---|
| 목록 조회 | `useReviews` → `getReviews()` → 카드 목록 렌더링 |
| 상세 조회 | URL의 `:id`를 `useParams`로 꺼냄 → `useReview(id)` → 상세 렌더링 |
| 등록 | 폼 입력 → 검증 → `addReview()` → 목록으로 이동 |
| 수정 | 기존 값으로 폼 채움 → 검증 → `updateReview()` → 상세로 이동 |
| 삭제 | 확인 창 → `deleteReview()` → 목록으로 이동 |

### 6-4. 이벤트 → 상태 변경 → 렌더링 변화

| 사용자 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|
| 별점 필터 선택 | `rating` | 해당 별점 리뷰만 표시 |
| 별 클릭 | `rating` (폼) | 채워진 별 개수 변경 |
| 빈 칸으로 저장 | `errors` | 입력칸 아래 빨간 에러 메시지 |
| 저장 클릭 | `submitting` | 버튼이 "저장 중..."으로 바뀌고 비활성화 |
| 삭제 클릭 | `deleting` | 버튼이 "삭제 중..."으로 바뀌고 비활성화 |
| 데이터 도착 | `loading`, `reviews` | 스피너가 사라지고 카드 목록 표시 |

<br>

## 7. 과제 목표에 대한 설명

### Q1. 컴포넌트는 왜 필요하고, 어떤 기준으로 나눴나요?

컴포넌트는 화면을 이루는 **부품**입니다. 한 번 만들면 여러 곳에서 다시 쓸 수 있고, 고칠 때도 한 곳만 고치면 됩니다.

나눈 기준은 두 가지입니다.

1. **역할이 다르면 나눈다.**
   `ReviewListPage`는 어떤 리뷰를 보여줄지 정하고, `ReviewList`는 목록을 그리거나 비었을 때 안내를 띄우고, `ReviewCard`는 리뷰 하나만 그립니다.
2. **여러 곳에서 쓸 것 같으면 나눈다.**
   `ReviewList`는 홈과 목록 페이지에서, `ReviewForm`은 등록과 수정 페이지에서 함께 씁니다. 로딩·에러·빈 상태도 페이지마다 만들지 않고 `Loading`, `ErrorState`, `EmptyState`로 통일했습니다.

> 예: `ReviewForm`은 어디에 저장하는지 모르고 입력과 검증만 합니다. 저장은 `onSubmit` prop으로 페이지에 맡기기 때문에, 등록 페이지와 수정 페이지가 같은 폼을 씁니다.

### Q2. props와 state는 어떻게 다르고, 상태는 어디에 두었나요?

| | props | state |
|---|---|---|
| 의미 | 부모가 넘겨주는 값 | 컴포넌트가 스스로 기억하는 값 |
| 변경 | 받은 쪽에서 바꿀 수 없음 | `set` 함수로 바꾸면 리렌더링 |
| 예시 | `ReviewCard`의 `title` | `ReviewForm`의 `title` 입력값 |

**상태는 그 값을 쓰는 컴포넌트들의 가장 가까운 부모에 둡니다.**
별점 필터 값 `rating`은 `RatingFilter`(선택)와 `ReviewList`(결과 표시)가 **둘 다** 필요해서, 둘을 감싸는 `ReviewListPage`에 두었습니다.

- **하향 흐름:** 부모 → 자식으로 데이터를 props로 내려줌
  (`ReviewListPage` → `ReviewList` → `ReviewCard`)
- **상향 흐름:** 자식은 값을 직접 바꾸지 않고, 부모가 준 함수를 호출해 알림
  (`RatingFilter`가 `onChange(4)` 호출 → 부모의 `setRating(4)` 실행)

### Q3. useEffect는 언제 실행되고, 데이터 요청과 어떤 관계가 있나요?

`useEffect`는 **화면을 그린 다음에** 실행할 일을 적는 곳입니다. 서버 요청처럼 렌더링과 별개로 일어나는 일을 여기에 둡니다.

```js
useEffect(() => {
  load();      // Firestore에 데이터 요청
}, [id]);      // 의존성 배열
```

- `[]` : 컴포넌트가 처음 화면에 나타날 때 **한 번만** 실행 (`useReviews`)
- `[id]` : 처음 한 번 + **`id`가 바뀔 때마다** 다시 실행 (`useReview`) → 다른 리뷰 상세로 이동하면 새로 불러옴

요청을 컴포넌트 본문에 그냥 쓰면 "요청 → state 변경 → 리렌더링 → 다시 요청"이 무한 반복됩니다. `useEffect`와 의존성 배열로 **언제 요청할지**를 정해 이를 막습니다.

### Q4. 로딩 / 성공 / 실패 / 빈 상태를 UI로 어떻게 표현했나요?

커스텀 훅이 `loading`, `error`, 데이터를 함께 돌려주고, 페이지는 상태에 따라 알맞은 컴포넌트를 보여줍니다.

| 상태 | 조건 | 화면 |
|---|---|---|
| 로딩 | `loading === true` | `Loading` (스피너 + "불러오는 중...") |
| 실패 | `error`가 있음 | `ErrorState` ("요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼) |
| 빈 상태 | 데이터가 0개 | `EmptyState` ("표시할 데이터가 없습니다.") |
| 성공 | 그 외 | 카드 목록 / 상세 내용 |

```jsx
{loading && <Loading />}
{error && <ErrorState onRetry={reload} />}
{!loading && !error && <ReviewList reviews={filteredReviews} />}
```

등록·수정·삭제 요청이 실패해도 화면에 실패 메시지를 띄우고, 다시 시도할 수 있도록 버튼을 다시 활성화합니다.

### Q5. 하나의 기능은 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링으로 어떻게 연결되나요?

**"리뷰 등록"** 기능을 예로 들면 다음과 같습니다.

1. **라우팅:** "리뷰 쓰기"를 누르면 주소가 `/reviews/new`로 바뀌고, 새 HTML을 받지 않고 `ReviewNewPage`만 끼워 넣습니다.
2. **컴포넌트:** `ReviewNewPage`가 `ReviewForm`을 그리고, 폼은 `Input`, `StarRating`, `Button`으로 이루어집니다.
3. **상태:** 입력할 때마다 `title`, `content`, `rating` state가 바뀝니다. (controlled input)
4. **이벤트:** 저장을 누르면 검증 후 `submitting`이 `true`가 되고, `onSubmit` → `addReview()`로 Firestore에 저장합니다.
5. **렌더링:** 저장 중에는 버튼이 "저장 중..."으로 바뀌고, 성공하면 `/reviews`로 이동합니다. 목록 페이지가 새로 나타나면서 `useEffect`가 데이터를 다시 불러와 새 리뷰가 보입니다.

<br>

## 8. 환경변수와 보안

- Firebase 설정값은 `.env`에 저장하고 `.gitignore`에 `.env`를 추가해 GitHub에 올리지 않았습니다.
- 필요한 변수 이름은 값을 비운 `.env.example`로 공유합니다.
- 배포 시 Vercel 대시보드의 Environment Variables에 별도로 등록했습니다.
  - `VITE_` 접두사가 붙은 값은 빌드 시 브라우저 코드에 포함되므로 **Config** 타입으로 등록했습니다. Firebase 웹 설정값은 브라우저에서 쓰도록 만들어진 값이고, 데이터 접근은 Firestore 보안 규칙으로 제어합니다.
- SPA에서 하위 주소를 새로고침해도 404가 나지 않도록 `vercel.json`에 모든 경로를 `index.html`로 보내는 설정을 추가했습니다.

<br>

## 9. 트러블슈팅

| 문제 | 원인 | 해결 |
|---|---|---|
| PowerShell에서 `npm` 실행 불가 | 스크립트 실행 정책 | `cmd`에서 실행 |
| 파일 이름 대소문자 오류 | `button.jsx` ↔ `Button` import 불일치 | 파일 이름을 컴포넌트 이름과 똑같이 수정 (배포 서버는 대소문자 구분) |
| 배포 후 목록이 늦게 뜨고 저장이 끝나지 않음 | Vercel 환경변수 값에 따옴표 포함 | 따옴표·쉼표를 지우고 Config 타입으로 다시 등록 후 Redeploy |
| `vite`를 찾을 수 없음 | zip으로 받은 뒤 `npm install` 누락 | `npm install` 후 실행 |