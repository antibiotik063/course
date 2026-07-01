import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background px-6 py-16">
      <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 md:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          На главную
        </Link>

        <h1 className="text-3xl font-bold text-white mb-4">Политика конфиденциальности</h1>
        <div className="prose prose-invert max-w-none">
          <p>
            Это временная страница для MVP. Полноценные юридические документы и реальные условия обработки данных будут
            добавлены на следующем этапе, когда мы подключим авторизацию, платежи и боевую backend-инфраструктуру.
          </p>
          <p>
            Пока платформа использует только локальные mock-данные браузера для демонстрации пользовательского кабинета и
            прогресса курса.
          </p>
        </div>
      </div>
    </div>
  );
}
