type ObserverCallback = (entry: IntersectionObserverEntry) => void;
export default class Observer {
    private observer;
    constructor(callback: ObserverCallback, options?: IntersectionObserverInit);
    observeAll(elements: HTMLElement[]): void;
    unobserve(element: HTMLElement): void;
    disconnect(): void;
}
export {};
//# sourceMappingURL=Observer.d.ts.map