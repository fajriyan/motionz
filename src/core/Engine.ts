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
  private observers = new Map<number, Observer>();
  private options: MtnzOptions = { ...DEFAULT_OPTIONS };

  public init(options: MtnzOptions = {}): void {
    this.options = { ...DEFAULT_OPTIONS, ...options };

    if (typeof IntersectionObserver === "undefined") {
      this.revealAll();
      return;
    }

    this.refresh();
  }

  public refresh(): void {
    this.disconnectObservers();

    this.collectMotionElements().forEach((element) => {
      const options = Parser.parseElementOptions(element, this.options);
      const offset = options.offset ?? 0;
      let observer = this.observers.get(offset);

      if (!observer) {
        observer = new Observer((entry) => this.handleIntersect(entry), {
          rootMargin: `${offset}px 0px ${offset}px 0px`,
          threshold: 0.1,
        });
        this.observers.set(offset, observer);
      }

      observer.observeAll([element]);
    });
  }

  public destroy(): void {
    this.disconnectObservers();

    document
      .querySelectorAll<HTMLElement>("[data-mtnz], [data-motion]")
      .forEach((element) => {
        element.style.transition = "none";
        element.style.opacity = "";
        element.style.transform = "";
        element.classList.remove("mtnz-animate");
        element.classList.add("mtnz-done");
        void element.offsetHeight;
        element.style.removeProperty("transition");
      });
  }

  public register(name: string, animation: MtnzAnimation): void {
    Registry.register(name, animation);
  }

  private disconnectObservers(): void {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers.clear();
  }

  private revealAll(): void {
    document
      .querySelectorAll<HTMLElement>("[data-mtnz], [data-motion]")
      .forEach((element) => {
        element.style.transition = "none";
        element.style.opacity = "";
        element.style.transform = "";
        element.classList.add("mtnz-animate");
        void element.offsetHeight;
        element.style.removeProperty("transition");
      });
  }

  private collectMotionElements(): HTMLElement[] {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-mtnz], [data-motion]")
    );

    elements.forEach((element) => {
      if (element.classList.contains("mtnz-animate")) {
        element.classList.remove("mtnz-done");
        return;
      }

      const options = Parser.parseElementOptions(element, this.options);
      const name = options.animation ?? "fade";

      if (!(element.dataset.motion ?? element.dataset.mtnz)) {
        element.setAttribute(
          element.hasAttribute("data-motion") ? "data-motion" : "data-mtnz",
          name
        );
      }

      const duration = options.duration ?? 600;
      const delay = options.delay ?? 0;
      const easing = options.easing ?? "ease-out";

      element.style.transition = "none";
      element.classList.remove("mtnz-done");

      const custom = Registry.get(name);
      if (custom) {
        element.style.opacity = custom.opacity?.toString() ?? "";
        element.style.transform = custom.transform ?? "";
      }

      void element.offsetHeight;
      element.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;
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
    const name = options.animation ?? "fade";
    const custom = Registry.get(name);

    if (!once) {
      const transition = element.style.transition;
      element.style.transition = "none";
      element.classList.remove("mtnz-animate");

      if (custom) {
        element.style.opacity = custom.opacity?.toString() ?? "";
        element.style.transform = custom.transform ?? "";
      }

      void element.offsetHeight;
      element.style.transition = transition;
    }

    if (custom) {
      element.style.opacity = "";
      element.style.transform = "";
    }

    element.classList.add("mtnz-animate");

    if (once) {
      this.observers.forEach((observer) => observer.unobserve(element));
    }
  }
}

export default new Engine();
