// popup.js - Controls for the extension

// Load saved settings
chrome.storage.sync.get(
  {
    textEnabled: true,
    gifEnabled: true,
    buttonEnabled: true,
  },
  (items) => {
    document.getElementById("textToggle").checked = items.textEnabled;
    document.getElementById("gifToggle").checked = items.gifEnabled;
    document.getElementById("buttonToggle").checked = items.buttonEnabled;
  },
);

// Save settings when toggles change
document.getElementById("textToggle").addEventListener("change", (e) => {
  chrome.storage.sync.set({ textEnabled: e.target.checked });
});

document.getElementById("gifToggle").addEventListener("change", (e) => {
  chrome.storage.sync.set({ gifEnabled: e.target.checked });
});

document.getElementById("buttonToggle").addEventListener("change", (e) => {
  chrome.storage.sync.set({ buttonEnabled: e.target.checked });
});

// Reload button
document.getElementById("reloadBtn").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.reload(tabs[0].id);
    window.close();
  });
});

// Load stats from storage (mock for now)
chrome.storage.local.get(["wordCount", "gifCount"], (items) => {
  document.getElementById("wordCount").textContent = items.wordCount || 0;
  document.getElementById("gifCount").textContent = items.gifCount || 0;
});
