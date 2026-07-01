import { promises as fs } from 'fs';
import path from 'path';

export interface CourseMaterialLink {
  label: string;
  url: string;
}

export interface CourseImageAsset {
  name: string;
  relativePath: string;
  url: string;
}

export interface CourseLesson {
  id: string;
  slug: string;
  title: string;
  order: number;
  fileName: string;
  moduleId: string;
  moduleSlug: string;
  moduleTitle: string;
  relativePath: string;
  href: string;
}

export interface CourseModuleMaterials {
  title: string;
  fileName: string;
  relativePath: string;
  markdown: string;
  links: CourseMaterialLink[];
}

export interface CourseModule {
  id: string;
  slug: string;
  dirName: string;
  number: number;
  title: string;
  description: string;
  defaultOpen: boolean;
  lessons: CourseLesson[];
  materials: CourseModuleMaterials | null;
  images: CourseImageAsset[];
  markdownFiles: string[];
  href: string;
}

export interface CourseLessonPageData {
  module: CourseModule;
  lesson: CourseLesson;
  markdown: string;
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
}

const COURSE_ROOT = path.join(process.cwd(), 'course');
const MODULE_DIR_PATTERN = /^модуль\s+\d+$/i;
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif']);

const moduleDescriptions: Record<number, string> = {
  1: 'Введение в вайб-кодинг, базовые принципы работы с AI и стартовый инженерный подход.',
  2: 'Переход от идеи к интерфейсу: визуальный язык, референсы и первые экранные решения.',
  3: 'Локальная среда, Claude Code, git-процесс и рабочий цикл разработки с AI-агентами.',
  4: 'Деплой, домены, переменные окружения и публикация проекта без лишней магии.',
  5: 'Supabase, SQL, storage и базовая серверная логика для реальных приложений.',
  6: 'API, webhooks, Telegram-боты и автоматизация рабочих сценариев.',
  7: 'Монетизация, платежи, юридические страницы и подготовка проекта к запуску.',
};

function sanitizeSlugPart(value: string) {
  return value
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function moduleSlugFromName(dirName: string) {
  return sanitizeSlugPart(dirName);
}

function lessonSlugFromTitle(title: string, fallbackFileName: string) {
  const normalized = sanitizeSlugPart(title.replace(/^\d+[\s.)-]*/u, ''));
  return normalized || sanitizeSlugPart(fallbackFileName.replace(/\.md$/i, ''));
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
  if (a === 'markdown.md') return -1;
  if (b === 'markdown.md') return 1;

  const aMatch = a.match(/^(\d+)/);
  const bMatch = b.match(/^(\d+)/);

  if (aMatch && bMatch) {
    return Number(aMatch[1]) - Number(bMatch[1]);
  }

  if (aMatch) return -1;
  if (bMatch) return 1;

  return a.localeCompare(b, 'ru');
}

function extractMarkdownLinks(markdown: string) {
  const matches = markdown.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g);

  return Array.from(matches, ([, label, url]) => ({
    label: label.trim(),
    url: url.trim(),
  }));
}

async function readUtf8(filePath: string) {
  return fs.readFile(filePath, 'utf8');
}

async function getModuleDirectories() {
  const entries = await fs.readdir(COURSE_ROOT, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isDirectory() && MODULE_DIR_PATTERN.test(entry.name))
    .sort((a, b) => extractModuleNumber(a.name) - extractModuleNumber(b.name));
}

