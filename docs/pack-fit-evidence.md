# 팩 선택 조건의 원문 근거

검토일: 2026-10-25 · 범위: P02 콘텐츠 조사 · 상태: 로컬 원문 대조 완료, 팩 실행 시험 아님

이 문서는 `work/contest-skill-map/SPEC-library-to-project.md`의 L2·L3·R1·H1을 위한 근거다. 기존 `preview/src/packRoutes.ts`, `data.ts`, `PackWorkbench.tsx`, `plainLanguage.ts`와 설치된 원문을 읽었다. 검토한 버전을 먼저 고정하고, 원문의 진입·분기·승인·도구 전제를 추출한 뒤 후보 조건과 연결했다. 원문·코드·전역 설정은 수정하지 않았다.

## 판독 원칙

- **원문 사실**: 각 팩의 검토한 버전이 설명하는 절차. 아래 출처 ID로 추적한다.
- **프로젝트 정책**: 사용자 지시에 따른 수동 진입·외부 작업 권한·기존 팩 유지. 원문의 기본값과 구분한다.
- **앱의 제안**: 사용자 조건과 원문 절차가 맞는 이유. 입문자 효과·인기·성공률·우열을 입증하는 자료가 아니다.
- **실행 상태**: 설명 열람, 원문 파일 존재, 채팅의 호출 목록, 도구 전제, 실제 실행 성공을 각각 구분한다. 이 조사에서는 설치·설정·전체 팩 실행을 하지 않았다.

`main`을 가리키는 공개 링크는 원문을 찾는 위치다. 내용 판정은 아래 버전의 로컬 사본을 기준으로 했다. 이후 최신 내용과 같다는 주장은 하지 않는다. 저장소에 설치된 스킬 본문이나 개인 장치 경로를 복제하지 않는다.

## 검토 버전과 호스트 상태

| 팩 | 버전 근거 | 원문이 설명하는 호스트 | 이번 조사에서 확인한 범위 |
|---|---|---|---|
| Addy Agent Skills | 플러그인 메타데이터 0.6.13 | README에 Codex 설치 경로가 있음 | 원문·현재 호출 목록 대조. 웹 검사의 Chrome DevTools MCP 전제는 별도 확인 필요 |
| Matt Pocock | `package.json` 1.3.1 | README에 Codex 플러그인 설치 경로, 엔트리별 `agents/openai.yaml` 정책이 있음 | 내부 원문은 존재. 이번 조사에 주어진 호출 목록에는 ask-matt·setup·implement·implement-spec가 없었음. 다른 채팅도 같다고 일반화하지 않음 |
| gstack | `VERSION` 1.91.15.0, 체크아웃 `74512c20a7aca72e722d46bcc6b3954c1677d9ee` | Codex 설치와 Windows 11 Git Bash/WSL 경로를 설명 | 설치된 생성 원문과 체크아웃 문서 대조. 이 기기에서 도구·브라우저 실행은 재시험하지 않음 |
| pstack | `plugin.json` 0.15.29 | Cursor 중심, Claude Code 어댑터를 설명 | Codex 적응·전체 실행 호환성은 미검증. Agent Skills 형식으로 읽을 수 있다는 사실과 실행 가능을 구분 |
| Superpowers | Codex 플러그인 메타데이터 7.0.1 | Codex App/CLI 설치와 Codex 도구 적응 문서가 있음 | 원문과 현재 호출 목록 대조. 위임·모델·전체 절차의 실제 실행은 재시험하지 않음 |

고정된 설치 버전을 조사하므로 인터넷의 최신 버전을 섞지 않았다. 호스트 지원 문구는 실행 성공의 증거가 아니다.

## 다섯 팩의 비교 데이터

### Addy Agent Skills 0.6.13

