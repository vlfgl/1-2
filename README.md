# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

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

내가 본 영화를 기록하는 React SPA입니다. 리뷰를 등록, 조회, 수정, 삭제하고 별점으로 필터링할 수 있습니다.

- **배포 주소:** https://movie-review-sigma-eight.vercel.app

## 기술 스택
- React 19, Vite
- React Router (라우팅)
- Firebase Cloud Firestore (데이터 저장)
- Vercel (배포)

## 주요 기능
- 리뷰 목록 조회, 별점 필터
- 리뷰 상세 조회
- 리뷰 등록, 수정 (필수값 검증, 저장 중 상태 표시)
- 리뷰 삭제
- 로딩, 에러, 빈 상태 처리

## 페이지 구성
| 주소 | 화면 |
|---|---|
| `/` | 홈 (최근 리뷰) |
| `/reviews` | 리뷰 목록 |
| `/reviews/new` | 리뷰 등록 |
| `/reviews/:id` | 리뷰 상세 |
| `/reviews/:id/edit` | 리뷰 수정 |
| 그 외 | Not Found |

## 로컬 실행 방법
```bash
git clone https://github.com/vlfgl/1-2.git
cd 1-2
npm install
```

`.env.example`을 복사해 `.env`를 만들고 Firebase 웹 앱 설정값을 입력합니다.

```bash
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

## 폴더 구조
```
src/
├─ pages/       라우트 단위 화면
├─ components/  재사용 UI 컴포넌트
├─ hooks/       데이터 조회 커스텀 훅 (useReviews, useReview)
└─ lib/         Firebase 설정, Firestore CRUD 함수
```