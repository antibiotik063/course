'use client';

import { Button } from '@/components/ui/button';
import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

const features = [
  'Доступ к 7 модулям курса',
  '50+ видеоуроков и материалов',
  'Практические задания',
  'Сертификат по окончании',
  'Пожизненный доступ',
  'Чат поддержки выпускников',
  'Помощь в трудных моментах',
  'Примеры кода и шаблоны',
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 via-transparent to-transparent" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Стоимость </span>
            <span className="gold-text font-display">Обучения</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Разовый платёж за пожизненный доступ ко всем материалам курса.
          </p>
          <div className="section-divider mt-8" />
        </div>

        <div className="pricing-card featured gold-glow">
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient rounded-t-2xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-gold-500" />
              <span className="text-sm font-medium text-gold-500 uppercase tracking-wider">Полный курс</span>
              <Sparkles className="w-5 h-5 text-gold-500" />
            </div>

            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-muted-foreground line-through text-2xl">49 900 ₽</span>
                <span className="px-2 py-1 rounded-full bg-gold-500/20 text-gold-500 text-sm font-medium border border-gold-500/30">
                  Скидка 40%
                </span>
              </div>
              <div className="text-5xl sm:text-6xl font-bold gold-text mb-2">29 900 ₽</div>
              <p className="text-muted-foreground text-sm">Разовый платёж, пожизненный доступ</p>
            </div>

            <ul className="space-y-3 mb-8">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-gold-500" />
                  </div>
                  <span className="text-white">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/auth/register" className="block">
              <Button className="w-full btn-primary h-14 text-lg rounded-xl group">
                <span className="relative z-10 flex items-center justify-center gap-2 w-full">
                  Записаться на курс
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </span>
              </Button>
            </Link>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Гарантия возврата денег в течение 14 дней без вопросов.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
