'use client';

import Link from 'next/link';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="glass-card rounded-3xl p-8 max-w-2xl text-center">
        <ShieldAlert className="w-12 h-12 text-gold-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-white mb-4">Админка будет на следующем этапе</h1>
        <p className="text-muted-foreground mb-6">
          Для текущего MVP мы сознательно не подключаем авторизацию, базу данных и административные инструменты. Эта страница оставлена как безопасная заглушка, чтобы маршруты проекта были целостными и сборка не зависела от Supabase.
        </p>
        <Link href="/dashboard">
          <Button className="btn-outline-gold">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Вернуться в кабинет
          </Button>
        </Link>
      </div>
    </div>
  );
}
