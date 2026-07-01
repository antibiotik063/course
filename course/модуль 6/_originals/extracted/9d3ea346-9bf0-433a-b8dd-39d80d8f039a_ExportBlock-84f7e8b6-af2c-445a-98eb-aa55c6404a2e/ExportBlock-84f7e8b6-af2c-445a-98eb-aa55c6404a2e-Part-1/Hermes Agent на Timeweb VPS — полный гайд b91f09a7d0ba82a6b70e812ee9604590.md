# Hermes Agent на Timeweb VPS — полный гайд

# Что такое Hermes Agent

Hermes Agent — опенсорсный AI-агент от Nous Research. Живёт на VPS, помнит всё между сессиями, сам пишет переиспользуемые скиллы в процессе работы. Общается через CLI, Telegram, email и другие каналы.

На апрель 2026 — **104 791 звезда на GitHub**, самый быстрорастущий опенсорсный агент года.

Главное отличие от других инструментов: это не чат без памяти. Hermes живёт на сервере постоянно — видит инфраструктуру, запускает команды, читает логи, пишет код, отправляет письма, выполняет cron-задачи.

**Репозиторий:** [https://github.com/NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

---

# Чем отличается от Claude Code, Cursor, OpenClaw

| Инструмент | Для чего лучше |
| --- | --- |
| Claude Code | Кодинг внутри репозитория |
| Cursor | AI-автодополнения в редакторе |
| OpenClaw / PicoClaw | Лёгкие автоматизации через конфиг-файлы |
| **Hermes** | Постоянный серверный оператор: живёт на VPS, помнит всё, работает 24/7 |

Большинство запускает Hermes вместе с Claude Code. Claude Code — для кодинга в репо. Hermes — для всего остального: мониторинг ботов, почта, cron, дайджесты, автоматизация.

---

# Что нужно заранее

- VPS на Timeweb — сам разворачивал именно там, работает стабильно, поддержка на русском: [timeweb.cloud/r/dh428486](http://timeweb.cloud/r/dh428486) (или Hetzner, DO, Hostinger — не принципиально)
- SSH-доступ: `ssh root@SERVER_IP`
- Прокси, если LLM API нестабильны из РФ: `http://USER:PASS@HOST:PORT` — рабочий вариант покупал здесь: [t.me/ModJus_bot?start=5732975798](http://t.me/ModJus_bot?start=5732975798)
- API-ключи:
    - OpenRouter (основной роутер)
    - Anthropic Claude (для сложных задач)
    - [Kie.ai](http://Kie.ai) (для медиа — изображения, видео) — регистрация: [kie.ai](http://kie.ai)[?ref=8e20d99a4cd6df30cc40c08b77aa392a](https://kie.ai?ref=8e20d99a4cd6df30cc40c08b77aa392a)
    - Для оплаты всех API из РФ понадобится виртуальная карта — оформить здесь: [t.me/zarub_robot?start=ref_8uTpr1](http://t.me/zarub_robot?start=ref_8uTpr1)
- Telegram bot token (если нужен бот-интерфейс)
- Понимание, какие папки разрешить агенту: `/root/.hermes`, папки ботов, docker-compose проекты, systemd services, логи

⚠️ **Ключи не хардкодить в коде. Всё хранить в `.env`.**

---

# Подготовка сервера

```bash
apt update
apt install -y curl git build-essential python3 python3-venv nginx docker.io docker-compose-plugin
```

Проверь что есть:

```bash
node -v
npm -v
docker ps
systemctl status nginx
```

Составь карту того, что уже живёт на сервере:

```bash
systemctl list-units --type=service
docker ps
find /root -maxdepth 3 -type f -name "*.py"
find /opt -maxdepth 3 -type f -name "docker-compose.yml"
```

Это важно — потом сделаешь кастомный скилл `server-bots-ops`, который знает реальную карту твоих ботов.

---

# Установка Hermes

```bash
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | sh
source ~/.bashrc
hermes setup
```

Проверь что всё работает:

```bash
hermes doctor
```

Всё зелёное — готово. Красные строки почти всегда одна из трёх проблем:

1. **«Command not found: hermes»** — shell не подхватил PATH. Открой новый терминал или `source ~/.bashrc`
2. **«Provider error: invalid key»** — лишний пробел в ключе. Запусти `hermes model` заново
3. **Windows: «bad interpreter»** — нужен WSL2, не голый Windows

---

# Выбор модели (главная ошибка первой недели)

Hermes сильно делегирует модели. Маленькие модели (Gemma 2B, Llama 8B) не умеют надёжно вызывать инструменты — застревают в циклах, выдают мусор.

**Правило комьюнити: для реальной работы — frontier-модель.**

| Модель | Стоимость | Для чего |
| --- | --- | --- |
| Claude Sonnet / Opus | $$$ | Продакшн агентских процессов |
| [z.AI](http://z.AI) GLM-5 | $ | Лучшее соотношение цена/качество |
| MiniMax M2.7 | $$ | Хорошее соотношение цена/качество |
| DeepSeek | $ | Экономичные фоновые задачи |
| Nous Portal | фикс/мес | Одна подписка на всё — Claude, GPT, GLM, MiniMax |
| Ollama + Qwen 2.5 Coder | бесплатно | Офлайн-кодинг, приватные данные |

Локальная модель не подходит для многошаговых вызовов инструментов — будут циклы и таймауты.

---

# Прокси для LLM API

На российских VPS OpenAI, Anthropic, OpenRouter иногда работают нестабильно. Прокидываем все LLM-запросы через прокси. Рабочий вариант для РФ — покупал тут: [t.me/ModJus_bot?start=5732975798](http://t.me/ModJus_bot?start=5732975798)

Добавляешь в `.env` или systemd environment:

```bash
HTTP_PROXY=http://USER:PASS@HOST:PORT
HTTPS_PROXY=http://USER:PASS@HOST:PORT
ALL_PROXY=http://USER:PASS@HOST:PORT
```

Наша схема роутинга:

- Простые задачи → дешёвые модели
- Обычная работа → `z-ai/glm-5` через OpenRouter
- Сложный код, архитектура, анализ → Claude
- Медиа → [Kie.ai](http://Kie.ai)
- Фоновые массовые задачи → дешёвые модели

---

# Telegram-шлюз и запуск как сервис

```bash
hermes gateway setup
# вставить токен бота от @BotFather
# вставить числовой Telegram user ID (не @username — именно число из @userinfobot)

systemctl enable hermes-gateway.service
systemctl start hermes-gateway.service
```

⚠️ **Важно:** в allowlist нужен именно числовой user ID (типа `123456789`), не хэндл. Если указать хэндл — бот примет сообщения от любого, кто угадает твой username.

---

# Скиллы — как Hermes умнеет

После каждых ~5 вызовов инструментов Hermes делает паузу и спрашивает себя: что сработало, есть ли здесь переиспользуемый паттерн? Если да — пишет `~/.hermes/skills/<name>/SKILL.md` и подтягивает его в следующий раз.

**Первый день**: папка скиллов пустая. **30-й день**: 20+ скиллов, которые знают твой сервер, твои боты и твои предпочтения.

Скиллы — обычный markdown. Читаются, редактируются, удаляются вручную.

## Скиллы для установки в первый день

```bash
hermes skills install duckduckgo-search    # поиск
hermes skills install scrapling            # веб-скрапинг
hermes skills install agentmail           # почта
hermes skills install qdrant-vector-search # база знаний
hermes skills install security-audit       # аудит репо перед деплоем
```

## Кастомные скиллы (добавляешь сам)

- `server-bots-ops` — знает расположение всех твоих ботов на сервере
- `email-ops` — правила работы с почтой (какой аккаунт, когда показывать черновик)
- `openrouter-subtask-router` — экономный роутинг подзадач по моделям
- `kie-llm-router` — медиа и [Kie.ai](http://Kie.ai)

---

# Подключение почты (Gmail через Himalaya)

```bash
curl -sSL https://raw.githubusercontent.com/soywod/himalaya/master/install.sh | bash
himalaya account configure
```

Для Gmail нужен app password, не обычный пароль.

Наша логика:

- Hermes видит несколько Gmail-аккаунтов
- Перед отправкой спрашивает, с какого аккаунта
- Сначала показывает черновик
- Отправляет только после подтверждения

Пример запроса:

```
Напиши письмо клиенту с phuketstaypro@gmail.com:
извинись за задержку, скажи что подборку вилл отправим сегодня до 18:00.
Сначала покажи черновик.
```

---

# Контроль-панель Mission Control

Стандартный Hermes Web UI видит сам Hermes, но не знает твоих конкретных ботов и бизнес-процессов. Мы сделали отдельную панель.

Отвечает на три вопроса:

1. Что у меня запущено?
2. Работают ли боты прямо сейчас?
3. Что сломалось и сколько это стоит?

Панель показывает: Hermes service, Telegram-боты, Docker-контейнеры, skills, логи, file explorer, incidents/risk.

Доступ закрыт через Nginx Basic Auth.

```
Browser
  ↓
Nginx :8090 + password
  ↓
Node backend 127.0.0.1:8788
  ↓
systemd / docker / logs / ~/.hermes / bot folders
```

---

# Примеры задач

**Операционные:**

```
Проверь, какие боты сейчас работают.
```

```
Зайди в папку video saver bot, проверь логи worker и найди причину ошибок.
```

```
Добавь healthcheck в docker-compose и перезапусти только нужный контейнер.
```

**Автоматизация:**

```
Каждое утро в 8:00 собирай топ-10 постов Hacker News и отправляй в Telegram.
```

```
Если video bot упал — сразу напиши мне в Telegram и покажи последние 100 строк логов.
```

**Продажи и контент:**

```
Проверь входящие письма, найди потенциальных клиентов и подготовь ответы.
```

```
Проанализируй сайт конкурента, собери офферы и предложи как улучшить мой.
```

---

# Безопасность

- Ключи только в `.env` — никогда не хардкодить в коде
- Панель закрыть паролем
- Не открывать Hermes API наружу без авторизации
- File browser — только по нужным папкам
- Запретить удаление файлов из панели
- Подтверждение перед отправкой писем
- Подтверждение перед `rm`, `docker compose down`, изменением systemd, массовыми рассылками

Включи политики подтверждений (по умолчанию выключены):

```bash
hermes
> включи политику подтверждения для деструктивных операций
```

Каждая сессия пишется в `~/.hermes/sessions/` — большинство операций обратимо.

---

# Итоговая схема

```
Timeweb VPS
├── Hermes Agent
├── OpenRouter / Claude / Kie.ai через proxy
├── Telegram gateway
├── custom skills (server-bots-ops, email-ops, kie-router)
├── Gmail через Himalaya
├── Telegram/Docker боты
└── Mission Control панель (Nginx :8090)
```

Это уже не «чат с нейронкой». Это серверный оператор: видит инфраструктуру, пишет код, проверяет ботов, готовит письма, запускает cron, собирает данные — и становится умнее с каждой неделей.

---

# FAQ

**Hermes бесплатный?**

Сам агент — да, MIT-лицензия. Платишь только за API модели. С Ollama — вообще $0. С Claude/GPT — легко $100+/мес при высокой нагрузке.

**Нужен ли GPU?**

Нет, если используешь API-провайдера. GPU нужен только для локальной модели.

**Hermes vs Claude Code — нужно выбирать?**

Нет. Claude Code — для кодинга в репо. Hermes — для всего вне репо. Они дополняют друг друга.

**Мои данные куда-то отправляются?**

Только провайдеру модели, которого ты настроил. У Hermes нет телеметрии. Память, скиллы и логи — на твоём диске.

**Как обновить?**

`hermes update` — обновляет сам себя, бэкапит конфиг, применяет новую версию.

---

# Полезные ссылки

- Репозиторий: [https://github.com/NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)
- Документация: [https://hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com)
- Hub скиллов: `hermes skills browse`
- Nous Portal (всё в одной подписке): [https://nous.ai](https://nous.ai)

---

# Об авторе

Гайд подготовлен **Хамаевым Александром (Buddah AI)** — AI-консультантом, основателем **OM AI Digital Studio**.

- 🌐 Сайт: [aibuddah.ru](http://aibuddah.ru)
- 📲 Telegram-канал: [t.me/buddah_ai](http://t.me/buddah_ai)
- 🔐 Приватное AI-комьюнити AIBase — разборы инструментов, автоматизация под бизнес, закрытые гайды → @ai_basebot