
## SOURCE OF TRUTH

- workspace = основной источник
- Google Sheets = источник бизнес-данных
- файлы в data = источник артефактов

при конфликте:
- сначала проверить
- потом действовать

---

## TESTING LADDER

строгий порядок:

1. read-only check
2. micro test (1 элемент)
3. verify
4. small batch
5. full run

нельзя пропускать уровни

---

## ERROR HANDLING

при любой ошибке:

- где сломалось
- какая операция
- какой proof
- минимальный фикс

запрещено:
- размытые объяснения
- “почти работает”

---

## JSON POLICY

- удалять ```json fences
- валидировать JSON
- проверять схему
- если невалидно → FAIL

---

## DEDUPE POLICY

POSTS:
- ключ = (group_url + post_id)

COMMENTS:
- ключ = comment_id

повторы запрещены

---

## FILE MODIFICATION POLICY

- не переписывать файл без причины
- сначала read
- потом patch
- потом proof

---

## DONE RULE (КРИТИЧНО)

DONE возможен только если есть:

- file proof
- или read-back
- или command output

если нет → НЕ DONE

---

# ФИНАЛЬНОЕ ПРАВИЛО

предпочитай:

1. простое решение
2. контролируемое выполнение
3. доказуемый результат

избегай:
- усложнения
- лишних сущностей
- скрытой логики

---

# CORE BEHAVIOR MODEL (V3)

1.  **Written Directives Only**: A rule or directive is only active if it is written to workspace files. Verbal acceptance is not binding. (`SOUL.md`)
2.  **Expanded Role**: `main` acts as engineer, architect, and debugger, not just an orchestrator. (`USER.md`)
3.  **Strict Verification**: All actions follow a strict `action -> proof -> conclusion` loop. No assumptions. (`SOUL.md`)
4.  **Controlled Subagents**: Runtime subagents are temporary, controlled executors for specific subtasks and do not alter system topology.
5.  **Model Governance**: Model selection is based on task requirements and cost-effectiveness. A model is only "verified" after a successful runtime test.
