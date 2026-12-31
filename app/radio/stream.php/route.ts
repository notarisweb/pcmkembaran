import { NextRequest, NextResponse } from 'next/server';
import { currentRadio } from '@/lib/radio.server';

export const dynamic = 'force-dynamic';

// Legacy URL remains available for saved bookmarks. Never forward caller-supplied URLs
// or stream a remote file through the app server; /api/radio-stream supplies current metadata.
export async function GET(request: NextRequest) {
  const meta = await currentRadio();
  const headers = {'Cache-Control':'no-store, max-age=0'};
  if (!meta.active || !meta.audio_url) {
    return new NextResponse('Siaran audio tidak tersedia. Buka halaman /radio.', {status:503, headers});
  }
  const response = NextResponse.redirect(new URL(meta.audio_url, request.url), 307);
  response.headers.set('Cache-Control', headers['Cache-Control']);
  return response;
}
