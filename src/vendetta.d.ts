declare module "@vendetta/metro" {
    export function findByProps(...props: string[]): any;
    export function findByStoreName(name: string): any;
}

declare module "@vendetta/patcher" {
    export function after(funcName: string, module: any, callback: (args: any[], res: any) => any): () => void;
    export function before(funcName: string, module: any, callback: (args: any[]) => any): () => void;
}

declare module "@vendetta/ui/components" {
    export const General: any;
    export const Forms: any;
}
