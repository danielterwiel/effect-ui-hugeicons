export type AttributeValue = string | number | boolean | null | undefined;
export declare const attributeName: (name: string) => string;
export declare const attributeValue: (name: string, value: unknown) => string | undefined;
export declare const isAttribute: (name: string) => boolean;
export declare const attributesOf: (record: Readonly<Record<string, unknown>>) => Record<string, string>;
export declare const svgAttributeNames: string[];
