# 선택한 팩으로 Codex를 시작하는 준비

2026-10-25 공식 설치 문서 확인. 사이트를 읽는 데는 설치가 필요 없다. 실제 제작을 맡길 Codex에는 선택한 팩과 필요한 도구가 제공돼야 한다.

## 먼저 자신의 환경에서 확인하기

앱의 플러그인 화면에서 이름과 제작자를 확인하고 설치한다. 목록에 없으면 해당 팩의 원작자 설치 문서를 확인한다. 설치 후 새 채팅에서 필요한 스킬이 제공되는지 확인하고 시작 자료를 전달한다. CLI 설치 명령은 터미널 또는 CLI 대화 화면에 쓰는 것으로, 앱의 일반 채팅에 그대로 붙이는 명령과 구분한다.

이미 설치한 팩은 반복 설치할 필요가 없다. 이 사이트의 설치 상태는 사용자가 직접 표시한 값이며 자동 진단이 아니다. 제공 목록·실제 적용·필요 도구의 실행 성공은 각각 확인한다. 조직 정책이나 제공 목록이 달라 설치할 수 없다면 원작자 안내를 확인하고 다른 팩도 비교할 수 있다.

## 팩별 경로

| 팩 | 공식 문서에 있는 준비 경로 | 확인할 것 |
|---|---|---|
| Addy Agent Skills | 원작자의 Codex CLI 플러그인 설치 안내. 앱 카탈로그 노출은 이번 조사에서 직접 확인하지 않음 | CLI v0.122 이상 전제, 새 세션과 필요한 스킬 제공 |
| Matt Pocock | README의 Codex 플러그인 설치, 저장소별 setup | 중복 설치를 피하고 원래 수동 진입·설정 스킬 제공 확인 |
| Superpowers | Codex 앱 Plugins의 Coding에서 설치. CLI는 /plugins에서 검색 | 현재 계정의 목록과 새 채팅의 스킬 제공 |
| gstack | 저장소 준비 후 Codex 호스트용 setup, 상태 확인 | Codex CLI experimental. Windows는 Git Bash/WSL·Git·Bun·Node 등 원문 전제 |
| pstack | 원작자 README의 Cursor와 Claude Code 설치 | Codex 호환성 미검증. Codex 즉시 실행 팩으로 안내하지 않음 |

앱 설치 경로의 일반 원칙은 [OpenAI 플러그인 문서](https://learn.chatgpt.com/docs/plugins)를 따른다. [OpenAI 스킬 문서](https://learn.chatgpt.com/docs/build-skills)는 표면에 따른 명시 호출 방식과 스킬 발견을 설명한다. 실제 화면에서 제공되는 메뉴·이름을 확인한다.

## 공식 출처

- [Addy Codex 설치](https://github.com/addyosmani/agent-skills/blob/main/docs/codex-setup.md)
- [Matt Pocock 설치와 프로젝트 설정](https://github.com/mattpocock/skills#installation-30-second-setup)
- [Superpowers Codex 앱 설치](https://github.com/obra/superpowers#codex-app)
- [gstack의 다른 호스트 설치](https://github.com/garrytan/gstack#other-ai-agents), 같은 README의 Windows 안내
- [pstack 설치와 시작](https://github.com/cursor/plugins/blob/main/pstack/README.md)

## 수록 버전과 설치 버전

라이브러리의 팩 설명은 기존 원문 대조 버전(Addy 0.6.13, Matt 1.3.1, Superpowers 7.0.1, gstack 1.91.15.0, pstack 0.15.29)을 유지한다. 이번 준비 안내는 위 날짜의 온라인 설치 문서를 별도로 확인했다. 최신 배포판이 수록 버전과 같거나 기존 절차가 그대로라고 보증하지 않는다. 설치 환경의 실제 스킬과 원문을 먼저 확인한다.

신규 설치나 모든 팩의 실제 실행을 시험한 자료는 아니다. 현재 Addy를 사용한 직접 제작 사례와 신규 사용자 설치 시험은 구분한다.
