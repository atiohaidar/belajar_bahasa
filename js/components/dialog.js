/* ==========================================================================
   Learning Language - Dialog Modal Helper
   ========================================================================== */

export const Dialog = {
  show({ title, message, okText = 'OK', cancelText = null, danger = false, onOk, onCancel }) {
    const modal = document.createElement('dialog');
    modal.className = 'dialog';

    modal.innerHTML = `
      <h2>${title}</h2>
      ${message ? `<p>${message}</p>` : ''}
      <div class="dialog-actions">
        ${cancelText ? `<button class="btn btn-line btn-cancel">${cancelText}</button>` : ''}
        <button class="btn ${danger ? 'btn-danger' : 'btn-main'} btn-ok">${okText}</button>
      </div>
    `;

    const close = () => {
      modal.close();
      modal.remove();
    };

    // Esc behaves like Cancel
    modal.addEventListener('cancel', (e) => {
      e.preventDefault();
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

    document.body.appendChild(modal);
    modal.showModal();
    setTimeout(() => okBtn.focus(), 50);
  }
};
