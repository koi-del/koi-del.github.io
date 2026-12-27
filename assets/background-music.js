(() => {
  const button = document.querySelector('.music-toggle');
  const icon = button.querySelector('.music-icon');
  const music = new Audio();
  const storageKey = 'portfolio-background-music';
  const source = new URL('background-music.mp3', document.currentScript.src).href;
  let enabled = false;
  let position = 0;

  music.preload = 'none';
  music.loop = true;

  function readPreference() {
    try {
      return JSON.parse(sessionStorage.getItem(storageKey));
    } catch {
      return null;
    }
  }

  function savePreference() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ enabled, position }));
    } catch {
      // Playback remains available when storage is disabled.
    }
  }

  function render(playing) {
    button.setAttribute('aria-pressed', String(playing));
    icon.textContent = playing ? 'Ⅱ' : '♪';
  }

  async function play() {
    button.title = '';
    if (!music.src) music.src = source;
    try {
      music.currentTime = position;
      await music.play();
      enabled = true;
      savePreference();
    } catch (error) {
      if (error.name === 'AbortError') return;
      render(false);
      if (error.name !== 'NotAllowedError') {
        button.title = '音乐暂时无法播放';
      }
    }
  }

  button.addEventListener('click', () => {
    if (music.paused) {
      play();
    } else {
      position = music.currentTime;
      music.pause();
      enabled = false;
      savePreference();
    }
  });

  music.addEventListener('playing', () => render(true));
  music.addEventListener('pause', () => render(false));

  window.addEventListener('pagehide', () => {
    if (!music.paused) {
      position = music.currentTime;
      savePreference();
      music.pause();
    }
  });

  window.addEventListener('pageshow', () => {
    const preference = readPreference();
    enabled = preference?.enabled === true;
    position = preference?.position || 0;
    if (enabled) play();
  });

  button.hidden = false;
})();
