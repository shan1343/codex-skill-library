# Codex 스킬 라이브러리

코딩 에이전트가 반복 작업을 같은 방식으로 하도록 만든 한국어 스킬 모음과, 필요한 스킬을 찾아 호출문을 복사하는 안내서입니다.

실제로 쓰면서 효과가 있었던 작업 방식만 골라 팩으로 정리하고 출처와 버전을 기록했습니다.

**[안내서 열기](https://shan1343.github.io/codex-skill-library/)** · [텍스트로 읽기](docs/library.md)

![스킬 라이브러리 첫 화면. 다섯 팩의 작업 흐름과 단계별 안내가 보인다](docs/images/home.png)

## 3단계로 쓰기

1. 하려는 일로 스킬 찾기. 안내서 상단 검색이나 Ctrl+K로 "요구사항 정리", "리뷰" 같은 말을 입력합니다.
2. 설명과 예시 확인. 스킬을 펼치면 언제 쓰는지, 결과물, 통과 조건, 다음 단계가 나옵니다.
3. 호출문을 복사해 에이전트에 붙여 넣기. 예: `$agent-skills:interview-me 만들 앱의 요구사항을 질문으로 정리해줘.`

안내서는 읽는 문서입니다. 버튼은 호출문만 복사하고, 스킬 설치나 설정 변경은 하지 않습니다. 스킬 자체는 각 원본 저장소에서 설치합니다.

## 무엇을 하려는지에 따라

| 하려는 일 | 먼저 볼 팩 |
|---|---|
| 아이디어를 질문으로 다듬고 명세·티켓으로 나누기 | Matt Pocock |
| 변경 크기를 나누고 설계 승인 → 계획 → 실행 → 검증 순서 지키기 | Superpowers |
| 요구사항, 구현, 테스트, 운영 중 지금 단계에 맞는 절차 고르기 | Addy Agent Skills |
| 제품 판단, 디자인 검토, 실제 브라우저 QA | gstack |
| 설계·영향 분석·병렬 검토 도구를 하나씩 골라 쓰기 | pstack |

팩에 속하지 않는 단일 스킬, 설치 후보, 학업용 Academic Loop도 안내서 왼쪽 메뉴에서 볼 수 있습니다.

## 참고 자료

- [출처·버전](docs/sources.html), [기계 판독 목록](evidence/sources.json): 원본 저장소, 고정 리비전, 정리 당시 설치 버전
- [검증 기록과 한계](docs/verification.md): 실제로 실행해 본 범위와 실행하지 않은 단계
- [제3자 출처 정책](docs/ATTRIBUTION.md): 원본 권리와 라이선스 안내

등록·자동·수동·비활성 표시는 2026-10-22~23 Windows에서 조사한 당시 상태입니다. 지금 쓰는 기기에서는 에이전트의 스킬 목록과 원본 호출 조건을 다시 확인하세요.

## 로컬에서 보기와 검사

```bash
git clone https://github.com/shan1343/codex-skill-library.git
cd codex-skill-library
python3 -B tools/verify.py
python3 -m http.server 8765 --bind 127.0.0.1
```

브라우저에서 http://127.0.0.1:8765/ 를 엽니다. `index.html`을 직접 열어도 되지만 브라우저에 따라 복사 권한이 막힐 수 있습니다.

`index.html`이 화면 원본이고 `docs/library.md`는 같은 내용의 텍스트판입니다. 설명을 고치면 두 파일과 출처·증거를 함께 맞춥니다. 브라우저 회귀 검사는 Node.js가 있을 때 `npm ci`, `npx playwright install chromium`, `npm run verify:browser` 순서로 실행합니다.

원본 스킬 팩 전체, 개인 설정, 세션 로그, 인증 파일은 이 저장소에 넣지 않습니다.