async function getModuleLessonFiles(moduleDir: string) {
  const entries = await fs.readdir(moduleDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md'))
    .map((entry) => entry.name)
    .filter((fileName) => fileName.toLowerCase() !== 'materials.md')
    .sort(sortLessonFiles);
}

async function getModuleImages(moduleDirName: string) {
  const moduleDir = path.join(COURSE_ROOT, moduleDirName);
  const imagesDir = path.join(moduleDir, 'images');

  try {
    const entries = await fs.readdir(imagesDir, { withFileTypes: true });

    return entries
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'))
      .map((entry) => {
        const relativePath = path.posix.join(moduleDirName, 'images', entry.name);

        return {
          name: entry.name,
          relativePath,
          url: `/api/course-asset?path=${encodeURIComponent(relativePath)}`,
        } satisfies CourseImageAsset;
      });
  } catch {
    return [];
  }
}

async function getModuleMaterials(moduleDirName: string) {
  const absolutePath = path.join(COURSE_ROOT, moduleDirName, 'materials.md');

  try {
    const markdown = await readUtf8(absolutePath);
    const title = extractHeading(markdown) || 'Материалы';
    const relativePath = path.posix.join(moduleDirName, 'materials.md');

    return {
      title,
      fileName: 'materials.md',
      relativePath,
      markdown,
      links: extractMarkdownLinks(markdown),
    } satisfies CourseModuleMaterials;
  } catch {
    return null;
  }
}

export async function getCourseModules() {
  const moduleDirectories = await getModuleDirectories();

  return Promise.all(
    moduleDirectories.map(async (directory, index) => {
      const moduleNumber = extractModuleNumber(directory.name);
      const moduleId = String(moduleNumber);
      const moduleSlug = moduleSlugFromName(directory.name);
      const modulePath = path.join(COURSE_ROOT, directory.name);
      const lessonFiles = await getModuleLessonFiles(modulePath);
      const materials = await getModuleMaterials(directory.name);
      const images = await getModuleImages(directory.name);

      const lessons = await Promise.all(
        lessonFiles.map(async (fileName, lessonIndex) => {
          const absolutePath = path.join(modulePath, fileName);
          const markdown = await readUtf8(absolutePath);
          const heading = extractHeading(markdown);
          const title = heading || prettifyFileName(fileName);
          const lessonSlug = lessonSlugFromTitle(title, fileName);
          const relativePath = path.posix.join(directory.name, fileName);

          return {
            id: `${moduleId}-${lessonSlug}`,
            slug: lessonSlug,
            title,
            order: lessonIndex + 1,
            fileName,
            moduleId,
            moduleSlug,
            moduleTitle: '',
            relativePath,
            href: `/modules/${moduleSlug}/${lessonSlug}`,
          } satisfies CourseLesson;
        })
      );

      const moduleTitle = lessons.find((lesson) => lesson.fileName === 'markdown.md')?.title || `Модуль ${moduleNumber}`;

      return {
        id: moduleId,
        slug: moduleSlug,
        dirName: directory.name,
        number: moduleNumber || index + 1,
        title: moduleTitle,
        description: moduleDescriptions[moduleNumber] || 'Материалы модуля курса.',
        defaultOpen: moduleNumber === 1 || moduleNumber === 2,
        lessons: lessons.map((lesson) => ({ ...lesson, moduleTitle })),
        materials,
        images,
        markdownFiles: [...lessonFiles, 'materials.md'].filter((fileName, fileIndex, array) => array.indexOf(fileName) === fileIndex),
        href: `/modules/${moduleSlug}`,
      } satisfies CourseModule;
    })
  );
}

export async function getModuleBySlug(moduleSlug: string) {
  const modules = await getCourseModules();
  const normalizedSlug = decodeSlug(moduleSlug);
  return modules.find((moduleItem) => moduleItem.slug === normalizedSlug) || null;
}

export async function getLessonPageData(moduleSlug: string, lessonSlug: string): Promise<CourseLessonPageData | null> {
  const moduleItem = await getModuleBySlug(moduleSlug);

  if (!moduleItem) {
    return null;
  }

  const normalizedLessonSlug = decodeSlug(lessonSlug);
  const lessonIndex = moduleItem.lessons.findIndex((lessonItem) => lessonItem.slug === normalizedLessonSlug);

  if (lessonIndex === -1) {
    return null;
  }

  const lesson = moduleItem.lessons[lessonIndex];
  const absolutePath = path.join(COURSE_ROOT, lesson.relativePath);
  const markdown = await readUtf8(absolutePath);

  return {
    module: moduleItem,
    lesson,
    markdown,
    previousLesson: moduleItem.lessons[lessonIndex - 1] || null,
    nextLesson: moduleItem.lessons[lessonIndex + 1] || null,
  };
}

export async function getCourseStructure() {
  const modules = await getCourseModules();
  const allLessonIds = modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id));

  return {
    modules,
    allLessonIds,
    firstModule: modules[0] || null,
    firstLesson: modules[0]?.lessons[0] || null,
  };
}

export function resolveCourseAssetPath(relativeAssetPath: string) {
  const absolutePath = path.resolve(COURSE_ROOT, relativeAssetPath);

  if (!absolutePath.startsWith(COURSE_ROOT)) {
    throw new Error('Invalid course asset path');
  }

  return absolutePath;
}
