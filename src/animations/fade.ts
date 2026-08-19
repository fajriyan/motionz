import type { MtnzAnimation, MtnzOptions } from "../types/MtnzOptions";

const DEFAULTS: Required<
  Pick<MtnzOptions, "duration" | "delay" | "easing">
> = {
  duration: 600,
  delay: 0,
  easing: "ease-out",
};

function createFade(transformStart: string): MtnzAnimation {
  return (element, options) => {
    const duration = options.duration ?? DEFAULTS.duration;
    const delay = options.delay ?? DEFAULTS.delay;
    const easing = options.easing ?? DEFAULTS.easing;

    element.style.opacity = "0";
    element.style.transform = transformStart;
    element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;
    element.classList.remove("mtnz-hidden");
    element.classList.add("mtnz-visible");

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        element.style.opacity = "1";
        element.style.transform = "translate(0, 0)";
      }));
  };
}

export const fadeUp = createFade("translateY(16px)");
export const fadeDown = createFade("translateY(-16px)");
export const fadeLeft = createFade("translateX(16px)");
export const fadeRight = createFade("translateX(-16px)");
export const fadeUpRight = createFade("translate(-16px, 16px)");
export const fadeUpLeft = createFade("translate(16px, 16px)");
export const fadeDownRight = createFade("translate(-16px, -16px)");
export const fadeDownLeft = createFade("translate(16px, -16px)");

const fadeAnimation = fadeUp;
export default fadeAnimation;
