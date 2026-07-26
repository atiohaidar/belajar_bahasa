/* ==========================================================================
   Learning Language - Windows 98 Dialog Modal Helper
   ========================================================================== */

export const Dialog = {
  show({ title, message, icon = 'i', okText = 'OK', cancelText = null, onOk, onCancel }) {
    const backdrop = document.createElement('div');
    backdrop.className = 'win-modal-backdrop';

    const modal = document.createElement('div');
    modal.className = 'win-window win-modal';

    modal.innerHTML = `
      <div class="win-titlebar">
        <span>${title}</span>
        <button class="win-title-btn btn-close">X</button>
      </div>
      <div style="padding: 20px; display: flex; gap: 15px; align-items: flex-start;">
        <div style="width: 36px; height: 36px; background-color: var(--win-navy); border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; font-family: monospace; font-weight: bold; font-size: 20px; flex-shrink: 0;">
          ${icon}
        </div>
        <div style="flex: 1; font-size: 13px; line-height: 1.4;">
          ${message}
        </div>
      </div>
      <div style="padding: 10px 20px; background-color: var(--win-grey); border-top: 1px solid var(--win-white); display: flex; justify-content: flex-end; gap: 10px;">
        ${cancelText ? `<button class="win-btn btn-cancel">${cancelText}</button>` : ''}
        <button class="win-btn win-btn-navy btn-ok">${okText}</button>
      </div>
    `;

    const close = () => {
      if (document.body.contains(backdrop)) {
        document.body.removeChild(backdrop);
      }
    };

    modal.querySelector('.btn-close').addEventListener('click', () => {
      close();
      if (onCancel) onCancel();
    });

    const okBtn = modal.querySelector('.btn-ok');
    okBtn.addEventListener('click', () => {
      close();
      if (onOk) onOk();
    });

    if (cancelText) {
      modal.querySelector('.btn-cancel').addEventListener('click', () => {
        close();
        if (onCancel) onCancel();
      });
    }

    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    setTimeout(() => okBtn.focus(), 50);
  }
};
