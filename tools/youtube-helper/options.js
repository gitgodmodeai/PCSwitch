// Saves the helper key. The background worker notices the change and starts asking the agent.
const input = document.getElementById('key');
const status = document.getElementById('status');

chrome.storage.local.get('key').then(({ key }) => {
  if (key) {
    input.value = key;
    status.textContent = 'A key is saved.';
  }
});

document.getElementById('save').addEventListener('click', async () => {
  const key = input.value.trim();
  if (!key) {
    await chrome.storage.local.remove('key');
    status.textContent = 'The key was removed.';
    return;
  }
  await chrome.storage.local.set({ key });
  status.textContent = 'Saved. The helper connects within a few seconds when PCSwitch is running.';
});
