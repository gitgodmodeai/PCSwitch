// Now playing: search YouTube from the phone and play the chosen video in the computer's browser. The agent holds the
// YouTube key and does the search; the phone only sends the text and the video id it was given back.
import { API, PANEL_HEADERS, h, t } from '../main.js';

const SEARCH_TIMEOUT_MS = 15000;

// The agent's JSON answer; a failure carries its message for the phone to show (the key is never in it).
// AbortController and a timer, not AbortSignal.timeout: the phone's WebView is older and lacks that call.
async function request(path, method = 'GET') {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), SEARCH_TIMEOUT_MS);
  try {
    const r = await fetch(API + path, {
      method,
      cache: 'no-store',
      signal: ctl.signal,
      headers: { ...PANEL_HEADERS, 'X-PCSwitch-Timeout': String(SEARCH_TIMEOUT_MS) },
    });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`${body.error || t('yt.failed')} (HTTP ${r.status})`);
    return body;
  } catch (err) {
    if (err.name === 'AbortError') throw new Error(`${t('yt.failed')} (timeout)`);
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function resultRow(video, onPick) {
  const img = h('img', 'yt-thumb');
  img.alt = '';
  img.loading = 'lazy';
  if (video.thumbnail) img.src = video.thumbnail;
  img.addEventListener('error', () => img.remove());
  const row = h('li', 'yt-row',
    img,
    h('div', 'yt-text', h('div', 'yt-song', video.title), h('div', 'yt-channel', video.channel)));
  row.tabIndex = 0;
  row.setAttribute('role', 'button');
  row.addEventListener('click', () => onPick(video));
  row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(video); } });
  return row;
}

/** Opens the search sheet over the page. One at a time; Escape, the close button or a tap outside closes it. */
export function openYouTubeSearch() {
  if (document.querySelector('.yt-search-backdrop')) return;
  const input = h('input', 'yt-q');
  input.type = 'search';
  input.placeholder = t('yt.placeholder');
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('enterkeyhint', 'search');
  input.setAttribute('aria-label', t('yt.placeholder'));
  const status = h('p', 'yt-status');
  status.setAttribute('role', 'status');
  const list = h('ul', 'yt-results');
  const closeBtn = h('button', 'yt-close', '✕');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', t('yt.close'));
  const form = h('form', 'yt-form', input, h('button', 'yt-go', t('yt.search')));
  form.querySelector('.yt-go').type = 'submit';
  const sheet = h('div', 'yt-search',
    h('div', 'yt-head', h('b', null, t('yt.title')), closeBtn),
    form, status, list, h('p', 'yt-hint', t('yt.hint')));
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-label', t('yt.title'));
  const back = h('div', 'yt-search-backdrop', sheet);
  let busy = false;

  const close = () => {
    document.removeEventListener('keydown', onKey);
    back.remove();
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  closeBtn.addEventListener('click', close);
  back.addEventListener('click', (e) => { if (e.target === back) close(); });

  const play = async (video) => {
    if (busy) return;
    busy = true;
    status.textContent = t('yt.opening');
    try {
      await request('/youtube/play?id=' + encodeURIComponent(video.id), 'POST');
      close();
    } catch (err) {
      status.textContent = err.message || t('yt.failed');
    } finally {
      busy = false;
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || busy) return;
    busy = true;
    status.textContent = t('yt.searching');
    list.replaceChildren();
    try {
      const { results } = await request('/youtube/search?q=' + encodeURIComponent(q));
      if (!results.length) {
        status.textContent = t('yt.empty');
      } else {
        status.textContent = '';
        list.replaceChildren(...results.map((v) => resultRow(v, play)));
      }
    } catch (err) {
      status.textContent = err.message || t('yt.failed');
    } finally {
      busy = false;
    }
  });

  document.body.append(back);
  input.focus();
}
