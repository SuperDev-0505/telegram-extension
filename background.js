chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    updateIcon(tabId, tab.url);
  }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (tab.url) updateIcon(tab.id, tab.url);
});

function updateIcon(tabId, url) {
  if (url.startsWith('https://web.telegram.org/a')) {
    chrome.action.enable(tabId);
  } else {
    chrome.action.disable(tabId);
  }
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.action.disable();
});

