(function() {
  'use strict';
  
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('injected.js');
  (document.head || document.documentElement).appendChild(script);

  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'sendDisappearingPhoto') {
      const requestId = Date.now().toString();
      
      const handler = (event) => {
        if (event.data?.type === 'TELEGRAM_EXTENSION_RESPONSE' && event.data.requestId === requestId) {
          window.removeEventListener('message', handler);
          sendResponse(event.data.success ? { success: true } : { success: false, error: event.data.error });
        }
      };
      
      window.addEventListener('message', handler);
      window.postMessage({ type: 'TELEGRAM_EXTENSION_SEND_PHOTO', requestId, ...request }, '*');
      setTimeout(() => window.removeEventListener('message', handler), 30000);
      
      return true;
    }
  });
})();
