(function() {
  'use strict';

  const photoInput = document.getElementById('photoInput');
  const sendButton = document.getElementById('sendButton');
  const status = document.getElementById('status');
  const fileLabel = document.getElementById('fileLabel');
  const fileName = document.getElementById('fileName');

  const showStatus = (msg, type) => { status.textContent = msg; status.className = type; };

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      sendButton.disabled = false;
      fileLabel.classList.add('has-file');
      fileName.textContent = file.name;
      status.className = '';
    } else {
      sendButton.disabled = true;
      fileLabel.classList.remove('has-file');
      fileName.textContent = '';
      if (file) showStatus('Please select an image file', 'error');
    }
  });

  sendButton.addEventListener('click', async () => {
    const file = photoInput.files[0];
    if (!file) return showStatus('Please select a photo first', 'error');

    sendButton.disabled = true;
    showStatus('Sending...', 'info');

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab.url?.includes('web.telegram.org/a')) throw new Error('Open Telegram Web first');

      const fileData = Array.from(new Uint8Array(await file.arrayBuffer()));
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'sendDisappearingPhoto', fileData, fileName: file.name, fileType: file.type });

      if (response?.success) {
        showStatus('✓ Photo sent!', 'success');
        photoInput.value = '';
        fileLabel.classList.remove('has-file');
        fileName.textContent = '';
        setTimeout(() => window.close(), 1500);
      } else {
        throw new Error(response?.error || 'Failed');
      }
    } catch (err) {
      showStatus(err.message, 'error');
      sendButton.disabled = false;
    }
  });
})();
