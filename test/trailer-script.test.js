// trailer: in the config (#53) — the detail's trailer handed to the user's own
// script, from a button in the trailer block.
import test from 'node:test';
import assert from 'node:assert';
import { JSDOM } from 'jsdom';
import { makeCard } from './harness.js';

const VIDEOS = [
  { site: 'YouTube', type: 'Teaser', key: 'teaser1' },
  { site: 'YouTube', type: 'Trailer', key: 'abc-123' },
];
const MOVIE = { _type: 'movie', id: 550, title: 'Fight Club', relatedVideos: VIDEOS };

function card(trailer, popup = MOVIE, callService) {
  const c = makeCard();
  c._config = { ...c._config, trailer };
  const calls = [];
  const toasts = [];
  c._hass = {
    ...c._hass,
    states: { ...c._hass?.states, 'script.play_trailer': { state: 'off' }, 'light.kitchen': { state: 'on' } },
    callService: callService || (async (...a) => { calls.push(a); }),
  };
  c._markActivated = () => {};
  c.dispatchEvent = e => toasts.push(e.detail?.message);
  c._popup = structuredClone(popup);
  const draw = () => new JSDOM(c._renderPopup()).window.document;
  return { c, calls, toasts, draw };
}
const S = 'script.play_trailer';
const texts = doc => [...doc.querySelectorAll('.popup-yt-thumb .popup-yt-btn')].map(b => b.textContent.trim());

test('without a script the block is the YouTube link and nothing else', () => {
  for (const cfg of [undefined, {}, { name: 'Kitchen', show: 'display' }]) {
    const doc = card(cfg).draw();
    assert.equal(doc.querySelectorAll('[data-action="trailer-play-on"]').length, 0);
    assert.equal(doc.querySelector('a.popup-yt-thumb').href, 'https://www.youtube.com/watch?v=abc-123');
  }
});

test('with a script both buttons stand there, YouTube first', () => {
  const doc = card({ script: S, name: 'Kitchen' }).draw();
  const t = texts(doc);
  assert.equal(t.length, 2);
  assert.ok(!t[0].includes('Kitchen'));
  assert.ok(t[1].includes('Kitchen'));
  assert.equal(doc.querySelector('a.popup-yt-cover').href, 'https://www.youtube.com/watch?v=abc-123');
  // and the pair on a small phone's picture
  assert.equal(doc.querySelectorAll('.pp-bd-trailer').length, 2);
});

test('show: display leaves only the device, picture included', () => {
  const doc = card({ script: S, show: 'display' }).draw();
  assert.equal(texts(doc).length, 1);
  assert.equal(doc.querySelector('.popup-yt-cover').dataset.action, 'trailer-play-on');
  assert.equal(doc.querySelectorAll('.pp-bd-trailer').length, 1);
  assert.equal(doc.querySelectorAll('a[href*="youtube.com"]').length, 0);
});

test('the information-only detail has the buttons too', () => {
  const doc = card({ script: S }, { ...MOVIE, _infoOnly: true }).draw();
  assert.equal(texts(doc).length, 2);
});

test('no trailer, no buttons', () => {
  const doc = card({ script: S }, { ...MOVIE, relatedVideos: [] }).draw();
  assert.equal(doc.querySelectorAll('[data-action="trailer-play-on"]').length, 0);
});

test('the device name is escaped', () => {
  const doc = card({ script: S, name: '<img id="x"> $& "q"' }).draw();
  assert.equal(doc.querySelector('#x'), null);
  assert.ok(texts(doc)[1].includes('<img id="x"> $& "q"'));
});

test('a click hands the script the trailer, not the teaser, and the title', async () => {
  const { c, calls, toasts, draw } = card({ script: S });
  const btn = draw().querySelector('.popup-yt-btn--on');
  assert.equal(c._ppRunAction(btn, {}, {}), true);
  await new Promise(r => setTimeout(r, 0));
  assert.deepEqual(calls, [['script', 'turn_on', {
    entity_id: S,
    variables: {
      url: 'https://www.youtube.com/watch?v=abc-123', video_id: 'abc-123', title: 'Fight Club', type: 'movie',
    },
  }]]);
  assert.equal(toasts.length, 1);
});

test('a show from Seerr carries its name, and is passed as tv', async () => {
  const { c, calls } = card({ script: S }, { _type: 'tv', id: 1, name: 'Severance', relatedVideos: VIDEOS });
  await c._ppActTrailerPlayOn();
  assert.equal(calls[0][2].variables.title, 'Severance');
  assert.equal(calls[0][2].variables.type, 'tv');
});

test('a missing script or another entity is reported, not called', async () => {
  for (const script of ['script.gone', 'light.kitchen']) {
    const { c, calls, toasts } = card({ script });
    await c._ppActTrailerPlayOn();
    assert.equal(calls.length, 0);
    assert.ok(toasts[0].includes(script));
  }
});

test('a refused call is reported', async () => {
  const { c, toasts } = card({ script: S }, MOVIE, async () => { throw new Error('Unauthorized'); });
  await c._ppActTrailerPlayOn();
  assert.match(toasts[0], /Unauthorized/);
});
