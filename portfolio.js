(() => {
  const badgeGrid = document.getElementById('badge-grid');
  const badgeButtons = Array.from(badgeGrid.querySelectorAll('.skill-badge'));
  const badgeTitle = document.getElementById('badge-title');
  const badgeSubtitle = document.getElementById('badge-subtitle');
  const badgeDescription = document.getElementById('badge-description');
  const badgeStack = document.getElementById('badge-stack');

  function selectBadge(button) {
    badgeButtons.forEach((badge) => {
      const selected = badge === button;
      badge.classList.toggle('is-selected', selected);
      badge.setAttribute('aria-pressed', String(selected));
    });
    badgeTitle.textContent = button.dataset.name;
    badgeSubtitle.textContent = button.dataset.subtitle;
    badgeDescription.textContent = button.dataset.desc;
    badgeStack.replaceChildren(...button.dataset.stack.split(',').map((item) => {
      const tag = document.createElement('li');
      tag.textContent = item.trim();
      return tag;
    }));
  }

  badgeButtons.forEach((button) => button.addEventListener('click', () => selectBadge(button)));
  document.getElementById('random-badge').addEventListener('click', () => {
    const current = badgeButtons.findIndex((button) => button.classList.contains('is-selected'));
    const offset = 1 + Math.floor(Math.random() * (badgeButtons.length - 1));
    selectBadge(badgeButtons[(current + offset) % badgeButtons.length]);
  });

  const modal = document.getElementById('contact-modal');
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const messageInput = document.getElementById('contact-message');
  const status = document.getElementById('contact-status');
  const toast = document.getElementById('portfolio-toast');
  let previousFocus = null;
  let previousOverflow = '';
  let toastTimer;

  function openModal() {
    previousFocus = document.activeElement;
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    modal.setAttribute('aria-hidden', 'false');
    status.textContent = '';
    nameInput.focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = previousOverflow;
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  async function copyMessage(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall back to the selection-based copy for browsers that deny clipboard access.
      }
    }

    const temporary = document.createElement('textarea');
    temporary.value = text;
    temporary.setAttribute('readonly', '');
    temporary.style.position = 'fixed';
    temporary.style.opacity = '0';
    document.body.appendChild(temporary);
    temporary.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    temporary.remove();
    return copied;
  }

  document.querySelectorAll('[data-open-contact]').forEach((button) => button.addEventListener('click', openModal));
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!name || !message) return;

    const formatted = `Hi Kevin,\n\n${message}\n\n— ${name} (via kevinjeromedavy.dev)`;
    if (await copyMessage(formatted)) {
      form.reset();
      closeModal();
      showToast('Message copied. Paste it into an email or message to Kevin.');
      return;
    }

    messageInput.value = formatted;
    status.textContent = 'Clipboard access failed. Your formatted message is in the message box so you can copy it manually.';
  });
})();
