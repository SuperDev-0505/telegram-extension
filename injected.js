(function() {
  'use strict';

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function simulateClick(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const opts = { bubbles: true, cancelable: true, view: window, clientX: rect.left + rect.width/2, clientY: rect.top + rect.height/2, button: 0 };
    el.dispatchEvent(new PointerEvent('pointerdown', { ...opts, pointerId: 1 }));
    el.dispatchEvent(new MouseEvent('mousedown', opts));
    el.dispatchEvent(new PointerEvent('pointerup', { ...opts, pointerId: 1 }));
    el.dispatchEvent(new MouseEvent('mouseup', opts));
    el.dispatchEvent(new MouseEvent('click', opts));
  }

  async function sendDisappearingPhoto(file) {
    const chatId = window.location.hash.match(/#(-?\d+)/)?.[1];
    if (!chatId) throw new Error('Open a chat first');

    const input = document.querySelector('#editable-message-text, .input-message-input, [contenteditable="true"]');
    if (input) input.focus();

    const dt = new DataTransfer();
    dt.items.add(file);
    const paste = new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: dt });
    Object.defineProperty(paste, 'clipboardData', { get: () => dt });
    (input || document.body).dispatchEvent(paste);

    const start = Date.now();
    let modal = null;
    while (Date.now() - start < 2000) {
      modal = [...document.querySelectorAll('[class*="Modal"]')].find(m => m.offsetParent);
      if (modal) break;
      await sleep(50);
    }
    if (!modal) throw new Error('Modal not found');

    const spoiler = modal.querySelector('[class*="icon-spoiler"]:not([class*="disable"])');
    if (spoiler) {
      let target = spoiler;
      let p = spoiler.parentElement;
      while (p && p !== modal) {
        if (p.tagName === 'BUTTON' || p.className?.includes('Button')) { target = p; break; }
        p = p.parentElement;
      }
      simulateClick(target);
      await sleep(100);
    }

    await sleep(50);
    const sendBtn = [...document.querySelectorAll('button')].find(b => b.offsetParent && ['SEND','ОТПРАВИТЬ'].includes(b.textContent?.trim().toUpperCase()));
    if (sendBtn) { simulateClick(sendBtn); return { success: true }; }
    throw new Error('Send button not found');
  }

  window.telegramExtensionAPI = { sendDisappearingPhoto, test: async () => {
    const c = document.createElement('canvas'); c.width = c.height = 100;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#E91E63'; ctx.fillRect(0,0,100,100);
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('VANISH', 24, 55);
    return sendDisappearingPhoto(new File([await new Promise(r => c.toBlob(r, 'image/png'))], 'test.png', { type: 'image/png' }));
  }};

  window.addEventListener('message', async (e) => {
    if (e.data?.type === 'TELEGRAM_EXTENSION_SEND_PHOTO') {
      try {
        const file = new File([new Blob([new Uint8Array(e.data.fileData)])], e.data.fileName, { type: e.data.fileType });
        await sendDisappearingPhoto(file);
        window.postMessage({ type: 'TELEGRAM_EXTENSION_RESPONSE', requestId: e.data.requestId, success: true }, '*');
      } catch (err) {
        window.postMessage({ type: 'TELEGRAM_EXTENSION_RESPONSE', requestId: e.data.requestId, success: false, error: err.message }, '*');
      }
    }
  });
})();
