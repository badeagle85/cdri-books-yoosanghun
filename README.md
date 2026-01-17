# 카카오 도서 검색

카카오 도서 검색 API를 활용한 도서 검색 및 찜하기 웹 애플리케이션입니다.

## 실행 방법

### 환경 설정

1. 의존성 설치

```bash
npm install
```

2. 환경 변수 설정 (`.env` 파일 생성)

```
REACT_APP_KAKAO_API_KEY=your_kakao_api_key
REACT_APP_KAKAO_API_URL=https://dapi.kakao.com/v3/search/book
```

3. 개발 서버 실행

```bash
npm start
```

## 폴더 구조

```
src/
├── app/                    # 앱 설정 (라우팅, 프로바이더)
│   ├── App.tsx
│   └── providers/
├── features/               # 기능별 모듈
│   ├── book/               # 도서 관련 (목록, API, 타입)
│   ├── like/               # 찜하기 기능
│   └── search/             # 검색 기능 (상세검색, 무한스크롤)
├── pages/                  # 페이지 컴포넌트
│   ├── SearchPage.tsx
│   └── LikesPage.tsx
└── shared/                 # 공통 모듈
    ├── assets/             # 아이콘, 이미지
    ├── components/         # 공통 컴포넌트
    ├── constants/          # 상수
    ├── context/            # Context (Toast)
    ├── errors/             # 에러 클래스
    └── hooks/              # 커스텀 훅
```

## 주요 코드 설명

| 파일                                       | 설명                                     |
| ------------------------------------------ | ---------------------------------------- |
| `features/search/useInfiniteBookSearch.ts` | React Query 기반 무한스크롤 검색         |
| `features/like/useLikedBooks.ts`           | localStorage 기반 찜하기 상태 관리       |
| `shared/hooks/useInfiniteScroll.ts`        | Intersection Observer 기반 무한스크롤 훅 |
| `features/search/DetailedSearchPopup.tsx`  | 제목/저자/출판사 상세 검색 팝업          |

## 라이브러리 선택 이유

| 라이브러리                      | 선택 이유                                    |
| ------------------------------- | -------------------------------------------- |
| **React Query**                 | 기본스팩. 서버 상태 관리, 캐싱               |
| **Tailwind CSS**                | 빠른 스타일링, 일관된 디자인 시스템          |
| **Headless UI**                 | 접근성 지원 UI 컴포넌트 (Popover)            |
| **react-intersection-observer** | 무한스크롤 구현을 위한 Intersection Observer |
| **react-router-dom**            | SPA 라우팅                                   |

## 강조하고싶은 기능

## 구조

디렉토리 구조는 FSD(Feature-Sliced Design) 아키텍처를 차용했습니다. 이 프로젝트는 도서 검색, 찜하기, 상세 검색 등 기능 중심의 프로젝트이므로, 기능 단위로 코드를 분리하는 FSD가 적합하다고 판단했습니다.

FSD는 app, pages, widgets, features, entities, shared 총 6개 레이어로 구성되지만, 이 프로젝트에서는 app, pages, features, shared 4개만 사용했습니다. widgets는 여러 feature를 조합한 복잡한 UI 블록이 필요할 때 사용하는데 현재 프로젝트 규모에서는 pages에서 직접 features를 조합하는 것으로 충분합니다. entities는 비즈니스 엔티티(사용자, 상품 등)를 정의하는 레이어인데, 도서 데이터는 외부 API 응답을 그대로 사용하고 별도의 도메인 로직이 없어 features/book에 타입 정의만 포함했습니다. 프로젝트 규모에 맞게 필요한 레이어만 선택적으로 적용하는 것이 FSD의 실용적인 활용 방법이라고 생각합니다.

## 검색 기록 저장 방식

검색 기록 저장 방식을 결정할 때 4가지 방안을 검토했습니다.
첫 번째로 단순 배열과 slice를 사용하는 방법은 간단하고 직관적이지만 검색 시간 정보를 저장할 수 없습니다.
두 번째로 timestamp와 함께 저장하는 방법은 "3분 전 검색"과 같은 표시가 가능하지만 구현 복잡도가 증가합니다.
세 번째로 Custom Hook으로 분리하는 방법은 재사용성과 테스트가 용이하지만 파일 분리가 필요합니다.
네 번째로 IndexedDB를 사용하는 방법은 대용량 데이터를 구조화하여 저장할 수 있지만 8개 검색어 저장에는 오버스펙입니다.

최종적으로 단순 배열과 slice 방식을 채택했습니다. 8개 검색어 저장 용도로 충분하고, 코드 복잡도를 최소화하여 유지보수가 용이하기 때문입니다. 향후 검색 시간 표시가 필요하면 timestamp 방식으로 마이그레이션하고, 여러 곳에서 검색 기록을 사용하게 되면 Custom Hook으로 분리할 예정입니다.

## 별도추가 설정

기본 타이포그래피는 title1(24px/700), title2(22px/700), title(18px/700), body1(20px/500), body2(14px/500), body2-bold(14px/700), caption(16px/500), caption2(16px/500, line-height 24px), small(10px/500)로 구성됩니다.

상세보기 컴포넌트에서는 기본 타이포그래피를 재사용하면서 line-height만 다르게 적용해야 하는 경우가 있어서, Tailwind의 @apply를 사용하여 반복되는 유틸리티 조합을 하나의 클래스로 추출해서 적용했습니다. (detail-header, detail-desc, detail-label, detail-price 등)
