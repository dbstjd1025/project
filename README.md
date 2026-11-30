# 문장연구소 · Passage Lab

내신 영어 지문 등록·분석·암기·문제 풀이·복습 웹앱입니다.

## 구성

- passage-lab/: 웹앱 소스, 빌드 스크립트, 테스트 및 상세 설명
- 기획문서/: PRD 초안과 디자인 원본
- 실행.cmd: Windows 로컬 실행
- GITHUB_UPLOAD.md: 간편 업로드 안내

## 실행

Node.js 22 이상에서 실행.cmd를 실행하고 http://127.0.0.1:5173 으로 접속하세요.
직접 실행하려면 PowerShell에서 아래 명령을 사용합니다.

```powershell
Set-Location passage-lab
node build.mjs
node dev.mjs
```

public/index.html을 직접 열지 말고 서버로 접속하세요. 빌드 파일은 실행 시 생성합니다.

## AI 기능 및 제한

AI 분석·문제 생성·질문·자유 서술형 평가는 서버 환경변수 OPENAI_API_KEY 설정이 필요합니다. 실제 키는 포함하지 않았습니다. PDF 추출에는 인터넷 연결이 필요합니다.

현재 구현은 JavaScript/Node.js 및 Cloudflare Worker 기반입니다. 상세 구현과 검증 제한은 passage-lab/README.md를 참고하세요.

GitHub 업로드와 웹사이트 배포는 별개입니다. 이 간편본은 숨김 설정 파일 없이 소스를 전달하기 위한 구성입니다.
