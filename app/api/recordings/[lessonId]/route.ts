import { getSupabaseServiceConfig } from '@/lib/auth/service-role';
import { getPreviewRecording, getStudentMedia } from '@/lib/learning/service';
import { recordingBucket, recordingVersion } from '@/lib/learning/recording';

const cacheControl = 'private, no-store';
type Context = { params: Promise<{ lessonId: string }> };

async function streamRecording(request: Request, { params }: Context) {
  const { lessonId } = await params;
  const { searchParams } = new URL(request.url);
  try {
    let path: string | null;
    if (searchParams.get('mode') === 'preview') {
      path = (await getPreviewRecording({ lessonId }))?.path ?? null;
    } else {
      const lesson = await getStudentMedia(lessonId);
      const version = lesson && recordingVersion(lesson.course_id, lesson.recording_path);
      const requestedVersion = searchParams.get('recordingId');
      path = lesson && version && (!requestedVersion || version === requestedVersion) ? lesson.recording_path : null;
    }
    if (!path) return new Response(null, { status: 404, headers: { 'Cache-Control': cacheControl } });
    const storage = getSupabaseServiceConfig();
    if (!storage) return new Response(null, { status: 503, headers: { 'Cache-Control': cacheControl } });

    const headers = new Headers({ apikey: storage.key, Authorization: `Bearer ${storage.key}` });
    const range = request.headers.get('range');
    if (range) headers.set('Range', range);
    const objectPath = path.split('/').map(encodeURIComponent).join('/');
    const upstream = await fetch(`${storage.url.replace(/\/$/, '')}/storage/v1/object/authenticated/${recordingBucket}/${objectPath}`, {
      method: request.method,
      headers,
      signal: request.signal,
      cache: 'no-store',
      redirect: 'error',
    });

    const responseHeaders = new Headers({ 'Cache-Control': cacheControl, 'X-Content-Type-Options': 'nosniff' });
    for (const name of ['Accept-Ranges', 'Content-Range']) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    if (!upstream.ok) {
      await upstream.body?.cancel();
      const status = upstream.status === 416 ? 416 : upstream.status === 404 ? 404 : 502;
      return new Response(null, { status, headers: responseHeaders });
    }
    responseHeaders.set('Content-Type', 'video/mp4');
    const length = upstream.headers.get('Content-Length');
    if (length) responseHeaders.set('Content-Length', length);
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': cacheControl } });
  }
}

export const GET = streamRecording;
export const HEAD = streamRecording;
