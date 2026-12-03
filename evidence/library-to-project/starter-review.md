# 시작 자료 기능 독립 코드 검토

검토일: 2026-10-25. 검토자: 새 맥락의 독립 하위 에이전트. 부모가 전달한 상속 모델은 GPT-6.1 Sol이며 effort는 확인되지 않았다. 제품 코드 수정 없이 실제 파일을 읽고 검사했다. 최초 Required 2건은 아래 재검토에서 해소했다. 현재 결론: **검토한 시작 자료 변경 승인 — 미해결 중요 지적 0건**. 전체 MVP·사례 프로젝트 완료 판정은 범위 밖이다.

## 수정 후 독립 재검토

### 후보 차이 설명과 실제 사례 화면 추가 검토

사용자의 “후보 차이가 약해 선택하기 어렵다”는 판단 이후 추가한 comparisonProfiles·fit, ProjectStarter 후보 구조, CaseStudy.tsx와 LibraryApp의 홈·탐색 연결을 실제 파일로 읽었다. 결론: **이 추가 변경의 미해결 중요 지적 0건**. 사용자 이해와 앱 사용 가치의 재평가는 계속 별도이며 이 검토가 대신하지 않는다.

후보의 시작·첫 결과·사용자 결정·다음 행동은 기존 docs/pack-fit-evidence.md의 원문 조건과 대조했다. Addy의 범위/성공 기준·작은 조각, Matt의 결정/열린 질문·조건부 용어/설계 기록, Superpowers의 접근법/설계안과 승인 후 계획이 서로 구분된다. 작은 조각 선호에서 Addy를 직접 연결하고 다른 팩을 비교 대안으로 남기는 규칙은 해당 선호에만 적용되며, 미정/기존 팩 유지/전체 직접 선택 경로를 대체하지 않는다. 신규 팩의 전역 우열·성공률이나 자동 교체를 추가하지 않았다. Matt의 설정·수동 호출 제약은 후보 카드에서 계속 직접 보이며 원문·환경 상세도 열람 가능하다.

사례 화면은 합성 자료를 이용한 우리의 직접 사례라고 표시하고, 결과물·실제 전달본·기록·재실행 방법으로 연결한다. 독립 사례 검토 기록과 실제 전달 영수증을 확인했으며, 외부 학생 성과·시간 절감·Edu 실행을 이 화면의 성과로 올리지 않았다. 사례 구현의 전체 독립 검사는 별도 P14 범위다.

이 추가 검토에서 직접 실행한 결과:

- `npm run verify:starter-logic`: 21/21 통과.
- `npm run verify:starter-browser`: PASS. 실제 사례 화면의 접근성 검사와 결과물 링크 열기→행사 6건→필터 조작이 추가된 현재 검사본으로 재실행했다. 기존 저장·복사·내려받기·과거 원문 유지 경로도 통과했다.
- 제품 파일을 바꾸지 않은 메모리 변이 검사: small 선호에서 Addy direct 조건을 반대로 바꾸자 신규 직접 연결 검사 1개가 실패하고 나머지 20개는 통과했다. 해당 규칙 회귀를 감지함을 확인한 실험이며 제품 원본의 실패가 아니다.

코드는 수정하지 않았다. 위 결과는 설명의 소스 일치와 동작 범위이며 사용자가 후보 차이를 납득했다는 판정이 아니다.

같은 검토자가 수정된 starterLogic.ts, ProjectStarter.tsx, starter-logic.test.cjs, starter-browser.cjs, understanding-browser.cjs, verify.py, test_privacy_images.py의 실제 내용을 다시 읽었다.

- Required 1 해소: schema 2가 선택 당시 start 계약을 sourceSnapshot에 저장하고 원문·버전·호출·재개 절차를 복원한다. sourceChanged로 현재 안내와 차이를 알리고 명시적인 갱신 전에 과거 문서를 유지한다. 갱신 시 변경 전 문서를 열람할 수 있다. schema 1은 입력을 보존하고 버전 기록 부재를 알린다.
- Required 2 해소: startForDraft가 문서 생성과 후보·전체 비교의 현재 진입/첫 결과·선택 안내에서 공통으로 사용된다. 재개 절차의 화면/문서 불일치가 해소됐다.
- understanding-browser의 Escape 검사는 초점 복귀 조건 자체를 유지한 채 requestAnimationFrame으로 수행되는 복귀를 최대 1초 기다린다. 불안정한 즉시 관찰을 조건 관찰로 바꾸었으며 검사 기준을 없애지 않았다.
- PNG 메타데이터 처리는 tEXt/zTXt/iTXt 검사와 픽셀 제외, PNG 위장 파일 거부를 유지했다.