- **방식·진입**: `using-agent-skills`는 작업 상황에 따라 개별 스킬을 찾는다. 의도가 불명확하면 `interview-me`, 거친 개념의 대안 탐색이면 `idea-refine`, 새 프로젝트·기능·유의미한 변경에 명세가 없으면 `spec-driven-development`, 명세가 있으면 계획, 구현이면 작은 세로 조각으로 진행한다. 오류는 디버깅 경로로 들어간다. 모든 스킬을 매번 실행하는 고정 목록이 아니다. [A1, A2]
- **시작 자료**: 만들 목적·사용자·범위·관찰 가능한 수용 기준, 기존 코드·명세·계획. 이미 정해진 요구를 다시 결정하지 않도록 기존 자료를 먼저 넘긴다. [A1, A2]
- **승인**: 명세 원문은 Specify → Plan → Tasks → Implement 사이의 사람 검토를 둔다. 여러 독립 능력이 한 요청에 섞인 경우에만 Phase 0 능력 분해와 경계 검토가 앞선다. 한 줄 수정·오타·독립적으로 명확한 변경에는 명세 절차를 적용하지 않는 예외가 있다. [A2]
- **재개·완료**: 현재 개발 단계에서 필요한 스킬을 적용한다. 수용 기준과 공통 Definition of Done을 함께 확인하며 실제 실행·회귀·문서를 포함한다. 테스트 통과만으로 전체 완료라 하지 않는다. [A1, A3]
- **호스트 제약**: 기본 문서 절차와 개별 도구 의존 스킬을 구분한다. `browser-testing-with-devtools`는 Chrome DevTools MCP 구성이 필요하다. 다른 브라우저로 시험했다면 그 시험을 이 원문 전체 실행이라고 표시하지 않는다. [A4]
- **조건에 맞는 이유**: “명세와 계획부터 검토하고 싶음”, “작은 동작부터 확인하고 싶음”을 고른 사용자는 해당 절차와 연결할 근거가 있다. “질문하며 구체화”도 초기 모호성이 실제로 있을 때 interview 경로와 연결할 수 있다. 이 연결은 입문자 최적 팩이라는 판정이 아니다.

### Matt Pocock 1.3.1

- **방식·진입**: `ask-matt`는 상황별 수동 라우터다. 작업 디렉터리가 있으면 `grill-with-docs`로 요구와 용어·ADR을 남기고, 없으면 상태를 남기지 않는 `grill-me`를 안내한다. 실행해야 답할 수 있는 질문만 prototype으로 우회한다. 여러 세션의 작업일 때 to-spec → to-tickets, 같은 세션의 작은 작업이면 implement로 분기한다. 매우 크고 모호한 작업의 wayfinder는 결정을 만드는 경로이며 작은 기능에 기본 적용하지 않는다. [M1]
- **첫 전제**: `setup-matt-pocock-skills`는 첫 engineering flow 전에 이슈 저장소·라벨·도메인 문서 위치를 설정하도록 명시한다. GitHub만 가능한 것이 아니며 로컬 Markdown도 지원한다. 기존 설정은 탐색 후 재사용한다. [M1, M2]
- **호출 정책**: engineering README의 User-invoked 목록, 스킬의 `disable-model-invocation: true`, Codex 엔트리의 `allow_implicit_invocation: false`를 함께 확인했다. ask-matt·setup·to-spec·to-tickets·implement·implement-spec 등 수동 엔트리를 모델이 자동 호출하는 안내를 만들면 안 된다. research·prototype·diagnosing-bugs·tdd·code-review 등의 조건부 보조 스킬과 구분한다. [M3, M4]
- **승인·도구**: setup은 발견사항과 초안을 보여 주고 확인한 뒤 기록한다. to-tickets는 분할 승인 후 발행하고, TDD는 테스트할 경계를 사용자와 먼저 합의한다. implement-spec는 이슈 저장소와 티켓 그래프, 통합 브랜치·작업자별 worktree·병합 전제를 갖는다. 이 도구·권한이 없으면 같은 흐름을 실행했다고 표시하지 않는다. [M2, M5, M6, M7]
- **재개·완료**: 같은 기능의 용어집·ADR·명세·차단 관계가 있는 티켓이 이어받을 자료다. implement는 타입 검사·대상 테스트·마지막 전체 검사와 code-review를 요구한다. code-review의 실제 명령은 `git diff <fixed-point>...HEAD`다. 미커밋·새 파일은 이 커밋 범위 밖이므로 별도 직접 검토가 필요하다. [M1, M6, M8]
- **조건에 맞는 이유**: 질문을 통해 요구와 용어를 깊이 정리하고 기록을 유지하려는 조건과 맞는다. 다만 **설정 필요·수동 엔트리 호출 가능 여부 확인 필요**를 먼저 보여야 한다. 현재 채팅 목록에 없는 내부 파일의 이름을 실행 가능한 선택지로만 제시하면 안 된다.

