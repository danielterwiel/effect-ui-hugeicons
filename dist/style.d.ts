export type StyleValue = string | number | null | undefined | boolean;
export type StyleRecord = Readonly<Record<string, StyleValue>>;
export declare const styleValue: (name: string, value: StyleValue) => string | undefined;
export declare const styleText: (style: StyleRecord) => string | undefined;
