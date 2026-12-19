document.querySelectorAll<HTMLButtonElement>('[data-video-play]').forEach((button) => {
  button.addEventListener('click', () => {
    const frame = button.closest<HTMLElement>('[data-video]');
    if (!frame) return;
    const video = document.createElement('video');
    video.className = 'video__media';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = true;
    video.autoplay = true;
    video.preload = 'auto';
    video.width = 1280;
    video.height = 706;
    video.poster = frame.dataset.poster ?? '';
    video.setAttribute('aria-label', frame.dataset.label ?? '');
    for (const [src, type] of [
      [frame.dataset.webm, 'video/webm; codecs=vp9'],
      [frame.dataset.mp4, 'video/mp4'],
    ]) {
      if (!src) continue;
      const source = document.createElement('source');
      source.src = src;
      source.type = type!;
      video.append(source);
    }
    button.replaceWith(video);
    video.focus();
    video.play().catch(() => {
      /* autoplay refused: controls stay available */
    });
  });
});
