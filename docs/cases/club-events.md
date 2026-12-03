# 팩 비교에서 행사 안내 페이지 제작까지

2026-10-25. ChatGPT Edu의 Codex로 직접 만든 행사 안내 페이지다. 행사 6건은 예시 자료이며 실제 동아리 운영 사례는 아니다.

## 문제와 선택

행사 참여를 검토하는 학생이 행사 목록과 유형을 보고 상세와 일정을 확인할 페이지를 만들기로 했다. 만들 대상은 웹페이지, 현재 상태는 처음 시작, 진행 선호는 작은 결과부터 확인, 실행 환경은 Windows로 입력했다.

라이브러리는 Addy의 범위 정리·작은 조각 구현, Matt의 질문으로 결정 좁히기, Superpowers의 설계 합의·계획 분리를 비교 대상으로 제시했다. 우리는 작은 사용 흐름을 구현하고 검사한다는 선호와 맞는 Addy Agent Skills 0.6.13을 직접 골랐다. 다른 팩이 열등하다는 판정이나 입문자 최적이라는 실험 결과는 아니다.

## 실제 전달

- 실제 UI에서 생성하고 다운로드한 문서: [START-FROM-LIBRARY.md](../../examples/club-events/START-FROM-LIBRARY.md)
- 제작 전 고정 기대값: [BRIEF.md](../../examples/club-events/BRIEF.md)
- 생성 화면·출력 해시·선택 조건: [case-handoff.json](../../evidence/library-to-project/case-handoff.json)
- 비교 화면: [case-pack-comparison.png](../../evidence/library-to-project/case-pack-comparison.png)
- 문서 화면: [case-start-material.png](../../evidence/library-to-project/case-start-material.png)

해당 문서와 고정 조건을 별도의 Codex 작업자에게 전달했다. 이 작업자는 실제 학생이 아닌 우리의 직접 사례 제작자다. 상위 작업에서 사례 범위와 실행 계획의 승인 사실을 함께 전달했다. 원문은 이미 명세와 계획이 있으면 현재 단계에서 이어가므로 초기 인터뷰를 반복하지 않았다. 코드 작성 전에 시작 자료와 고정 기대값, 관련 원본 스킬을 읽었다.

## 만든 결과

[행사 안내 페이지](../../examples/club-events/index.html)는 합성 행사 6건, 유형별 필터, 상세 화면과 일정 파일 다운로드를 제공한다. 로그인·참가 신청·명단·메일·결제·외부 서버는 없다.

실행 명령은 [README](../../examples/club-events/README.md)에 있다. 파일을 직접 열거나 저장소 루트에서 다음을 실행할 수 있다.

```powershell
node examples/club-events/serve.cjs
```

기본 주소는 http://127.0.0.1:8767 이며 종료는 Ctrl+C다. 이미 쓰는 포트를 강제 종료하지 않는다.

## 검증 범위

- 구현에서 만든 데이터가 아닌 BRIEF의 고정 표와 목록·필터·상세를 대조했다.
- 실제 내려받은 ICS 파일의 일시·제목·장소를 대조했다. 브라우저 시간대를 America/Los_Angeles로 두어도 한국시간이 유지되는지 검사했다.
- 390/1280px와 추가 화면 폭, 키보드·닫기/Escape 후 초점 복귀·접근성을 확인했다.
- 결과: [제작자의 실행 기록](../../examples/club-events/evidence/verification.json).
- 독립 결과 검토: [case-review.md](../../evidence/library-to-project/case-review.md). 상태는 해당 검토의 최신 판정을 따른다.

일정 파일을 만들었다는 것은 캘린더 앱에 실제로 등록됐다는 의미가 아니다. 외부 캘린더 등록·실제 참가 신청은 검증하지 않았다.

## 이 사례로 설명할 수 있는 가치

스킬 팩 이름을 보는 데서 끝나지 않고, 조건을 비교하고 선택한 이유를 시작 자료로 정리한 뒤 실제 결과물을 만드는 데 사용했다. 사용자 입력·선택·실제 전달·원본 절차 적용·결과 확인을 연결한 한 사례다.

우리 사례의 완주는 다른 학생의 완주, 라이브러리가 없을 때보다 빠른 제작, 모든 팩의 효과를 입증하지 않는다. 사용자가 후보 차이와 준비 자료를 이해하는지는 별도 판단 항목으로 남긴다.
