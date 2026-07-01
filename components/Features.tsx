'use client';

import { Brain, Users, Award, Clock, Laptop, BadgeCheck } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-первый подход',
    description: 'Научитесь думать как AI-разработчик и правильно формулировать промпты.',
  },
  {
    icon: Users,
    title: 'Чат поддержки',
    description: 'Доступ к закрытому сообществу и помощь на каждом этапе обучения.',
  },
  {
    icon: Award,
    title: 'Реальные проекты',
    description: 'Создайте полноценное приложение от идеи до монетизации.',
  },
  {
    icon: Clock,
    title: 'Удобный график',
    description: 'Учитесь в своём темпе с пожизненным доступом к материалам.',
  },
  {
    icon: Laptop,
    title: 'Современные инструменты',
    description: 'Claude Code, Codex, Bolt, Vercel, Telegram Bot API, базы данных.',
  },
  {
    icon: BadgeCheck,
    title: 'Сертификат',
    description: 'Получите сертификат Eurasia Technology после завершения курса.',
  },
];

export function Features() {
  return (
    <section id="program" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Почему </span>
            <span className="gold-text font-display">Vibe Coding</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Система для тех, кто хочет создавать цифровые продукты с помощью AI без глубокого погружения в программирование.
          </p>
          <div className="section-divider mt-8" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card rounded-xl p-6 card-hover animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
