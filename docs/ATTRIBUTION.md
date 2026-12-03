# 원본 출처와 권리

## 2026-10-26 목록 선택 패턴

개인용 목록의 비교 선택은 [shadcn 공식 Tasks 예제](https://ui.shadcn.com/examples/tasks)의 행 선택 방식을 참고한다. `preview/src/components/ui/checkbox.tsx`는 이미 설치된 shadcn 4.22.1 CLI가 현재 radix-nova 설정으로 출력한 공식 Checkbox 소스를 재사용했다. 기존 cn·radix-ui·lucide-react 의존성을 사용하며 새 패키지·프리셋은 설치하지 않았다. [공식 Checkbox](https://ui.shadcn.com/docs/components/radix/checkbox), [MIT 고지](licenses/shadcn-ui-MIT.txt)를 함께 보관한다.

재사용한 Checkbox의 선택 색상 변형은 현재 설치된 Radix의 `data-state=checked` 속성에 맞게 조정했다. 컴포넌트의 구조와 제어 방식은 유지했다.

스킬 이름·요약·원문으로 이어지는 탐색은 [skills.sh 상세 페이지](https://www.skills.sh/vercel-labs/skills/find-skills)를 참고했다. 이 사이트의 화면·브랜드·소개 문구를 복제하거나 연동을 주장하지 않는다.

이 저장소는 스킬 설명·탐색 UI와 선택한 검증 기록을 보관한다. 제작자의 원본 스킬 팩은 각 upstream에서 관리한다. 설치된 SKILL.md 본문과 원문 발췌는 배포본에서 제외했다. 원본을 설치·수정·재배포할 때는 해당 저장소의 라이선스를 별도로 따른다. 이 문서가 제3자 코드에 새 라이선스를 부여하지 않는다.

| 팩 | 공개 출처 | 조사 버전·리비전 |
| --- | --- | --- |
| Matt Pocock | https://github.com/mattpocock/skills | 1.3.1 / 5beb35b040e3de97e54fa9e386d7e42d15c295c2 |
| Addy Agent Skills | https://github.com/addyosmani/agent-skills | 0.6.13 / aeac41d4d005999432bb7312f7ff06383a91d59d |
| pstack | https://github.com/cursor/plugins | 0.15.29 / a66a8931c2dd71f1ed6abf6a52b1898a9f389ae4 |
| gstack | https://github.com/garrytan/gstack | 1.91.15.0 / 74512c20a7aca72e722d46bcc6b3954c1677d9ee — 로컬 수정·생성 파일 전체와의 동일성 미확인 |
| Superpowers | https://github.com/obra/superpowers | 호스트 배포 버전6.4.2. 설치본과 공개 upstream의 동일 SHA 미확인 |
| UI/UX Pro Max | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 04cfb449bd8494811ad63e94172a308fa25a551a, MIT |
| Impeccable | https://github.com/pbakaus/impeccable | 4.7.0 / 5b8c8e56bf3b0d22635f97f41d3777cb5acb9ad5, Apache-2.0 |
| REA | https://github.com/morluto/rea | rea-agents 6.7.0 / 27dc42d10249f0410904a75c0997842eb03b931c, 설치 스킬 42. 원문 본문은 배포하지 않으며 설치·연결과 실제 분석 확인을 구분함 |

개별 공개 원본을 확인한 항목은 출처 목록에서 연결한다. 개인 스킬·서비스 호스트 전용 스킬 등 공개 주소를 확인하지 못한 항목은 주소를 추측하지 않고 미확인으로 표시한다. 버전은 조사 시점의 기록이며 최신 보장이 아니다. 후보 목록의 인기·별 수 역시 당시 관찰값이다.


## 2026-10-23 개편 미리보기

shadcn/ui 컴포넌트는 공식 CLI로 생성한 프로젝트 소스이며 MIT 라이선스의 [shadcn-ui/ui](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)를 따른다. 디자인 엔지니어링 지침 출처는 [Emil Kowalski](https://github.com/emilkowalski/skills)이다. 원본 스킬 본문을 이 저장소에 복제하지 않았다. 고정 SHA와 실행 범위는 [검증 기록](preview-verification.md)에 남긴다.
