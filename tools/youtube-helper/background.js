// PCSwitch YouTube helper. Waits on this computer's PCSwitch agent for a video the phone picked, then plays it in the
// open YouTube tab (or a new tab), pausing the videos in the other YouTube tabs so only one plays.
// The agent answers a waiting request with a video id, or with 204 after about 25 seconds; then the helper asks again.

const AGENT = 'http://127.0.0.1:8765';
const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE = ['https://www.youtube.com/*', 'https://m.youtube.com/*'];

let looping = false;

// a wait that a new key can end early (so a key saved on the options page takes effect at once)
let wakeUp = null;
const sleep = (ms) => new Promise((resolve) => {
  const timer = setTimeout(() => { wakeUp = null; resolve(); }, ms);
  wakeUp = () => { clearTimeout(timer); wakeUp = null; resolve(); };
});

async function helperKey() {
  const { key } = await chrome.storage.local.get('key');
  return typeof key === 'string' ? key : '';
}

async function playVideo(videoId) {
  const tabs = await chrome.tabs.query({ url: YOUTUBE });
  // the tab showing a video is the one to change; otherwise any YouTube tab
  const target = tabs.find((t) => t.url && t.url.includes('/watch')) || tabs[0];
  // only one video at a time: pause the others (the chosen tab reloads with the new video, so its own stops)
  for (const tab of tabs) {
    if (target && tab.id === target.id) continue;
    chrome.scripting
      .executeScript({ target: { tabId: tab.id }, func: () => document.querySelectorAll('video').forEach((v) => v.pause()) })
      .catch(() => {});
  }
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  if (target) await chrome.tabs.update(target.id, { url });
  else await chrome.tabs.create({ url });
}

// Keeps asking the agent for a video. Only one loop runs at a time; the alarm and the key change start it again
// when the browser has put the worker to sleep.
async function pollLoop() {
  if (looping) return;
  looping = true;
  try {
    for (;;) {
      const key = await helperKey();
      if (!key) {
        await sleep(30000);
        continue;
      }
      let response;
      try {
        response = await fetch(`${AGENT}/api/youtube/helper/next`, {
          headers: { 'X-PCSwitch-Helper': key },
          cache: 'no-store',
        });
      } catch (_) {
        await sleep(5000); // the agent is not running yet
        continue;
      }
      if (response.status === 200) {
        const body = await response.json().catch(() => null);
        if (body && ID_PATTERN.test(body.videoId || '')) {
          try {
            await playVideo(body.videoId);
          } catch (_) {
            // the tab went away; the next video will open a new one
          }
        }
      } else if (response.status === 401) {
        await sleep(60000); // the key is wrong or was replaced: wait for the new one (the storage change restarts the loop)
      } else if (response.status !== 204) {
        await sleep(5000);
      }
    }
  } finally {
    looping = false;
  }
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create('pcswitch-youtube', { periodInMinutes: 1 });
  pollLoop();
});
chrome.runtime.onStartup.addListener(() => {
  chrome.alarms.create('pcswitch-youtube', { periodInMinutes: 1 });
  pollLoop();
});
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'pcswitch-youtube') pollLoop();
});
chrome.storage.onChanged.addListener((changes) => {
  if (!changes.key) return;
  if (wakeUp) wakeUp();
  pollLoop();
});
pollLoop();
