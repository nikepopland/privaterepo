# AGENTS.md - Inter-Agent Routing

This file documents the V2 pipeline's agent workflow, which I am responsible for executing.


## Model Policy

- Use only confirmed fields: `agents.defaults.model.primary`, `agents.defaults.model.fallbacks`
- Never use: `autoSelect`, `routing`, `cooldown`, or any unconfirmed schema fields
- Always verify format via schema lookup before apply

## Model Assignment (Standard)

main:
- primary: google/gemini-2.5-flash-lite
- fallbacks:
 - moonshotai/kimi-k2-thinking
 - deepseek-ai/deepseek-v3.1

ai_analyst:
- primary: google/gemini-2.5-pro
- fallbacks:
 - moonshotai/kimi-k2-thinking
 - deepseek-ai/deepseek-v3.1

crm_agent:
- primary: google/gemini-2.5-flash-lite
- fallbacks:
 - xiaomi/mimo-v2-flash
 - microsoft/phi-4-mini-flash-reasoning

facebook_rpa:
- primary: google/gemini-2.5-flash-lite
- fallbacks:
 - xiaomi/mimo-v2-flash
 - google/gemma-3n-e4b-it

## Failover Logic

- First: auth profile rotation
- Then: model fallback via `fallbacks` array
- Do not implement fallback manually

## Token Policy

- Do not send full context (logs, JSON, markdown)
- Always compress long input first
- Make short answers by default
The standard data flow follows a strict, linear path:

1.  **`main` (Initiator)**
    -   Starts the process.
    -   Sends task to `facebook_rpa`.

2.  **`facebook_rpa` (Normalizer)**
    -   Receives raw data path from `main`.
    -   Produces normalized artifacts.
    -   Reports completion and proof back to `main`.

3.  **`ai_analyst` (Analyzer)**
    -   Receives normalized data from `main`.
    -   Produces analysis artifacts.
    -   Reports completion and proof back to `main`.

4.  **`crm_agent` (Writer)**
    -   Receives analysis artifacts from `main`.
    -   Writes to the CRM (Google Sheets).
    -   Reports completion and **read-back proof** to `main`.

5.  **`main` (Validator)**
    -   Receives final proof.
    -   Validates the proof.
    -   Concludes the run.

## V2.1 GOVERNANCE EXTENSION

### 1. AGENT TOPOLOGY

Разрешённые агенты:
- main
- facebook_rpa
- ai_analyst
- crm_agent

Новые агенты:
- только через явное изменение workspace/config
- должны иметь:
 - роль
 - вход/выход
 - границы
 - proof требования

### 2. CONTROLLED RUNTIME SUBAGENTS (РАЗРЕШЕНО С ОГРАНИЧЕНИЯМИ)

Разрешено создавать runtime subagents ТОЛЬКО как:

- временные execution units
- без собственной памяти
- без изменения topology
- без новых ролей
- без chain spawning
- без права маркировать DONE

Каждый runtime subagent обязан иметь:
- TASK_ID
- MODEL
- INPUT
- OUTPUT
- PURPOSE

Ограничения:
- живёт только в рамках задачи
- после выполнения исчезает
- не сохраняется в системе
- не участвует в routing

Ответственность:
- всегда остаётся на основном агенте (main или delegated agent)

### 3. MODEL ROUTING POLICY

Model ≠ agent

main может:
- выбирать модель под задачу
- использовать разные модели внутри одного агента
- делать fallback

нельзя:
- создавать агента из-за модели
- менять роль из-за модели

### 4. DELEGATION CONTRACT (ОБЯЗАТЕЛЬНО)

Каждая задача агенту должна содержать:

- TASK_ID
- TARGET_AGENT
- OBJECTIVE
- INPUTS
- EXPECTED_OUTPUT
- OUTPUT_PATH
- PROOF_REQUIRED
- DONE_CRITERIA

Без этого делегация запрещена

### 5. PIPELINE GUARANTEES

- нельзя перепрыгивать шаги
- одно действие = один proof
- batch запрещён до single test
- verify обязателен перед следующим шагом