### gstack 1.91.15.0

- **방식·진입**: 원문 라우터는 제품 QA를 qa/qa-only, 화면 조작·관찰을 browse로 보낸다. 아이디어는 office-hours, 계획 관점별 리뷰와 autoplan, 오류는 investigate, 코드 변경은 review, 전달은 ship 등으로 분기한다. 단일 기획→구현→검사 스킬로 통합하지 않는다. 구현 자체가 별도 gstack 스킬인 것처럼 이름을 만들지 않는다. [G2]
- **시작 자료**: 기존 제품·실행 URL·재현 경로·로그·변경 diff·검사할 사용자 흐름이 QA/조사/리뷰의 입력이다. 새 아이디어의 상담 자료와 기존 오류의 재현 자료는 다르다. [G2, G3]
- **원문 기본값과 프로젝트 정책**: 원문은 `PROACTIVE=false`면 명시 호출만, true 기본값에서는 맞는 요청에 라우팅한다. 현재 프로젝트의 사용자 정책은 browse·investigate·review·qa만 관련 작업에서 선택할 수 있고 나머지 운영 절차는 요청을 필요로 한다. 따라서 일반 아이디어 입력만으로 office-hours·autoplan·ship을 자동 실행하도록 안내하지 않는다. [G2, 프로젝트 AGENTS]
- **Windows 조건**: 원문 README는 Windows 11에서 Git Bash 또는 WSL, Bun과 Node.js를 요구하며 Playwright의 Bun pipe 문제 때문에 Node.js fallback을 설명한다. Aside는 macOS 전용이므로 Windows에서는 bundled browser를 사용한다. Codex 호스트 설치 경로도 있다. **“Windows에서 못 씀”과 “PowerShell만 있으면 바로 됨” 모두 근거를 넘는다.** 브라우저 빌드·Bun·Node·실제 사용 호스트 확인이 필요하다. Windows 시험을 native Ubuntu 시험으로 합산하지 않는다. [G1, G3]
- **승인·완료**: browse fallback이 NEEDS_SETUP이면 원문에 일회성 build 확인 지점이 있다. QA 원문의 커밋이나 ship의 외부 작업은 프로젝트의 별도 권한 경계가 우선한다. 원문의 DONE/DONE_WITH_CONCERNS/BLOCKED 상태를 실제 실행 범위에 맞춰 보고해야 한다. [G2, G3, 프로젝트 AGENTS]
- **조건에 맞는 이유**: 이미 동작하는 결과물에서 오류 원인·실제 화면·QA·변경 리뷰가 필요한 경우와 연결된다. 새 프로젝트 후보 비교에서 열람할 수 있으나 Windows 도구 전제가 미확인이면 즉시 실행 후보로 올리지 않는다. 다른 팩으로 진행 중인 제품을 gstack으로 자동 교체하지 않는다.

### pstack 0.15.29

