'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Нужен ли опыт программирования для прохождения курса?',
    answer: 'Нет, курс разработан так, чтобы освоить материал мог человек без глубоких технических знаний. AI-инструменты делают всю сложную работу за вас — вы учитесь правильно ими управлять.',
  },
  {
    question: 'На какой срок я получаю доступ к материалам?',
    answer: 'Пожизненный доступ ко всем материалам, включая будущие обновления. Оплатили один раз — курс ваш навсегда.',
  },
  {
    question: 'Есть ли гарантия возврата?',
    answer: 'Да, мы предоставляем 14-дневную гарантию возврата. Если курс вам не подошёл, напишите нам и мы вернём деньги без лишних вопросов.',
  },
  {
    question: 'Какие инструменты понадобятся для обучения?',
    answer: 'Доступ к современным AI-сервисам (Claude, ChatGPT), учётная запись GitHub, базовые программы для разработки. Полный список инструментов разберём на первом модуле.',
  },
  {
    question: 'Получу ли я сертификат после завершения?',
    answer: 'Да, после успешного прохождения всех модулей и финального проекта вы получите сертификат Eurasia Technology, который можно добавить в портфолио.',
  },
  {
    question: 'Как проходит поддержка?',
    answer: 'Для студентов открыт чат поддержки, где можно задавать вопросы и получать помощь от команды курса и других участников.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Частые </span>
            <span className="gold-text font-display">Вопросы</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Всё, что нужно знать о курсе Vibe Coding.
          </p>
          <div className="section-divider mt-8" />
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="glass-card rounded-xl px-6 border-none"
            >
              <AccordionTrigger className="text-left text-white hover:text-gold-500 hover:no-underline py-6">
                <span className="pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