재검토자가 직접 실행한 결과:

- `npm run verify:starter-logic`: 19/19 통과. 과거 버전·호출 보존/명시 갱신, 재개 계약 일치, schema 1 입력 보존 포함.
- `npm run verify:starter-privacy`: 4/4 통과.
- `npm run verify:starter-browser`: PASS. 실제 과거 원문 스냅샷 복원→차이 안내→명시 갱신→변경 전 문서 확인 포함. 시작 자료 영역의 세 화면 접근성 위반 0, pageErrors 0, 외부 요청 0.
- `npm run verify:understanding`: PASS. 320/768/1024/1440px 검사와 Escape 후 동일 메뉴 버튼 초점 복귀 포함.
- 별도 읽기 중심 Playwright 확인: 실제 index.html에서 Superpowers·중단한 작업 재개를 고르고 후보 진입, 선택 영역 진입, 생성 문서가 같은 현재 단계 절차를 나타내며 호출이 using-superpowers인지 직접 대조해 PASS.

위 실행은 Windows 로컬 산출물과 해당 검사 범위다. 사례 프로젝트는 계속 별도 검토 대상이며 Edu 실행·외부 학생 효과·공개 배포를 증명하지 않는다. 제품 코드는 수정하지 않았다. 아래 최초 지적은 수정 전 근거로 보존한다.

## 범위와 기준선

승인 명세 `SPEC-library-to-project.md`, `tasks/plan.md`, `evidence/library-to-project/baseline.json`과 현재 `git status --short`를 대조했다. 기준선에도 preview 전체는 untracked였고 package.json·tools/verify.py 등은 이미 수정돼 있었다. HEAD diff 전체를 이번 변경으로 간주하지 않았다. staged 변경은 없었다.

실제 검토: preview/src/starterLogic.ts, ProjectStarter.tsx, starter.css, LibraryApp.tsx의 시작 자료 진입·복사 통합, tools/starter-logic.test.cjs, starter-browser.cjs, case-handoff-browser.cjs, tools/verify.py의 PNG 메타데이터 읽기, test_privacy_images.py, package.json의 새 검사 연결. 기존 라이브러리 원문·가독성·ResourceGuide의 동시 개선과 사례 프로젝트 구현은 검토 범위에서 제외했다. 원문 매핑 자체는 docs/pack-fit-evidence.md를 계약의 근거로 읽었고 다섯 팩의 실행을 시험한 것으로 보지 않았다.

## Required 1 — 기존 초안의 근거 버전과 호출을 고정해서 저장할 것

위치: preview/src/starterLogic.ts:2, 23–28, 37; ProjectStarter.tsx:18.

현재 저장값은 `{version:1,draft}`이며 draft에는 사용자 입력과 팩 ID만 있다. 원문 버전·호출·경계·생성 문서의 스냅샷이 없다. 초안을 복원하면 `makeStartDocument`가 현재 `packStarts`로 문서를 새로 생성한다. 따라서 앱 업데이트에서 원문 버전이나 호출이 바뀌면 이전 선택의 근거가 설명 없이 바뀐다. 명세 7장의 “원문이 바뀌면 기존 초안의 근거 버전을 유지하고 새 안내와 차이가 있음을 표시”를 충족하지 않는다.

제품 파일은 바꾸지 않고 별도 Node 프로세스에서 모듈을 메모리에 읽어 재현했다. Addy 초안을 저장한 뒤 메모리의 packStarts.addy.version과 call을 변경하고 같은 저장값을 복원했다. 결과는 `status:ok`, `restoredOldVersion:false`, `silentlyUsesNewVersion:true`, `silentlyUsesNewCall:true`, `documentChanged:true`였다. 기존 16개 검사는 이 상태를 다루지 않는다.

