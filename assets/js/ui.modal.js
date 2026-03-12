/**
 * WorkBridge PH — Modal Dialog
 */

export function openModal(options = {}) {
  const { title = '', body = '', onClose, footer } = options;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-header">
      <h3 class="modal-title">${title}</h3>
      <button type="button" class="btn btn-ghost btn-sm modal-close" aria-label="Close">&times;</button>
    </div>
    <div class="modal-body">${typeof body === 'string' ? body : ''}</div>
    ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
  `;

  const close = () => {
    backdrop.remove();
    onClose?.();
  };

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  modal.querySelector('.modal-close')?.addEventListener('click', close);

  if (typeof body === 'function') {
    const bodyEl = modal.querySelector('.modal-body');
    body(bodyEl, close);
  }

  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);

  return { close, modal, backdrop };
}
