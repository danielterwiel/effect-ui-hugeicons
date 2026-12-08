import type { Html } from "effect/ui/html";
import { type AttributeValue } from "./attributes.js";
import type { StyleRecord } from "./style.js";
export type IconSvgElement = readonly (readonly [string, {
    readonly [key: string]: string | number;
}])[];
export interface SvgAttributes {
    readonly id?: string | undefined;
    readonly role?: string | undefined;
    readonly tabIndex?: number | undefined;
    readonly focusable?: boolean | "true" | "false" | "auto" | undefined;
    readonly title?: string | undefined;
    readonly lang?: string | undefined;
    readonly fill?: string | undefined;
    readonly stroke?: string | undefined;
    readonly viewBox?: string | undefined;
    readonly width?: string | number | undefined;
    readonly height?: string | number | undefined;
    readonly opacity?: string | number | undefined;
    readonly transform?: string | undefined;
    readonly preserveAspectRatio?: string | undefined;
    readonly strokeLinecap?: "butt" | "round" | "square" | "inherit" | undefined;
    readonly strokeLinejoin?: "miter" | "round" | "bevel" | "inherit" | undefined;
    readonly strokeOpacity?: string | number | undefined;
    readonly strokeDasharray?: string | number | undefined;
    readonly strokeDashoffset?: string | number | undefined;
    readonly strokeMiterlimit?: string | number | undefined;
    readonly fillOpacity?: string | number | undefined;
    readonly fillRule?: "nonzero" | "evenodd" | "inherit" | undefined;
    readonly clipPath?: string | undefined;
    readonly clipRule?: "nonzero" | "evenodd" | "inherit" | undefined;
    readonly mask?: string | undefined;
    readonly pointerEvents?: string | undefined;
    readonly overflow?: string | undefined;
    readonly display?: string | undefined;
    readonly visibility?: string | undefined;
    readonly xmlns?: string | undefined;
    readonly [attribute: `aria-${string}`]: AttributeValue;
    readonly [attribute: `data-${string}`]: AttributeValue;
}
export interface HugeiconsIconProps extends SvgAttributes {
    readonly icon: IconSvgElement;
    readonly altIcon?: IconSvgElement | undefined;
    readonly showAlt?: boolean | undefined;
    readonly size?: string | number | undefined;
    readonly strokeWidth?: number | undefined;
    readonly absoluteStrokeWidth?: boolean | undefined;
    readonly color?: string | undefined;
    readonly primaryColor?: string | undefined;
    readonly secondaryColor?: string | undefined;
    readonly disableSecondaryOpacity?: boolean | undefined;
    readonly className?: string | undefined;
    readonly style?: StyleRecord | undefined;
}
export declare const HugeiconsIcon: <Msg>(h: Html.H<Msg>, { color, size, strokeWidth, absoluteStrokeWidth, className, altIcon, showAlt, icon, primaryColor, secondaryColor, disableSecondaryOpacity, ...rest }: HugeiconsIconProps) => Html.SvgElement<Msg, never, SVGSVGElement, "svg">;
