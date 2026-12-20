export const recordingBucket = 'lesson-videos';
export const recordingProvider = 'supabase_storage';

export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function recordingVersion(courseId: string, path: string | null) {
  if (!path?.startsWith(`${courseId}/`) || !path.endsWith('.mp4')) return null;
  const version = path.slice(courseId.length + 1, -4);
  return isUuid(version) ? version : null;
}
