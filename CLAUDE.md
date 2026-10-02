# 프로젝트 규칙

코딩 규칙은 옆 저장소 `automation-kotlin` 의 스킬을 그대로 따른다. 복사하지 않고 그 자리를 가리킨다 — 규칙의 원본은 한 곳이다.

두 저장소가 같은 부모 폴더에 나란히 clone 되어 있어야 한다(`../automation-kotlin`).

| 고치는 곳 | 읽을 스킬 |
|---|---|
| 어디든 (항상) | `../automation-kotlin/.claude/skills/` |
| `project/rn/` (프론트) | `../automation-kotlin/frontend/.claude/skills/frontend-*` |
| 백엔드 (생기면) | `../automation-kotlin/backend/.claude/skills/kotlin-*` |

코드를 쓰기 전에 해당 계층의 `SKILL.md` 를 먼저 읽는다.

`project/rn/CLAUDE.md` 는 이 앱에만 있는 규칙(도메인 낱말·기획 제약 등)이다. 위 스킬과 부딪히면 위 스킬이 앞선다.

@../automation-kotlin/.claude/skills/core-principles/SKILL.md

@../automation-kotlin/common/docs/code-review/rules.md
