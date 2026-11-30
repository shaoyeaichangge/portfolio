(() => {
  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canTilt || prefersLessMotion) return;

  document.querySelectorAll(".github-card").forEach((card) => {
    let frame = 0;
    let pointer = null;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--glow-x", "50%");
      card.style.setProperty("--glow-y", "50%");
      card.style.setProperty("--glow-opacity", "0");
      card.style.setProperty("--press-scale", "1");
    };

    const paint = () => {
      frame = 0;
      if (!pointer) return;
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (pointer.x - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (pointer.y - bounds.top) / bounds.height));
      const tiltX = (0.5 - y) * 5;
      const tiltY = (x - 0.5) * 5;
      card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-opacity", "1");
    };

    card.addEventListener("pointermove", (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });

    card.addEventListener("pointerdown", () => {
      card.style.setProperty("--press-scale", "0.985");
    }, { passive: true });

    card.addEventListener("pointerup", () => {
      card.style.setProperty("--press-scale", "1");
    }, { passive: true });

    card.addEventListener("pointerleave", reset, { passive: true });
    card.addEventListener("pointercancel", reset, { passive: true });
  });
})();
