# FDA Causal Inference Dashboard

인과적 추론 기법을 활용한 FDA 사전 심사 승인 예측 및 주가 영향 분석 대시보드

## 주요 기능

- **Event Study** — 누적 비정상 수익률(CAR) 분석
- **이중차분법 (DID)** — 처치군/대조군 비교를 통한 순수 승인 효과 식별
- **합성통제법 (SCM)** — 반사실적 합성 주가 구성 및 인과적 격차 추정
- **RDD** — 자문위원회 투표율 임계점 기반 불연속 설계 분석
- 8개 대형 바이오/제약주 파이프라인 (Pfizer, Eli Lilly, Moderna, AbbVie, Amgen, Roche, Novartis, J&J)

## GitHub Pages 배포 방법

### 1단계: GitHub 저장소 생성

```bash
cd fda-causal-dashboard
git init
git add .
git commit -m "Initial commit: FDA Causal Inference Dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fda-causal-dashboard.git
git push -u origin main
```

### 2단계: GitHub Pages 활성화

1. GitHub 저장소 → **Settings** → **Pages**
2. **Source** → `GitHub Actions` 선택
3. 자동으로 `.github/workflows/deploy.yml`이 실행됩니다

### 3단계: 배포 완료

몇 분 후 아래 URL에서 대시보드를 확인할 수 있습니다:

```
https://YOUR_USERNAME.github.io/fda-causal-dashboard/
```

## 로컬 실행

```bash
npm install
npm run dev
```

## 기술 스택

React 18 · Recharts · Vite

## 면책 조항

본 대시보드는 교육·연구 목적의 시뮬레이션이며, 투자 결정의 근거로 사용해서는 안 됩니다.
