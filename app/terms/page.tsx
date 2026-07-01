import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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

        <h1 className="text-3xl font-bold text-white mb-4">Оферта</h1>
        <div className="prose prose-invert max-w-none">
          <p>
            Это временная страница-заглушка для MVP. На данном этапе проект демонстрирует структуру образовательной
            платформы и навигацию по урокам без подключения платежей и юридических сценариев.
          </p>
          <p>
            Когда мы перейдём к следующему этапу разработки, сюда можно будет добавить полноценную оферту и условия
            использования платформы.
          </p>
        </div>
      </div>
    </div>
  );
}
