-- Update module 5 title and description
UPDATE public.modules 
SET 
  title = 'Backend и базы данных',
  description = 'Базы данных, хранение данных, авторизация, таблицы, безопасность и подключение к проекту.'
WHERE order_index = 5;