const DISMISS_KEY = 'fk-bonus-dismissed';

export const ConnectCard = {
  render(container) {
    container.className = 'connect-card';
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-label', 'Welcome bonus');
    container.hidden = true;
    container.innerHTML = `
      <span class="connect-notch" aria-hidden="true"></span>
      <button class="connect-close" type="button" aria-label="Close">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 3.2l9.6 9.6M12.8 3.2L3.2 12.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <p class="connect-kicker">Fire Kirin</p>
      <p class="connect-title">Grab your Welcome Bonus by Signing up right now</p>
      <p class="connect-copy">50% deposit bonus available</p>
      <a class="connect-cta" href="https://clashcasino.us/register" target="_blank" rel="noopener noreferrer">
        <span>Sign up now</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    `;

    const dismiss = () => {
      container.classList.remove('is-visible');
      sessionStorage.setItem(DISMISS_KEY, '1');
      window.setTimeout(() => {
        container.hidden = true;
      }, 420);
    };

    container.querySelector('.connect-close').addEventListener('click', dismiss);

    if (sessionStorage.getItem(DISMISS_KEY) === '1') return;

    let shown = false;
    const reveal = () => {
      if (shown || sessionStorage.getItem(DISMISS_KEY) === '1') return;
      shown = true;
      container.hidden = false;
      requestAnimationFrame(() => container.classList.add('is-visible'));
    };

    window.setTimeout(reveal, 700);
    window.addEventListener('scroll', reveal, { passive: true });
  },
};
