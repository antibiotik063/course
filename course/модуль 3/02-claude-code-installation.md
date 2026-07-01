# 02. Установка и первый запуск агентной среды

## Шаг 1. Установите Node.js

Скачайте LTS-версию с [nodejs.org](https://nodejs.org/) и проверьте, что команды `node` и `npm` доступны в терминале.

![Загрузка Node.js](./images/02-nodejs-download.png)

## Шаг 2. Установите CLI

```bash
npm install -g @anthropic-ai/claude-code
```

![Установка CLI](./images/01-install-claude-code.png)

## Шаг 3. Запустите инструмент

```bash
claude
```

При первом запуске среда откроет авторизацию и попросит связать приложение с вашим аккаунтом.

![Первый запуск](./images/04-run-claude-code.png)

## Шаг 4. Откройте папку проекта

```bash
cd путь/к/проекту
claude
```

После этого можно давать задачи прямо внутри рабочей директории.

![Рабочая сессия](./images/05-terminal-session.png)
