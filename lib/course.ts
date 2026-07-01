import { promises as fs } from 'fs';
import path from 'path';
import slugify from 'slugify';

export interface CourseLesson {
  id: string;
  slug: string;
  title: string;
  order: number;
  moduleId: string;
  moduleSlug: string;
  moduleTitle: string;
  relativePath: string;
  href: string;
}

export interface CourseModule {
  id: string;
  slug: string;
  number: number;
  title: string;
  description: string;
  isLocked: boolean;
  lessons: CourseLesson[];
}

export interface CourseLessonPageData {
  module: CourseModule;
  lesson: CourseLesson;
  markdown: string;
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
}

const COURSE_ROOT = path.join(process.cwd(), 'course');

const moduleDescriptions: Record<number, string> = {
  1: 'Фундамент курса: мышление, принципы и рабочая система взаимодействия с AI.',
  2: 'Переход от идеи к интерфейсу: визуал, дизайн-логика и сборка первых экранов.',
  3: 'Практика работы с AI-агентами в коде, локальной средой и проектным флоу.',
  4: 'Деплой, домены, переменные окружения и публикация проекта.',
  5: 'Supabase, SQL, авторизация, storage и базовая backend-логика.',
  6: 'API, webhooks, Telegram-боты и автоматизация рабочих сценариев.',
  7: 'Монетизация, платежи, юридические страницы и подготовка к запуску.',
};

function toSlug(value: string) {
  return slugify(value, { lower: true, strict: true, locale: 'ru' });
}

function extractModuleNumber(name: string) {
  const match = name.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function extractHeading(markdown: string) {
  const headingMatch = markdown.match(/^#\s+(.+)$/m);
  return headingMatch?.[1]?.replace(/[*_`>#]/g, '').trim() || null;
}

function prettifyFileName(fileName: string) {
  return fileName
    .replace(/\.md$/i, '')
    .replace(/^\d+[-.\s]*/u, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

function sortLessonFiles(a: string, b: string) {
  const aMatch = a.match(/^(\d+)/);
  const bMatch = b.match(/^(\d+)/);

  if (aMatch && bMatch) {
    return Number(aMatch[1]) - Number(bMatch[1]);
  }

  if (aMatch) return -1;
  if (bMatch) return 1;

  if (a === 'markdown.md') return -1;
  if (b === 'markdown.md') return 1;

  return a.localeCompare(b, 'ru');
}

async function getModuleDirectories() {
  const entries = await fs.readdir(COURSE_ROOT, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isDirectory() && /^модуль\s+\d+/i.test(entry.name))
    .sort((a, b) => extractModuleNumber(a.name) - extractModuleNumber(b.name));
}

async function getLessonFiles(moduleDir: string) {
  const entries = await fs.readdir(moduleDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md'))
    .map((entry) => entry.name)
    .filter((fileName) => fileName.toLowerCase() !== 'materials.md')
    .sort(sortLessonFiles);
}

export async function getCourseModules() {
  const moduleDirectories = await getModuleDirectories();

  return Promise.all(
    moduleDirectories.map(async (directory, index) => {
      const moduleNumber = extractModuleNumber(directory.name);
      const moduleId = String(moduleNumber);
      const moduleSlug = toSlug(directory.name);
      const modulePath = path.join(COURSE_ROOT, directory.name);
      const lessonFiles = await getLessonFiles(modulePath);

      const lessons = await Promise.all(
        lessonFiles.map(async (fileName, lessonIndex) => {
          const absolutePath = path.join(modulePath, fileName);
          const markdown = await fs.readFile(absolutePath, 'utf8');
          const heading = extractHeading(markdown);
          const lessonSlug = toSlug(fileName.replace(/\.md$/i, ''));
          const relativePath = path.relative(COURSE_ROOT, absolutePath).replace(/\\/g, '/');

          return {
            id: `${moduleId}-${lessonSlug}`,
            slug: lessonSlug,
            title: heading || prettifyFileName(fileName),
            order: lessonIndex + 1,
            moduleId,
            moduleSlug,
            moduleTitle: '',
            relativePath,
            href: `/dashboard/module/${moduleSlug}/lesson/${lessonSlug}`,
          } satisfies CourseLesson;
        })
      );

      const moduleTitle = lessons.find((lesson) => lesson.slug === 'markdown')?.title || `Модуль ${moduleNumber}`;

      return {
        id: moduleId,
        slug: moduleSlug,
        number: moduleNumber || index + 1,
        title: moduleTitle,
        description: moduleDescriptions[moduleNumber] || 'Материалы модуля курса.',
        isLocked: index > 2,
        lessons: lessons.map((lesson) => ({ ...lesson, moduleTitle })),
      } satisfies CourseModule;
    })
  );
}

export async function getModuleBySlug(moduleSlug: string) {
  const modules = await getCourseModules();
  return modules.find((moduleItem) => moduleItem.slug === moduleSlug) || null;
}

export async function getLessonPageData(moduleSlug: string, lessonSlug: string): Promise<CourseLessonPageData | null> {
  const moduleItem = await getModuleBySlug(moduleSlug);

  if (!moduleItem) {
    return null;
  }

  const lessonIndex = moduleItem.lessons.findIndex((lessonItem) => lessonItem.slug === lessonSlug);

  if (lessonIndex === -1) {
    return null;
  }

  const lesson = moduleItem.lessons[lessonIndex];
  const absolutePath = path.join(COURSE_ROOT, lesson.relativePath);
  const markdown = await fs.readFile(absolutePath, 'utf8');

  return {
    module: moduleItem,
    lesson,
    markdown,
    previousLesson: moduleItem.lessons[lessonIndex - 1] || null,
    nextLesson: moduleItem.lessons[lessonIndex + 1] || null,
  };
}

export function resolveCourseAssetPath(relativeAssetPath: string) {
  const absolutePath = path.resolve(COURSE_ROOT, relativeAssetPath);

  if (!absolutePath.startsWith(COURSE_ROOT)) {
    throw new Error('Invalid course asset path');
  }

  return absolutePath;
}
