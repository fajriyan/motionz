import type { MtnzAnimation, MtnzOptions } from "../types/MtnzOptions";
import Parser from "./Parser";
import Registry from "./Registry";
import Observer from "./Observer";

const DEFAULT_OPTIONS: MtnzOptions = {
  once: true,
  offset: 0,
  duration: 600,
  delay: 0,
  easing: "ease-out",
  animation: "fade",
};

class Engine {
  private observer: Observer | null = null;
  private options: MtnzOptions = { ...DEFAULT_OPTIONS };
  private initialized = false;

  public init(options: MtnzOptions = {}): void {
    this.options = { ...DEFAULT_OPTIONS, ...options };

    if (!this.initialized) {
      this.initialized = true;
    }

    this.refresh();
  }

  public refresh(): void {
    this.observer?.disconnect();

    this.observer = new Observer(
      (entry) => this.handleIntersect(entry),
      {
        rootMargin: `${this.options.offset ?? 0}px 0px ${this.options.offset ?? 0}px 0px`,
        threshold: 0.1,
      }
    );

    this.observer.observeAll(this.collectMotionElements());
  }

  public destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.initialized = false;

    document
      .querySelectorAll<HTMLElement>("[data-mtnz], [data-motion]")
      .forEach((element) => {
        element.style.transition = "none";
        element.classList.remove("mtnz-animate");
        element.style.transform = "";
        element.style.opacity = "";
      });
  }

  public register(name: string, animation: MtnzAnimation): void {
    Registry.register(name, animation);
  }

  private collectMotionElements(): HTMLElement[] {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-mtnz], [data-motion]")
    );

    elements.forEach((element) => {
      element.classList.remove("mtnz-animate");

      const options = Parser.parseElementOptions(element, this.options);
      const duration = options.duration ?? 600;
      const delay = options.delay ?? 0;
      const easing = options.easing ?? "ease-out";
      element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;

      const name =
        options.animation ?? element.dataset.motion ?? element.dataset.mtnz ?? "fade";
      const custom = Registry.get(name);
      if (custom) {
        element.style.opacity = custom.opacity?.toString() ?? "";
        element.style.transform = custom.transform ?? "";
      }
    });

    return elements;
  }

  private handleIntersect(entry: IntersectionObserverEntry): void {
    const element = entry.target as HTMLElement;

    if (!entry.isIntersecting) {
      return;
    }

    const options = Parser.parseElementOptions(element, this.options);
    const once = options.once ?? true;

    const name =
      options.animation ?? element.dataset.motion ?? element.dataset.mtnz ?? "fade";
    if (Registry.get(name)) {
      element.style.opacity = "";
      element.style.transform = "";
    }

    if (!once) {
      const transition = element.style.transition;
      element.style.transition = "none";
      element.classList.remove("mtnz-animate");
      void element.offsetHeight;
      element.style.transition = transition;
    }

    element.classList.add("mtnz-animate");

    if (once) {
      this.observer?.unobserve(element);
    }
  }
}

export default new Engine();