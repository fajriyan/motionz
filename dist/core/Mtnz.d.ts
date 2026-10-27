import type { MtnzAnimation, MtnzOptions } from "../types/MtnzOptions";
declare class Mtnz {
    init(options?: MtnzOptions): void;
    refresh(): void;
    destroy(): void;
    register(name: string, animation: MtnzAnimation): void;
}
declare const _default: Mtnz;
export default _default;
//# sourceMappingURL=Mtnz.d.ts.map