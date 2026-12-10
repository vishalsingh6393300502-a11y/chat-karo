// Telegram community button and QR panel. The existing app UI and chat features are left intact.
(() => {
  const channelUrl = 'https://t.me/chat_karo_randomchat';
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=' + encodeURIComponent(channelUrl);
  const style = document.createElement('style');
  style.textContent = `
    #telegramCommunityButton{position:fixed;right:18px;bottom:18px;z-index:230;background:#229ed9;color:#fff;border:0;border-radius:999px;padding:12px 17px;font:600 15px system-ui,sans-serif;box-shadow:0 6px 24px #0008;cursor:pointer}
    #telegramCommunityButton:hover{filter:brightness(1.08)}
    #telegramCommunityDialog{position:fixed;inset:0;z-index:10001;background:#000a;display:none;align-items:center;justify-content:center;padding:18px;font:15px system-ui,sans-serif;color:#eee}
    #telegramCommunityDialog.open{display:flex}
    #telegramCommunityDialog .tg-card{position:relative;width:min(380px,100%);background:#171a21;border:1px solid #35404b;border-radius:18px;padding:24px;text-align:center;box-shadow:0 16px 48px #0009}
    #telegramCommunityDialog h2{margin:0 28px 8px 0;color:#fff;font-size:1.25rem}
    #telegramCommunityDialog p{color:#b8c2cc;margin:8px 0 16px}
    #telegramCommunityDialog img{display:block;width:min(260px,100%);height:auto;margin:0 auto 16px;background:#fff;padding:8px;border-radius:12px}
    #telegramCommunityDialog .tg-close{position:absolute;right:12px;top:10px;border:0;background:transparent;color:#cbd5df;font-size:24px;cursor:pointer}
    #telegramCommunityDialog .tg-link{display:inline-block;background:#229ed9;color:#fff;text-decoration:none;padding:11px 18px;border-radius:9px;font-weight:700}
    @media(max-width:480px){#telegramCommunityButton{right:12px;bottom:12px;padding:10px 14px}}
  `;
  document.head.append(style);

  const button = document.createElement('button');
  button.id = 'telegramCommunityButton';
  button.type = 'button';
  button.textContent = '✈ Telegram';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'telegramCommunityDialog');

  const dialog = document.createElement('div');
  dialog.id = 'telegramCommunityDialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'telegramCommunityTitle');
  dialog.innerHTML = '<section class="tg-card"><button class="tg-close" type="button" aria-label="Close">×</button><h2 id="telegramCommunityTitle">Join Chat Karo on Telegram</h2><p>Scan the QR code or open our community channel.</p><img alt="QR code for the Chat Karo Telegram channel" width="280" height="280"><a class="tg-link" href="' + channelUrl + '" target="_blank" rel="noopener noreferrer">Open Telegram channel</a></section>';
  dialog.querySelector('img').src = qrUrl;

  const close = () => {
    dialog.classList.remove('open');
    button.focus();
  };
  button.addEventListener('click', () => dialog.classList.add('open'));
  dialog.querySelector('.tg-close').addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && dialog.classList.contains('open')) close(); });
  document.body.append(button, dialog);
})();
