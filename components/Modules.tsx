'use client';

import { Check, Lock, BookOpen, ArrowRight } from 'lucide-react';

const modules = [
  {
    number: 1,
    title: 'Архитектура мышления и промпт-инжиниринг',
    description: 'Фундамент работы с AI, карта инструментов, структура промптов.',
    lessons: 6,
    duration: '4 часа',
  },
  {
    number: 2,
    title: 'Фронтенд: от идеи к интерфейсу',
    description: 'Lovable, MuleRun, первый экран проекта.',
    lessons: 8,
    duration: '6 часов',
  },
  {
    number: 3,
    title: 'AI-агенты в коде',
    description: 'Claude Code, Codex, Antigravity, GitHub, файлы-инструкции.',
    lessons: 10,
    duration: '8 часов',
  },
  {
    number: 4,
    title: 'Деплой и хостинг',
    description: 'Vercel, домены, деплой, автообновление.',
    lessons: 6,
    duration: '4 часа',
  },
  {
    number: 5,
    title: 'Backend и базы данных',
    description: 'Базы данных, хранение данных, авторизация, таблицы, безопасность и подключение к проекту.',
    lessons: 10,
    duration: '8 часов',
  },
  {
    number: 6,
    title: 'Интеграции, боты и автоматизация',
    description: 'API, Webhooks, Telegram-боты, автоматизация.',
    lessons: 8,
    duration: '6 часов',
  },
  {
    number: 7,
    title: 'Монетизация и запуск',
    description: 'Приём оплат, Робокасса, Т-Банк, запуск, оферта, продажи.',
    lessons: 6,
    duration: '5 часов',
  },
];

const unlockedModules = 2;

export function Modules() {
  return (
    <section id="modules" className="relative py-24 sm:py-32 bg-gradient-to-b from-transparent via-card/50 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Программа </span>
            <span className="gold-text font-display">Курса</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            7 модулей, которые проведут вас от основ AI-разработки до запуска и монетизации проекта.
          </p>
          <div className="section-divider mt-8" />
        </div>

        <div className="grid gap-4">
          {modules.map((module, index) => {
            const isUnlocked = index < unlockedModules;
            const isCompleted = index < 1;

            return (
              <div
                key={module.number}
                className={`module-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                    isCompleted
                      ? 'bg-green-500/20 border border-green-500/30'
                      : isUnlocked
                        ? 'gold-gradient'
                        : 'bg-secondary border border-border'
                  }`}>
                    {isCompleted ? (
                      <Check className="w-6 h-6 text-green-500" />
                    ) : isUnlocked ? (
                      <span className="text-black font-bold text-lg">{String(module.number).padStart(2, '0')}</span>
                    ) : (
                      <Lock className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-white">{module.title}</h3>
                      {isCompleted && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-500 border border-green-500/30">
                          Пройден
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{module.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {module.lessons} уроков
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-4 h-4 flex items-center justify-center">◎</span>
                        {module.duration}
                      </span>
                    </div>
                  </div>

                  {isUnlocked && (
                    <button className="flex items-center gap-2 text-gold-500 hover:text-gold-400 transition-colors text-sm font-medium group">
                      {isCompleted ? 'Повторить' : 'Начать'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