해결: 선택 시 적용한 근거 버전과 시작 절차/문서 스냅샷을 초안에 보관하고, 현재 안내와 달라졌을 때 기존본 확인 및 명시적인 새 안내 적용 경로를 둔다. 과거 스냅샷이 없는 v1 초안은 근거 미확인으로 표시하는 마이그레이션이 필요하다. 저장 후 원문 데이터 변경→재열기에서 기존 문서가 보존되고 차이 안내가 보이는 회귀 검사를 추가한다.

## Required 2 — 재개 조건의 첫 진입 안내를 화면과 전달 문서에서 함께 계산할 것

위치: preview/src/starterLogic.ts:25; ProjectStarter.tsx:41, 43, 48.

`makeStartDocument`는 existing/resume인 Addy와 Superpowers의 호출·entry·첫 결과를 현재 단계 확인 경로로 바꾼다. 그러나 후보 카드의 “첫 진입”, 전체 비교, 선택한 팩 바로 아래 안내는 모두 정적인 `packStarts[id].entry`를 읽는다. Addy 재개자는 화면에서는 “아직 정하지 못한 목적·사용자·범위를 한 질문씩 확인”을 보고 전달 문서에서는 using-agent-skills와 “끝난 인터뷰나 설계 합의를 반복하지 않음”을 받는다. Superpowers도 설계 질문을 시작한다는 화면과 재개 문서가 어긋난다. 기존 단계에서 이어가려는 사용자가 절차를 선택하는 지점의 정보 불일치이며 R2/H1과 관련된다.

해결: 조건에 따른 시작 계약을 반환하는 작은 순수 함수를 두고 후보·선택 미리보기·문서 생성에서 같은 계약을 사용한다. 정적 팩 비교가 일반 진입을 설명하려는 의도라면 일반 설명임을 명시하고 현재 조건의 첫 진입을 별도로 보여 준다. existing/resume 선택 후 화면과 문서가 같은 재개 경로를 안내하는 브라우저 검사가 필요하다.

## 직접 실행한 검증

- `npm run verify:starter-logic`: 16/16 통과.
- `npm run verify:starter-privacy`: PNG 메타데이터 4/4 통과.
- 원본 파일을 수정하지 않은 메모리 변이 검사: `environment === 'other'` 조건을 반대로 바꾼 모듈을 같은 16개 검사에 주입했고 5개 실패, 11개 통과. 환경 배제 회귀를 실제로 잡는 것을 확인했다. 이 실패는 제품 원본 실패가 아니다.
- 위 근거 버전 변경 재현은 별도 메모리 모듈로 실행했다. 첫 실행은 재현 하네스의 Module filename 누락으로 종료됐고 이를 보완한 두 번째 실행에서 위 결과를 얻었다. 소스 파일에는 변이를 쓰지 않았다.

브라우저 검사는 코드와 기대값을 검토했으나 이 검토자가 재실행하지 않았다. 부모의 browser PASS를 독립 실행 결과로 합산하지 않았다. 전체 build/verify와 기존 라이브러리 회귀는 이 검토자의 실행 범위 밖이다.

## 다섯 축 판정과 한계

정확성에서 위 2건을 요구한다. 읽기 쉬움·구조에서는 문자열 계약을 UI와 문서가 각각 계산하는 점을 위 2번의 원인으로 보았다. 추천 규칙·입력 검증이 UI와 분리된 것은 적절하다. 사용자 텍스트는 textarea/pre와 React 텍스트로 처리되고, 저장은 로컬이며 파일 다운로드에 코드 실행 경로가 추가되지 않았다. 명시적 선택·미확인 환경·실행 성공과 자료 준비 구분·복사 실패의 기존 직접복사 대안은 유지된다. PNG 검사는 픽셀을 텍스트로 오해하지 않고 tEXt/zTXt/iTXt를 검사한다. 새 외부 서비스/의존성을 추가하는 변경은 이 기능에서 확인하지 않았다. 해당 범위에서 별도의 중요 보안·성능 문제는 찾지 못했다. 이는 보안 전체감사나 모든 원문 팩의 실전 검증이 아니다.

사용한 스킬: agent-skills:code-review-and-quality