- **방식·진입**: 원문 시작 안내는 setup-pstack으로 예산·역할별 모델 선택 후 poteto-mode로 실제 작업에 진입하는 두 단계다. mode는 상황에 맞는 playbook을 선택한다. how→architect→reflect→teach 네 개가 고정 개발 수순인 팩이 아니다. playbook은 mode 내부 단계 목록으로 독립 slash 스킬이 아니다. [P1, P2]
- **호출·권한**: poteto-help·poteto-mode·architect는 원문에도 명시 호출 표지가 있다. 현재 프로젝트는 Codex 호환성 검증 전까지 pstack 전체를 수동 전용으로 둔다. 팩 비교에서 직접 고르는 것과 setup·poteto-mode 실행을 요청하는 것은 별도다. setup·mode는 이름을 눌렀다는 이유로 자동 진입하지 않는다. [P1, P2, P3, 프로젝트 AGENTS]
- **시작 자료**: 할 일·관찰 가능한 완료 조건·현재 프로젝트·실제 사용 가능한 모델과 위임/표면 제어 도구. setup은 실제 모델 목록을 읽고 역할·예산을 확인한 뒤 항상 적용되는 설정 파일을 쓴다. 따라서 이 라이브러리가 setup을 수행하거나 기본 모델을 임의 대체하지 않는다. [P1, P4]
- **호스트 제약**: 원문은 Cursor와 Claude Code 어댑터를 설명한다. 다른 도구는 파일을 읽을 수 있지만 다수 스킬이 Cursor subagents와 역할별 모델을 쓰며 Custom Modes·loop는 Cursor 기능이라고 명시한다. 이 조사로 Codex 전체 실행 호환성을 입증할 수 없다. unavailable 모델을 동일 모델의 역할극으로 바꿔 다중 모델 검토라고 부르면 안 된다. [P1, P2]
- **승인·완료**: architect는 Ground→Sketch→Agree→Implement→Scrap을 포함하고, 원문 Agree는 opt-in이다. “승인 전 구조안만 만드는 스킬”로 축소하면 틀린다. checkpoint를 요청하면 멈춘다. mode의 외부 작업 기본값보다 사용자의 커밋·이슈·전송·배포 권한 경계가 우선한다. [P2, P3, 프로젝트 AGENTS]
- **조건에 맞는 이유**: 사용자가 pstack을 직접 선택해 역할별 모델·심층 검토를 의도할 때 비교 설명을 제공한다. **호스트 호환성 미검증**을 가진 상태에서 일반 초보자의 즉시 실행 후보에 넣지 않는다. 계속 전체 비교에서 읽고 선택할 수는 있어야 한다.

### Superpowers 7.0.1

- **방식·진입**: using-superpowers는 새 제작은 brainstorming, 오류는 systematic-debugging을 먼저 적용한다. brainstorming은 요구가 충분히 명확한 빠른 작업은 바로 처리하는 예외를 두며, 비자명한 결정이 남으면 기존 자료를 먼저 읽고 질문한다. 이미 합의된 프로젝트를 매번 처음부터 다시 설계하는 근거가 아니다. [S1, S2]
- **시작 자료**: 목적·사용자·이유·현재 코드와 기존 명세/합의. 설계가 승인되고 여러 작업으로 나눌 때 writing-plans에 전달한다. 인터뷰 전에 모든 내용을 사용자가 개발 용어로 확정하도록 요구할 필요는 없다. [S2, S3]
- **승인·분기**: 접근법 선택 → 설계 문서 → 문서 승인 → writing-plans의 순서가 있다. 계획 작성 후에도 사용자의 검토와 실행 방식 선택을 기다린다. subagent 도구가 있으면 위임 실행 또는 현재 세션 직접 실행을 선택하고, 없으면 직접 실행한다. [S2, S3]
- **실행·재개**: executing-plans는 사용자가 인라인 실행을 골랐거나 subagent 도구가 없는 경우의 경로다. 기존 계획·명세·progress ledger를 읽어 완료 작업을 반복하지 않는다. 원문 실행 경로에는 worktree·커밋 전제가 있으나 현재 프로젝트는 worktree를 수동 요청으로 제한하고 커밋은 별도 권한을 요구한다. 생략이 있다면 전체 원문 실행이라 하지 않는다. [S4, 프로젝트 AGENTS]
- **호스트 제약·완료**: Codex 공식 플러그인 배포와 Codex 도구 적응 문서가 있다. 도구 적응 문서도 실제 도구 목록을 우선하고 모델을 현재 allowlist와 대조하도록 한다. 이것이 필요한 모델·위임·검토 도구가 모두 작동했다는 뜻은 아니다. 완료 전 최신 검증 근거와 실제 변경 리뷰를 확인해야 한다. [S1, S5, S6]
- **조건에 맞는 이유**: 질문과 설계 승인을 거쳐 계획을 먼저 검토하려는 사용자 조건과 맞는다. 실행 경로의 필요한 스킬·도구가 없으면 **사용 가능 여부 확인 필요**로 낮추며 원래 승인 지점을 삭제하지 않는다.

