# Авторизация в Supabase — Email, Google, Magic Link

## Email/пароль, Google OAuth, магические ссылки

> 💡 **Зачем авторизация?** Если на сайте будут пользователи (клиенты, подписчики, ученики), им нужна возможность зарегистрироваться и войти. Supabase даёт это из коробки.
> 

---

## Вариант 1: Email + пароль (самый простой)

Работает по умолчанию, ничего настраивать не нужно.

Попросите Claude Code:

```
Добавь авторизацию через Supabase Auth.
Создай страницы: /login (вход), /register (регистрация).
Поля: email, пароль.
После входа — редирект на /dashboard.
Неавторизованных не пускать на /dashboard.
```

Supabase сам отправляет письмо с подтверждением (можно отключить в Authentication → Settings).

---

## Вариант 2: Вход через Google (кнопка «Войти через Google»)

### Настройка в Supabase:

1. Authentication → Providers → **Google** → Enable
2. Нужны **Client ID** и **Client Secret** от Google

### Получение ключей Google:

1. Откройте [**console.cloud.google.com**](http://console.cloud.google.com)
2. Создайте проект (или выберите существующий)
3. APIs & Services → Credentials → Create Credentials → **OAuth 2.0 Client ID**
4. Application type: **Web application**
5. Authorized redirect URIs: добавьте `https://xxxxx.supabase.co/auth/v1/callback` (замените xxxxx на ваш Project ID)
6. Скопируйте **Client ID** и **Client Secret**
7. Вставьте в Supabase → Authentication → Providers → Google

Попросите Claude Code: *«Добавь кнопку Войти через Google на страницу входа.»*

---

## Вариант 3: Магические ссылки (вход без пароля)

Пользователь вводит email → получает письмо со ссылкой → кликает → вошёл. Никаких паролей.

Работает из коробки. Попросите Claude Code:

```
Добавь вход через magic link.
Пользователь вводит email → получает ссылку на почту →
кликает → вошёл на /dashboard.
```

> 💡 **Когда использовать:** magic link хорош для SaaS, подписок, закрытых разделов. Пользователю не нужно придумывать пароль — меньше трения при регистрации.
> 

---

## Какой вариант выбрать

| Сценарий | Лучший вариант |
| --- | --- |
| Массовый продукт, удобство | Google OAuth |
| Максимум вариантов | Все три вместе |

Можно комбинировать: email + пароль и кнопка Google на одной странице.

---

*Гайд подготовлен Александром Хамаевым (Buddah AI) — Vibe Coding Поток, Модуль 05*