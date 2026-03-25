# Отчёт по настройке моделей (OpenClaw Model Failover) - 2026-03-24

## 1. Подтверждённые поля (согласно документации)
- `agents.defaults.model.primary` - строка с именем модели
- `agents.defaults.model.fallbacks` - массив строк с именами моделей

## 2. Формат значений, принятый валидатором
- `primary`: строка (String), например `"google/gemini-2.5-flash"`
- `fallbacks`: массив строк (Array of Strings), например `["google/gemini-2.0-flash", "xiaomi/mimo-v2-flash"]`

## 3. Назначенные primary модели агентам

### agents.defaults.model (глобальные настройки):
- primary: `google/gemini-2.5-flash`
- fallbacks: `["google/gemini-2.0-flash", "xiaomi/mimo-v2-flash"]`

### agents.list (переопределения для каждого агента):
- **main**: `google/gemini-2.5-flash`
- **ai_analyst**: `google/gemini-2.5-pro`
- **crm_agent**: `google/gemini-2.5-flash-lite`
- **facebook_rpa**: `google/gemini-2.5-flash-lite`

## 4. Что не поддерживается конфигом
- `autoSelect` - не существует в схеме
- `routing` - не существует в схеме (маршрутизация по типу задач не поддерживается)
- `cooldown` - не существует в схеме (стратегия задержек зашита в ядро OpenClaw)

## Итог
Конфигурация применена успешно. Все настройки моделей соответствуют документации OpenClaw Model Failover. Система перезапущена и готова к работе.

## Команды для проверки
- `openclaw doctor --non-interactive` - проверка состояния системы
- `openclaw config get` - просмотр текущей конфигурации
