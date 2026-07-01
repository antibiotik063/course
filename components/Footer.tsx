import Link from 'next/link';
import { Crown } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-semibold">
                <span className="text-white">Eurasia</span>{' '}
                <span className="gold-text">Technology</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Премиум-курс по AI-разработке для тех, кто хочет создавать продукты без глубоких технических знаний.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Курс</h4>
            <ul className="space-y-3">
              <li><Link href="#modules" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Программа</Link></li>
              <li><Link href="#pricing" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Стоимость</Link></li>
              <li><Link href="#faq" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Аккаунт</h4>
            <ul className="space-y-3">
              <li><Link href="/auth/login" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Войти</Link></li>
              <li><Link href="/auth/register" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Регистрация</Link></li>
              <li><Link href="/dashboard" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Личный кабинет</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Правовая информация</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Политика конфиденциальности</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Оферта</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Eurasia Technology. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">Telegram</a>
            <a href="#" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">YouTube</a>
            <a href="#" className="text-muted-foreground hover:text-gold-500 text-sm transition-colors">ВКонтакте</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
