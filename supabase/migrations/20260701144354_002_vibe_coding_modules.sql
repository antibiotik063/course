-- Update modules with correct Vibe Coding course structure
INSERT INTO public.modules (title, description, order_index, is_open) VALUES
  ('Архитектура мышления и промпт-инжиниринг', 'Фундамент работы с AI, карта инструментов, структура промптов.', 1, true),
  ('Фронтенд: от идеи к интерфейсу', 'Lovable, MuleRun, первый экран проекта.', 2, true),
  ('AI-агенты в коде', 'Claude Code, Codex, Antigravity, GitHub, файлы-инструкции.', 3, false),
  ('Деплой и хостинг', 'Vercel, домены, деплой, автообновление.', 4, false),
  ('Backend: Supabase и базы данных', 'Supabase, таблицы, авторизация, хранение, RLS, SQL.', 5, false),
  ('Интеграции, боты и автоматизация', 'API, Webhooks, Telegram-боты, автоматизация.', 6, false),
  ('Монетизация и запуск', 'Приём оплат, Робокасса, Т-Банк, запуск, оферта, продажи.', 7, false)
ON CONFLICT DO NOTHING;