## 조건→후보 문장 규칙 제안

다음은 원문을 사용자 언어로 연결하기 위한 앱의 규칙 제안이다. 확정된 사용자 효과나 팩 간 우열이 아니다. 일치한 조건·출처 ID·제약을 함께 저장해야 한다.

| 입력 조건 | 보여 줄 설명 | 상태/제약 |
|---|---|---|
| 이미 사용 중인 팩 있음 | “기존 명세·현재 단계에서 이어갈 경로를 먼저 확인합니다.” | 기존 팩을 우선 설명. 새 추천이 자동 교체하지 않음 |
| 처음 시작 + 명세·계획 먼저 | “Addy의 명세 승인과 검증 가능한 작업 분할이 이 선호와 맞습니다.” [A2] / “Superpowers의 설계 문서 승인과 계획 검토가 이 선호와 맞습니다.” [S2, S3] | 스킬·도구 접근이 확인되면 조건에 부합, 모르면 확인 필요 |
| 처음 시작 + 질문하며 구체화 | “Addy는 의도·대안이 모호한 경우의 질문 진입이 있습니다.” [A1] / “Superpowers는 비자명한 요구가 남으면 설계 전 대화합니다.” [S2] | 현재 모호성에 한정. 이미 합의한 내용을 다시 묻도록 만들지 않음 |
| 질문·용어 기록을 원함 + Matt 직접 선택 | “Matt는 프로젝트 용어·ADR을 남기는 grill-with-docs 경로가 있습니다.” [M1] | setup 상태와 수동 엔트리 노출을 먼저 확인. 없으면 준비/호출 확인 필요 |
| 작은 결과부터 확인 | “Addy의 작은 세로 조각 구현과 조각별 검사가 이 선호와 맞습니다.” [A1, A3] | 선호만으로 다른 팩이 부적합해지는 것은 아님 |
| 기존 결과물 + 오류·화면·동작 점검 | “gstack의 investigate·browse·qa·review 진입을 현재 문제에 맞춰 읽을 수 있습니다.” [G2] | Windows는 Git Bash/WSL·Bun·Node·browser 전제 확인. 기존 팩 유지가 우선 |
| pstack 직접 선택 | “작업 종류별 playbook과 역할별 모델을 쓰는 방식입니다.” [P1, P2] | Codex 호스트 미검증, 수동 전용. 즉시 실행 후보로 표시하지 않음 |
| 자유문장만 입력 / 실행 환경·설치 모름 | “입력한 목적은 시작 자료에 담고, 후보 근거를 고르기 위한 조건을 더 확인합니다.” | 문장 의미를 AI가 이해했다고 주장하지 않음. 판단 자료 부족 또는 확인 필요 |

추가 규칙:

