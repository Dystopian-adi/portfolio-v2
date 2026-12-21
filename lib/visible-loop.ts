/** Runs `frame` on every animation frame, but only while `el` is on screen. */
export function visibleLoop(el: Element, frame: (time: number) => void) {
  let id = 0;
  const tick = (time: number) => {
    frame(time);
    id = requestAnimationFrame(tick);
  };
  // Elements hidden with display:none also report as not intersecting.
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting) id = requestAnimationFrame(tick);
  });
  observer.observe(el);
  return () => {
    cancelAnimationFrame(id);
    observer.disconnect();
  };
}
