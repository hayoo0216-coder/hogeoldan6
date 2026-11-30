(() => {
  const audio = document.getElementById('story-audio');
  const toggle = document.getElementById('sound-toggle');
  const label = document.getElementById('sound-label');
  if (!audio || !toggle || !label) return;

  let available = false;
  let isPlaying = false;

  const render = () => {
    toggle.hidden = !available;
    toggle.setAttribute('aria-pressed', String(isPlaying));
    label.textContent = isPlaying ? '배경음 끄기' : '배경음 켜기';
    toggle.classList.toggle('is-playing', isPlaying);
  };

  const play = async () => {
    try {
      await audio.play();
      isPlaying = true;
    } catch (error) {
      // 브라우저가 소리 자동 재생을 막으면 사용자가 버튼을 눌러 시작할 수 있습니다.
      isPlaying = false;
    }
    render();
  };

  audio.addEventListener('canplay', () => {
    available = true;
    render();
    if (!audio.dataset.autoplayTried) {
      audio.dataset.autoplayTried = 'true';
      play();
    }
  });

  audio.addEventListener('play', () => { isPlaying = true; render(); });
  audio.addEventListener('pause', () => { isPlaying = false; render(); });
  audio.addEventListener('error', () => { available = false; render(); });

  toggle.addEventListener('click', async () => {
    if (!available) return;
    if (audio.paused) await play();
    else audio.pause();
  });

  // 파일이 준비되는 즉시 자동 재생을 시도합니다.
  audio.load();
})();
