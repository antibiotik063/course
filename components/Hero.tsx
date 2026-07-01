'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[128px] animate-pulse delay-1000" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/5 mb-8 animate-fade-up">
          <Sparkles className="w-4 h-4 text-gold-500" />
          <span className="text-sm text-gold-500 font-medium">Практическая система создания AI-продуктов</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-fade-up animate-delay-100">
          <span className="text-white">Создавайте AI-продукты</span>
          <br />
          <span className="text-white">без классического программирования</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animate-delay-200">
          Практическая система, которая проведёт от идеи до запуска собственного цифрового продукта с помощью современных AI-инструментов.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animate-delay-300">
          <Link href="/auth/register">
            <Button size="lg" className="btn-primary rounded-full px-8 h-14 text-lg group">
              <span className="relative z-10 flex items-center gap-2">
                Начать обучение
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </Link>
          <Link href="#program">
            <Button
              size="lg"
              variant="outline"
              className="btn-outline-gold rounded-full px-8 h-14 text-lg group"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Смотреть программу
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-up animate-delay-400">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold gold-text">7</div>
            <div className="text-sm text-muted-foreground mt-1">Модулей</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold gold-text">50+</div>
            <div className="text-sm text-muted-foreground mt-1">Уроков</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold gold-text">чат</div>
            <div className="text-sm text-muted-foreground mt-1">Поддержка</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold-500/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-gold-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
