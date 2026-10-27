import type { MtnzAnimation, MtnzOptions } from "../types/MtnzOptions";
declare class Engine {
    private observers;
    private options;
    init(options?: MtnzOptions): void;
    refresh(): void;
    destroy(): void;
    register(name: string, animation: MtnzAnimation): void;
    private disconnectObservers;
    private revealAll;
    private collectMotionElements;
    private handleIntersect;
}
declare const _default: Engine;
export default _default;
//# sourceMappingURL=Engine.d.ts.map