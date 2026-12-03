# AI 연결과 Vercel 배포 설정

## 이번 수정으로 추가한 기능

- Vercel 서버 함수 `/api/ai`, `/api/status`를 실제 생성합니다.
- 지문별 한국어 해석·문법·어휘와 의미 단위 끊어 읽기를 생성합니다.
- 기본·심화·실전 난도 및 객관식·서술형·혼합 구성을 검증합니다.
- 생성 문제와 원문 근거, 모범답안·해설을 저장하고 다시 열 수 있습니다.
- 작성한 문제 답안은 탭 이동·새로고침 후에도 복구합니다.
- AI 질문은 제출 전 정답 대신 힌트를 요청하며 제출 후 근거를 설명합니다.
- 자유 서술형은 의미·문법·조건을 평가하고 불확실하면 검토 필요로 표시합니다.
- 인증 실패, 한도 초과, 서버 미연결을 구분하고 기존 기록을 보존합니다.

## 1. 수정 코드 업로드

GitHub 저장소 `dbstjd1025/project`의 기존 `passage-lab` 폴더에 수정본을 반영합니다. 특히 `api/`, `server/`, `vercel.json`을 빠뜨리지 마세요. `.env`나 실제 API 키 파일은 올리지 않습니다.

## 2. OpenAI API 준비

1. https://platform.openai.com 에 로그인하고 사용할 프로젝트를 선택합니다.
2. https://platform.openai.com/api-keys 에서 프로젝트용 비밀 API 키를 만듭니다. 키는 본인이 직접 생성하고 보관하세요.
3. API 프로젝트의 이용 한도·청구 상태를 확인합니다. ChatGPT 구독과 API 청구는 별개이며, 적용 가능한 프로모션 크레딧은 계정에서 확인해야 합니다.

키를 채팅, GitHub 파일, 웹앱 입력창에 붙여넣지 마세요.

## 3. Vercel에 비밀 환경변수 추가

1. Vercel의 `project-passage-lab` 프로젝트를 엽니다.
2. Settings → Environment Variables에서 아래 값을 추가합니다.

| 이름 | 값 | 적용 환경 |
| --- | --- | --- |
| OPENAI_API_KEY | 본인의 비밀 API 키 | Production (필요 시 Preview도 선택) |
| OPENAI_MODEL | gpt-4.1-mini | Production (선택 사항) |

3. 저장한 뒤 Deployments에서 수정 코드를 재배포합니다. 환경변수 변경은 이미 실행 중인 이전 배포에 자동 반영되지 않습니다.
4. Root Directory는 `passage-lab`이어야 합니다. Build Command는 `node build.mjs`, Output Directory는 `public`입니다. `vercel.json`에도 동일한 설정이 들어 있습니다.

## 4. 실제 연결 확인

1. https://project-passage-lab.vercel.app/api/status 를 열면 JSON으로 `version: "2.0"`과 `ready: true`가 보여야 합니다. 이는 키 설정 여부이며 실제 인증 성공을 보증하지는 않습니다.
2. 웹앱의 '예시 지문으로 시작'을 누른 뒤 'AI로 지문 분석'을 실행합니다.
3. 문제 연습에서 난도와 구성을 선택하고 문제를 만듭니다.
4. 객관식과 서술형을 제출하여 해설을 확인하고, 목록으로 돌아갔다가 저장된 세트를 다시 엽니다.
5. AI 질문을 전송해 원문 근거가 포함된 답변을 확인합니다.

`ready: false`이면 환경변수 적용과 재배포 여부를 확인합니다. 404 또는 HTML이면 서버 함수가 누락된 이전 배포입니다. 인증 오류는 키와 모델 접근 권한, 한도 오류는 API 프로젝트의 청구·요청 한도를 확인합니다.

## 검증 범위

로컬 자동 테스트는 AI 제공자 응답을 테스트 데이터로 대체해 Vercel 요청 변환·원문 근거 검증·형식 검증·서술형 판정 상태·오류 처리를 확인합니다. 실제 AI 품질과 과금 연결은 본인의 키로 위 흐름을 완료한 후 검증됩니다.

공식 문서:
- https://developers.openai.com/api/docs/quickstart
- https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform
- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/docs/environment-variables/managing-environment-variables
