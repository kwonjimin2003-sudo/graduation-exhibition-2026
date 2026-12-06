# 2026 졸업전시 웹사이트

## 폴더 구조

```
index.html      페이지 내용 (Home · Research · Stakeholder · Team)
css/style.css   디자인 (색, 글자, 간격, 레이아웃)
js/main.js      인터랙션 (스크롤, 사건 조사 보드, 연도 슬라이더 등)
img/            이미지
fonts/          웹폰트 (SUIT 포함, PP는 fonts/PP/ 에 추가)
```

- 페이지 주소는 `#home`, `#research`, `#stakeholder`, `#team` 이에요.
- 색과 폰트는 `css/style.css` 맨 위의 `:root { ... }` 변수에서 한 번에 바꿀 수 있어요.

## 같이 고치는 순서 (GitHub Desktop)

1. **Fetch origin → Pull** : 작업 전에 항상 최신 버전 받기
2. 파일 수정 (VS Code 추천)
3. 왼쪽 아래에 무엇을 고쳤는지 적고 **Commit to main**
4. **Push origin** : 올리면 사이트에 자동 반영

충돌을 줄이려면 페이지나 파일별로 담당을 나눠주세요.

## 내 컴퓨터에서 미리 보기

`index.html`을 브라우저로 열면 돼요.
VS Code의 **Live Server** 확장을 쓰면 저장할 때마다 자동으로 새로고침돼요.

## 남은 할 일

- [ ] PP 폰트 웹 라이선스 받고 `fonts/PP/`에 넣기 (`fonts/fonts.css` 안내 참고)
- [ ] 이미지 자리에 실제 영상 스틸과 게임 화면 넣기
- [ ] 모바일 화면 대응