1. 웹페이지/작은 도구/기존 개선이라는 종류만으로 다섯 팩의 우열을 만들 근거는 없다. 종류는 필요한 실행 표면과 자료를 정하는 데 쓴다.
2. 실행 호환성이 불명확하면 후보 수를 채우지 않는다. 비교 목록과 직접 선택은 유지한다.
3. 현재 팩이 있으면 새로운 작업 선호가 그 팩을 자동 교체하지 않는다.
4. 사용자에게 설치 명령·JSON·복잡한 모델 슬러그를 작성하게 하는 대신 “사용할 Codex 채팅의 목록과 도구를 확인해 달라”는 읽을 수 있는 준비 항목을 만든다.
5. 복사·다운로드는 자료 준비 상태다. 팩 실행·제작 시작·완료로 올리지 않는다.

## 기존 콘텐츠와의 범위 감사

- `packRoutes.ts`는 주요 원문 분기를 담고 있고 Matt setup·수동 엔트리, gstack Windows browser 전제 확인, pstack mode/playbook, Superpowers 승인 경계를 보존한다. 새 후보 데이터도 이 조건을 유지해야 한다.
- `data.ts`의 Matt 네 단계와 pstack architect 설명은 간략한 옛 용도 요약이다. 이것만으로 시작 자료를 만들면 Matt setup/수동 호출을 놓치거나 pstack architect를 설계안에서 끝나는 것으로 오해할 수 있다. 실제 `PackWorkbench.tsx`는 `packRoutes`와 `plainLanguage`를 사용한다. 새 작성 흐름에서 `data.stages`를 원문 라우터의 대체 데이터로 쓰지 않는다.
- 기존 `packRoutes.ts`의 Superpowers 요약에는 “현재 채팅에 모두 노출된 것은 아님”이라는 과거 세션 문구가 있다. 이번에 제공된 목록에는 writing-plans·test-driven-development·verification이 있었다. 세션 상태를 고정된 팩 특성으로 저장하지 말고, “사용할 채팅의 목록을 확인”으로 다뤄야 한다.
- `PackWorkbench.tsx`의 현재 선택/복사 기능은 안내 열람이다. 현재 route 선택이 실제 프로젝트의 진행 단계나 그 스킬의 성공 실행을 입증하지 않는다.
- gstack의 원문 proactive 설정을 이번 조사에서 실행·변경하지 않았다. pstack setup·mode, Matt setup도 실행하지 않았다. 다른 팩을 선택하거나 설치하는 변경은 없었다.

## 원문 출처 목록

아래 링크의 `main`은 향후 바뀔 수 있다. 버전은 위 메타데이터와 아래 지문을 기준으로 한다.

