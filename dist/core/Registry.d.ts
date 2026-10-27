import type { MtnzAnimation } from "../types/MtnzOptions";
export default class Registry {
    static register(name: string, animation: MtnzAnimation): void;
    static get(name: string): MtnzAnimation | undefined;
}
//# sourceMappingURL=Registry.d.ts.map