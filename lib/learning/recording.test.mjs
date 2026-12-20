import assert from 'node:assert/strict';
import { test } from 'node:test';
import { recordingVersion } from './recording.ts';

const courseId = '10000000-0000-4000-8000-000000000001';
const otherCourseId = '10000000-0000-4000-8000-000000000002';
const version = '20000000-0000-4000-8000-000000000001';

test('extracts a recording version only from a private MP4 path within the course', () => {
  assert.equal(recordingVersion(courseId, `${courseId}/${version}.mp4`), version);
  for (const path of [
    null,
    `${otherCourseId}/${version}.mp4`,
    `${courseId}/${otherCourseId}/${version}.mp4`,
    `${courseId}/../${version}.mp4`,
    `${courseId}/${version}.webm`,
    `https://example.test/${courseId}/${version}.mp4`,
  ]) {
    assert.equal(recordingVersion(courseId, path), null);
  }
});