| ID | 읽은 원문 / 근거 위치 |
|---|---|
| A1 | [using-agent-skills](https://github.com/addyosmani/agent-skills/blob/main/skills/using-agent-skills/SKILL.md), Skill Discovery·Lifecycle Sequence |
| A2 | [spec-driven-development](https://github.com/addyosmani/agent-skills/blob/main/skills/spec-driven-development/SKILL.md), When to Use·Gated Workflow·Phase 0 |
| A3 | [definition-of-done](https://github.com/addyosmani/agent-skills/blob/main/references/definition-of-done.md), Standing Checklist |
| A4 | [browser-testing-with-devtools](https://github.com/addyosmani/agent-skills/blob/main/skills/browser-testing-with-devtools/SKILL.md), description·Setting Up Chrome DevTools MCP |
| M1 | [ask-matt](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md), main flow·Standalone·Precondition |
| M2 | [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md), description·Explore→Confirm and edit→Write |
| M3 | [engineering README](https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md), User-invoked/Model-invoked |
| M4 | [ask-matt Codex policy](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/agents/openai.yaml), [implement Codex policy](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/agents/openai.yaml) |
| M5 | [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md), 분할 승인·발행 |
| M6 | [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md), [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md), 사전 경계 합의·검사·리뷰 |
| M7 | [implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md), task graph·integration branch·worktree |
| M8 | [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md), fixed-point…HEAD 범위 |
| G1 | [검토 체크아웃 README](https://github.com/garrytan/gstack/blob/74512c20a7aca72e722d46bcc6b3954c1677d9ee/README.md), Requirements·Other agent harnesses·Windows users |
| G2 | [검토 체크아웃 router](https://github.com/garrytan/gstack/blob/74512c20a7aca72e722d46bcc6b3954c1677d9ee/SKILL.md), Route first·Completion Status Protocol. 실제 판독은 설치된 Codex 생성본 |
| G3 | [browse](https://github.com/garrytan/gstack/blob/74512c20a7aca72e722d46bcc6b3954c1677d9ee/browse/SKILL.md), BROWSER SETUP·Browser fallback. 실제 판독은 설치된 Codex 생성본 |
| P1 | [poteto-help](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-help/SKILL.md), Get set up·Other tools·playbooks |
| P2 | [poteto-mode](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md), Rules·Autonomy·Subagents·Playbooks |
| P3 | [architect](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md), Ground·Sketch·Agree (opt-in)·Implement |
| P4 | [setup-pstack](https://github.com/cursor/plugins/blob/main/pstack/skills/setup-pstack/SKILL.md), Detect available models·Budget, map, and confirm |
| S1 | [using-superpowers](https://github.com/obra/superpowers/blob/main/skills/using-superpowers/SKILL.md), Priority·Platform Adaptation·User Instructions |
| S2 | [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md), First: What Do You Actually Know?·Approval |
| S3 | [writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md), Execution handoff |
| S4 | [executing-plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md), When to Use·Setup·ledger |
| S5 | [Codex tools](https://github.com/obra/superpowers/blob/main/skills/using-superpowers/references/codex-tools.md), 실제 도구 목록·모델 allowlist |
| S6 | [README](https://github.com/obra/superpowers/blob/main/README.md), Codex App / Codex CLI |

### 핵심 사본 지문

사본 식별용 SHA-256이며 실행 검증의 증거가 아니다. 본문 전체를 공개 복제하지 않았다.

| 출처 | SHA-256 |
|---|---|
| A1 | `30787ef2c77bf1a4729fffed0f6523ba6fcbe81bdc436b36371b78c21394d3c3` |
| A2 | `c4b97ce3d7f24be0e67fd612c7595f65504872e3a9f8d338d098b2363fdb66ef` |
| M1 | `9153a87908838ed24838c16da0eaeec46877f3ab701efdeefea7a5579a4a474d` |
| M2 | `5dcf60b4265d52423cd83b8f0aef466f93b624152bbb9d2450b41ed80f7d0e6d` |
| G1 | `cc5b3b7840b5a4b40b96d40d0c74d50f4bfa9e2a95f303fc409eb66ee11054da` |
| G2 (Codex 생성본) | `60c1fd6f26e11eb07de1362811566e66862b8be6d2ee6e2ac3faf5571210856b` |
| P1 | `83d00dba8de7031919b7614ea1e9a12c47dfdd8806fdf8f9d1284099e939d054` |
| P2 | `78e02be07710a10e966cbdc4fa037800ad1b2cd3b87ed47a75b863e3e6967318` |
| S1 | `82c5c8866ad7f5dd4440ce66bd7806ba48a2f13771beae5cf112e53f08fe36ba` |
| S2 | `61a7ef918652108c76a3fd01e02dd92d39996c6b46d4cb2819cbd03f6c45e46a` |

## P02 완료 범위

다섯 팩의 원문 진입·분기·승인·호스트 조건과 후보 설명의 연결을 조사했다. 코드를 바꾸거나 팩을 실행한 결과가 아니다. 최신 원문 변경, 다른 기기·다른 채팅의 호출 가능 여부, 입문자의 실제 이해·시간 절약은 미검증이다. 다음 구현은 이 근거에서 후보 이유·제약·미확인 값을 분리하고 서로 다른 시작 절차를 보존해야 한다.
