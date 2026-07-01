import { promises as fs } from 'fs';
import { NextRequest, NextResponse } from 'next/server';
import { resolveCourseAssetPath } from '@/lib/course';

const contentTypes: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

export async function GET(request: NextRequest) {
  const relativePath = request.nextUrl.searchParams.get('path');

  if (!relativePath) {
    return new NextResponse('Missing asset path', { status: 400 });
  }

  try {
    const absolutePath = resolveCourseAssetPath(relativePath);
    const fileBuffer = await fs.readFile(absolutePath);
    const extension = absolutePath.slice(absolutePath.lastIndexOf('.')).toLowerCase();
    const contentType = contentTypes[extension] || 'application/octet-stream';

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new NextResponse('Asset not found', { status: 404 });
  }
}
