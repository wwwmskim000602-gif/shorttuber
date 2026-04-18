# 🔥 맛있는 친구들 · Creator Kit

두 개의 툴이 하나로 합쳐짐:
- **떡상 분석기** (`/analyzer.html`) - 유튜브 링크 넣으면 대본 + 떡상 요인 분석
- **쇼츠 대본 생성기** (`/generator.html`) - 맛있는 친구들 DNA로 쇼츠 대본 생성

메인(`/`)에서 두 개 메뉴로 이동 가능.

---

## 🚀 Vercel에 배포하기 (5분)

### 준비물 (전부 무료)
1. **GitHub 계정** → https://github.com
2. **Vercel 계정** → https://vercel.com (GitHub으로 로그인)
3. **Claude API 키** → https://console.anthropic.com (가입 시 $5 크레딧)

---

### 1단계: GitHub 저장소 만들기
1. https://github.com/new 에서 새 저장소 만들기
2. 이름 아무거나 (예: `creator-kit`), Public으로
3. "Create repository" 클릭

### 2단계: 파일 업로드
아래 파일들을 **같은 구조 그대로** GitHub에 업로드:

```
📁 루트
 ├── index.html          (메인 페이지)
 ├── analyzer.html       (떡상 분석기)
 ├── generator.html      (대본 생성기)
 ├── package.json
 └── 📁 api
      ├── transcript.js  (자막 추출)
      ├── ai.js          (분석용 AI)
      └── generate.js    (생성용 AI)
```

GitHub 웹에서 "Add file → Upload files" 클릭하고 전부 드래그.
**중요:** `api` 폴더 구조 그대로 유지해야 함.

### 3단계: Vercel에 연결
1. https://vercel.com/new 들어가기
2. 방금 만든 GitHub 저장소 선택 → "Import"
3. **"Environment Variables" 추가** (중요!):
   - Name: `ANTHROPIC_API_KEY`
   - Value: Claude API 키 붙여넣기
4. "Deploy" 클릭 → 1~2분 대기

### 4단계: 끝
배포 완료되면 `https://xxx.vercel.app` 같은 주소 나옴.
**이 주소를 수강생한테 주면 됨.**

---

## 💰 비용 예상

- Vercel: 무료 (월 100GB 트래픽)
- Claude API:
  - 분석 1회 약 50~100원
  - 대본 생성 1회 약 30~50원
  - 수강생 100명이 하루 1번씩 쓰면 월 10~15만원 수준

---

## 🛠 관리

- **API 키 변경**: Vercel 프로젝트 → Settings → Environment Variables
- **월 한도 설정**: Claude API 대시보드에서 월 비용 상한 걸어두기 권장
- **코드 수정**: GitHub에서 파일 수정하면 Vercel이 자동 재배포
