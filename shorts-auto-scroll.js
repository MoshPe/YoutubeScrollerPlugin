(() => {
  const activeReelSelector = 'ytd-reel-video-renderer[is-active]';
  const nextButtonSelector = [
    '#navigation-button-down button',
    'button#navigation-button-down',
    'button[aria-label="Next video" i]',
    'button[aria-label="הסרטון הבא"]'
  ].join(', ');
  let activeVideo = null;
  let activeVideoPath = null;
  let restoreLoop = false;
  let advancedPath = null;
  let previousSample = null;
  let ignoreWrapUntil = 0;

  const loopObserver = new MutationObserver(() => {
    if (location.pathname.startsWith('/shorts/') && isActiveShort(activeVideo)) {
      disableLoop();
    }
  });

  function isActiveShort(video) {
    if (!video) return false;
    if (video.closest(activeReelSelector)) return true;
    if (!video.closest('#shorts-player, ytd-reel-video-renderer')) return false;

    // Some Shorts layouts do not mark the current reel with is-active.
    const bounds = video.getBoundingClientRect();
    const centerY = window.innerHeight / 2;
    return bounds.width > 0 && bounds.top < centerY && bounds.bottom > centerY;
  }

  function disableLoop() {
    if (activeVideo.loop) {
      restoreLoop = true;
      // A looping video never emits the native ended event.
      activeVideo.loop = false;
    }
  }

  function trackVideo(video) {
    if (video === activeVideo) return;

    loopObserver.disconnect();
    if (restoreLoop) activeVideo.loop = true;

    activeVideo = video;
    activeVideoPath = null;
    restoreLoop = false;
    previousSample = null;
    if (video) {
      disableLoop();
      loopObserver.observe(video, { attributes: true, attributeFilter: ['loop'] });
    }
  }

  function syncAfterNavigation() {
    if (advancedPath !== location.pathname) advancedPath = null;
    if (previousSample?.path !== location.pathname) previousSample = null;
    const video = location.pathname.startsWith('/shorts/')
      ? document.querySelector(`${activeReelSelector} video`) ??
        Array.from(document.querySelectorAll('#shorts-player video')).find(isActiveShort) ??
        null
      : null;
    trackVideo(video);
  }

  function trackPlayback(event) {
    if (!location.pathname.startsWith('/shorts/')) return;
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || !isActiveShort(video)) return;
    trackVideo(video);
    activeVideoPath = location.pathname;
    if (event.type === 'loadedmetadata' || video.closest('.ad-showing, .ad-interrupting')) {
      previousSample = null;
      return;
    }
    if (event.type !== 'timeupdate' || video.seeking || video.paused) return;

    const { currentTime, duration, playbackRate } = video;
    if (!Number.isFinite(duration) || duration <= 0) return;

    const path = location.pathname;
    const source = video.currentSrc;
    const sample = previousSample;
    previousSample = { path, source, duration, time: currentTime };

    // YouTube can rewind the player before the browser sends an ended event.
    const edge = Math.min(duration / 4, Math.max(0.75, playbackRate * 0.5));
    if (sample?.path === path && sample.source === source &&
        Math.abs(sample.duration - duration) < 0.25 &&
        sample.time >= duration - edge && currentTime <= edge &&
        performance.now() >= ignoreWrapUntil) {
      advance(video);
    }
  }

  function advance(video, path = location.pathname) {
    if (!path.startsWith('/shorts/') || path !== location.pathname || advancedPath === path) return;
    if (video.closest('.ad-showing, .ad-interrupting')) return;

    // YouTube can hide the finished video before dispatching ended.
    const wasPlayingHere = video === activeVideo && activeVideoPath === path;
    if (!wasPlayingHere && !isActiveShort(video)) return;

    const reel = video.closest('ytd-reel-video-renderer');
    const nextButton = (video.closest('ytd-shorts') ?? document).querySelector(nextButtonSelector);
    if (nextButton) {
      if (nextButton.disabled || nextButton.getAttribute('aria-disabled') === 'true') return;
      advancedPath = path;
      nextButton.click();
      return;
    }

    const nextReel = reel?.nextElementSibling;
    if (nextReel?.matches('ytd-reel-video-renderer')) {
      advancedPath = path;
      nextReel.scrollIntoView({ block: 'start', inline: 'nearest' });
    }
  }

  function recordManualSeek(event) {
    if (!location.pathname.startsWith('/shorts/')) return;
    const seeking = event.type === 'keydown'
      ? /^(ArrowLeft|ArrowRight|Home|End|[0-9jl])$/i.test(event.key)
      : event.target instanceof Element &&
        event.target.closest('[role="slider"], .ytp-progress-bar-container');
    if (seeking) {
      previousSample = null;
      ignoreWrapUntil = performance.now() + 1000;
    }
  }

  // Chrome keeps this content script alive as YouTube changes routes in place.
  window.navigation?.addEventListener('currententrychange', syncAfterNavigation);
  document.addEventListener('yt-navigate-finish', syncAfterNavigation);
  document.addEventListener('DOMContentLoaded', syncAfterNavigation, { once: true });
  for (const eventName of ['loadedmetadata', 'play', 'timeupdate']) {
    document.addEventListener(eventName, trackPlayback, true);
  }
  document.addEventListener('keydown', recordManualSeek, true);
  document.addEventListener('pointerdown', recordManualSeek, true);
  document.addEventListener('ended', (event) => {
    const path = location.pathname;
    const video = event.target;
    if (!path.startsWith('/shorts/') || !(video instanceof HTMLVideoElement) || !video.ended) return;
    // Let the player finish processing its own playback event before navigating.
    setTimeout(() => advance(video, path), 0);
  }, true);
})();
