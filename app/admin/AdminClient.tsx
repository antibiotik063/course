'use client';

import Link from 'next/link';
import { ExternalLink, Eye, FolderOpen, Lock, Unlock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseModule } from '@/lib/course';

interface AdminClientProps {
  modules: CourseModule[];
}

export function AdminClient({ modules }: AdminClientProps) {
  const allLessonIds = modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id));
  const defaultOpenModuleSlugs = modules.filter((moduleItem) => moduleItem.defaultOpen).map((moduleItem) => moduleItem.slug);
  const { hydrated, isModuleOpen, openModule, closeModule } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="glass-card rounded-3xl p-6 md:p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">Admin</p>
              <h1 className="text-3xl font-bold text-white mb-3">Управление доступом и материалами курса</h1>
              <p className="text-muted-foreground">
                Статусы модулей сохраняются локально через mock-доступ. Открывайте и закрывайте модули прямо отсюда.
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              Состояние localStorage: <span className="text-white">{hydrated ? 'готово' : 'загрузка'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {modules.map((moduleItem) => {
            const moduleIsOpen = isModuleOpen(moduleItem.slug);

            return (
              <section key={moduleItem.id} className="glass-card rounded-3xl p-6">
                <div className="flex flex-col xl:flex-row xl:items-start gap-6">
                  <div className="xl:w-72 shrink-0">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${moduleIsOpen ? 'gold-gradient' : 'bg-secondary border border-border'}`}>
                        {moduleIsOpen ? (
                          <Unlock className="w-6 h-6 text-black" />
                        ) : (
                          <Lock className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Модуль {moduleItem.number}</p>
                        <h2 className="text-xl font-semibold text-white">{moduleItem.title}</h2>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">Статус</span>
                        <span className={moduleIsOpen ? 'text-green-400' : 'text-muted-foreground'}>
                          {moduleIsOpen ? 'открыт' : 'закрыт'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">Уроков</span>
                        <span className="text-white">{moduleItem.lessons.length}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-muted-foreground">Markdown-файлов</span>
                        <span className="text-white">{moduleItem.markdownFiles.length}</span>
                      </div>
                    </div>

                    <div className="grid gap-3 mt-6">
                      <Button className="btn-primary" onClick={() => openModule(moduleItem.slug)}>
                        Открыть модуль
                      </Button>
                      <Button className="btn-outline-gold" onClick={() => closeModule(moduleItem.slug)}>
                        Закрыть модуль
                      </Button>
                      <Link href={moduleItem.href}>
                        <Button className="btn-outline-gold w-full">
                          <Eye className="w-4 h-4 mr-2" />
                          Открыть как ученик
                        </Button>
                      </Link>
                      <Link href={`${moduleItem.href}?view=materials`}>
                        <Button className="btn-outline-gold w-full">
                          <FolderOpen className="w-4 h-4 mr-2" />
                          Открыть материалы
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="flex-1 grid lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Все markdown-файлы</h3>
                      <div className="rounded-2xl border border-border/70 bg-secondary/20 p-4">
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {moduleItem.markdownFiles.map((fileName) => (
                            <li key={fileName} className="font-mono text-xs sm:text-sm">
                              {fileName}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <h3 className="text-lg font-semibold text-white mt-6 mb-3">materials.md</h3>
                      <div className="rounded-2xl border border-border/70 bg-secondary/20 p-4 text-sm text-muted-foreground">
                        {moduleItem.materials ? (
                          <>
                            <div className="font-mono text-white mb-2">{moduleItem.materials.fileName}</div>
                            <div>{moduleItem.materials.title}</div>
                          </>
                        ) : (
                          'Файл materials.md не найден'
                        )}
                      </div>

                      <h3 className="text-lg font-semibold text-white mt-6 mb-3">Полезные ссылки</h3>
                      <div className="rounded-2xl border border-border/70 bg-secondary/20 p-4">
                        {moduleItem.materials && moduleItem.materials.links.length > 0 ? (
                          <ul className="space-y-3 text-sm">
                            {moduleItem.materials.links.map((linkItem) => (
                              <li key={linkItem.url}>
                                <a
                                  href={linkItem.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400"
                                >
                                  {linkItem.label}
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-muted-foreground">Во внешних ссылках пока пусто.</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Список уроков</h3>
                      <div className="rounded-2xl border border-border/70 bg-secondary/20 p-4">
                        <ul className="space-y-3 text-sm">
                          {moduleItem.lessons.map((lesson) => (
                            <li key={lesson.id} className="flex items-center justify-between gap-3">
                              <div>
                                <div className="text-white">{lesson.title}</div>
                                <div className="text-xs text-muted-foreground font-mono">{lesson.fileName}</div>
                              </div>
                              <Link href={lesson.href} className="text-gold-500 hover:text-gold-400">
                                открыть
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <h3 className="text-lg font-semibold text-white mt-6 mb-3">Изображения модуля</h3>
                      <div className="rounded-2xl border border-border/70 bg-secondary/20 p-4">
                        {moduleItem.images.length > 0 ? (
                          <div className="grid sm:grid-cols-2 gap-4">
                            {moduleItem.images.map((image) => (
                              <div key={image.relativePath} className="rounded-xl border border-border/70 overflow-hidden bg-background/40">
                                <img src={image.url} alt={image.name} className="w-full h-32 object-cover" />
                                <div className="px-3 py-2 text-xs text-muted-foreground font-mono">{image.name}</div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">В папке `images/` изображения не найдены.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
