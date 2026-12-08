import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseVideoUrl, formatDuration } from '../src/lib/video.ts';

test('parses the usual YouTube forms', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtube.com/watch?v=dQw4w9WgXcQ&t=30s',
    'https://youtu.be/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/shorts/dQw4w9WgXcQ',
    'https://m.youtube.com/watch?v=dQw4w9WgXcQ',
  ]) {
    const v = parseVideoUrl(url);
    assert.ok(v, `should parse ${url}`);
    assert.equal(v.provider, 'youtube');
    assert.equal(v.id, 'dQw4w9WgXcQ');
  }
});

test('YouTube embeds use the no-cookie domain', () => {
  const v = parseVideoUrl('https://youtu.be/dQw4w9WgXcQ');
  assert.ok(v!.embedUrl.startsWith('https://www.youtube-nocookie.com/'), v!.embedUrl);
});

test('parses Vimeo', () => {
  for (const url of ['https://vimeo.com/123456789', 'https://player.vimeo.com/video/123456789']) {
    const v = parseVideoUrl(url);
    assert.ok(v);
    assert.equal(v.provider, 'vimeo');
    assert.equal(v.id, '123456789');
  }
});

test('Vimeo embeds ask for do-not-track', () => {
  assert.ok(parseVideoUrl('https://vimeo.com/123456789')!.embedUrl.includes('dnt=1'));
});

test('rejects anything that is not a recognised provider and id', () => {
  for (const bad of [
    null, undefined, '', '   ', 'not a url',
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'https://evil.example/embed/abc',
    'https://www.youtube.com/watch?v=tooshort',
    'https://www.youtube.com/watch?v=way_too_long_to_be_an_id',
    'https://vimeo.com/abcdef',
    'https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
  ]) {
    assert.equal(parseVideoUrl(bad as string), null, `should reject ${String(bad)}`);
  }
});

test('a lookalike host is not treated as YouTube', () => {
  // The hostname must match exactly, not merely contain youtube.com.
  assert.equal(parseVideoUrl('https://notyoutube.com/watch?v=dQw4w9WgXcQ'), null);
});

test('formats durations', () => {
  assert.equal(formatDuration(65), '1:05');
  assert.equal(formatDuration(3725), '1:02:05');
  assert.equal(formatDuration(0), null);
  assert.equal(formatDuration(null), null);
});
