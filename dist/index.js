import { Effect, Equal, Schema, Stream } from "effect";
import { Component, Mount } from "effect/ui";
// src/style.ts
var unitless = /* @__PURE__ */ new Set([
	"animationIterationCount",
	"aspectRatio",
	"borderImageOutset",
	"borderImageSlice",
	"borderImageWidth",
	"boxFlex",
	"boxFlexGroup",
	"boxOrdinalGroup",
	"columnCount",
	"columns",
	"flex",
	"flexGrow",
	"flexPositive",
	"flexShrink",
	"flexNegative",
	"flexOrder",
	"gridArea",
	"gridRow",
	"gridRowEnd",
	"gridRowSpan",
	"gridRowStart",
	"gridColumn",
	"gridColumnEnd",
	"gridColumnSpan",
	"gridColumnStart",
	"fontWeight",
	"lineClamp",
	"lineHeight",
	"opacity",
	"order",
	"orphans",
	"scale",
	"tabSize",
	"widows",
	"zIndex",
	"zoom",
	"fillOpacity",
	"floodOpacity",
	"stopOpacity",
	"strokeDasharray",
	"strokeDashoffset",
	"strokeMiterlimit",
	"strokeOpacity",
	"strokeWidth"
]);
var prefixed = /^(Webkit|Moz|ms|O)(?=[A-Z])/;
var isUnitless = (name) => unitless.has(name.replace(prefixed, "").replace(/^[A-Z]/, (c) => c.toLowerCase()));
var styleValue = (name, value) => {
	if (value === null || value === void 0 || typeof value === "boolean" || value === "") return void 0;
	if (typeof value === "string") return !name.startsWith("--") && value.includes("!important") ? void 0 : value.trim();
	if (name.startsWith("--") || value === 0 || isUnitless(name)) return String(value);
	return `${value}px`;
};
var hyphenate = (name) => {
	if (name.startsWith("--")) return name;
	if (name === "cssFloat") return "float";
	const text = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	return text.startsWith("ms-") ? `-${text}` : text;
};
var scratch;
var canonical = (text) => {
	if (typeof document === "undefined") return text;
	scratch ??= document.createElement("div").style;
	scratch.cssText = text;
	return scratch.cssText;
};
var styleText = (style) => {
	const parts = [];
	for (const name in style) {
		const value = styleValue(name, style[name]);
		if (value !== void 0) parts.push(`${hyphenate(name)}:${value}`);
	}
	return parts.length === 0 ? void 0 : canonical(parts.join(";"));
};
// src/attributes.ts
var hyphenated = [
	"accent-height",
	"alignment-baseline",
	"arabic-form",
	"baseline-shift",
	"cap-height",
	"clip-path",
	"clip-rule",
	"color-interpolation",
	"color-interpolation-filters",
	"color-profile",
	"color-rendering",
	"dominant-baseline",
	"enable-background",
	"fill-opacity",
	"fill-rule",
	"flood-color",
	"flood-opacity",
	"font-family",
	"font-size",
	"font-size-adjust",
	"font-stretch",
	"font-style",
	"font-variant",
	"font-weight",
	"glyph-name",
	"glyph-orientation-horizontal",
	"glyph-orientation-vertical",
	"horiz-adv-x",
	"horiz-origin-x",
	"image-rendering",
	"letter-spacing",
	"lighting-color",
	"marker-end",
	"marker-mid",
	"marker-start",
	"overline-position",
	"overline-thickness",
	"paint-order",
	"pointer-events",
	"rendering-intent",
	"shape-rendering",
	"stop-color",
	"stop-opacity",
	"strikethrough-position",
	"strikethrough-thickness",
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"stroke-width",
	"text-anchor",
	"text-decoration",
	"text-rendering",
	"transform-origin",
	"underline-position",
	"underline-thickness",
	"unicode-bidi",
	"unicode-range",
	"units-per-em",
	"v-alphabetic",
	"v-hanging",
	"v-ideographic",
	"v-mathematical",
	"vector-effect",
	"vert-adv-y",
	"vert-origin-x",
	"vert-origin-y",
	"word-spacing",
	"writing-mode",
	"x-height"
];
var camel = (name) => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
var renamed = {
	className: "class",
	htmlFor: "for",
	tabIndex: "tabindex",
	crossOrigin: "crossorigin",
	xlinkActuate: "xlink:actuate",
	xlinkArcrole: "xlink:arcrole",
	xlinkHref: "xlink:href",
	xlinkRole: "xlink:role",
	xlinkShow: "xlink:show",
	xlinkTitle: "xlink:title",
	xlinkType: "xlink:type",
	xmlBase: "xml:base",
	xmlLang: "xml:lang",
	xmlSpace: "xml:space",
	xmlnsXlink: "xmlns:xlink",
	...Object.fromEntries(hyphenated.map((name) => [camel(name), name]))
};
var booleanish = /* @__PURE__ */ new Set([
	"contentEditable",
	"draggable",
	"spellCheck",
	"focusable",
	"autoReverse",
	"externalResourcesRequired",
	"preserveAlpha"
]);
var boolean = /* @__PURE__ */ new Set([
	"hidden",
	"inert",
	"itemScope"
]);
var notAttributes = /* @__PURE__ */ new Set([
	"ref",
	"key",
	"children",
	"dangerouslySetInnerHTML",
	"suppressHydrationWarning",
	"suppressContentEditableWarning",
	"autoFocus",
	"defaultValue",
	"defaultChecked"
]);
var attributeName = (name) => renamed[name] ?? name;
var attributeValue = (name, value) => {
	if (value === null || value === void 0) return void 0;
	if (typeof value === "function" || typeof value === "symbol") return void 0;
	if (typeof value === "boolean") {
		if (booleanish.has(name) || name.startsWith("aria-") || name.startsWith("data-")) return String(value);
		return boolean.has(name) && value ? "" : void 0;
	}
	if (boolean.has(name)) return value ? "" : void 0;
	return String(value);
};
var isAttribute = (name) => !notAttributes.has(name);
var styleOf = (value) => typeof value === "object" && value !== null ? styleText(value) : void 0;
var attributesOf = (record) => {
	const out = {};
	for (const name in record) {
		if (name === "style" || !isAttribute(name)) continue;
		const value = attributeValue(name, record[name]);
		if (value !== void 0) out[attributeName(name)] = value;
	}
	const style = styleOf(record.style);
	if (style !== void 0) out.style = style;
	return out;
};
// src/icon.ts
var eventNames = {
	onClick: "click",
	onDoubleClick: "dblclick",
	onContextMenu: "contextmenu",
	onMouseDown: "mousedown",
	onMouseUp: "mouseup",
	onPointerDown: "pointerdown",
	onPointerMove: "pointermove",
	onPointerUp: "pointerup",
	onPointerCancel: "pointercancel",
	onPointerEnter: "pointerenter",
	onPointerLeave: "pointerleave",
	onKeyDown: "keydown",
	onKeyUp: "keyup",
	onFocus: "focus",
	onBlur: "blur"
};
var assign = (ref, node) => {
	if (typeof ref === "function") ref(node);
	else ref.current = node;
};
var RefMount = Mount.make("HugeiconsIconRef", { args: { ref: Schema.Any } }, (node, args, changes) => Effect.gen(function* () {
	let current = args.ref;
	assign(current, node);
	yield* Effect.addFinalizer(() => Effect.sync(() => assign(current, null)));
	yield* Stream.runForEach(changes, (next) => Effect.sync(() => {
		const ref = next.ref;
		if (ref === current) return;
		assign(current, null);
		current = ref;
		assign(current, node);
	}));
	return Component.noop;
}));
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none"
};
var childAttributes = (record) => {
	const out = {};
	for (const name in record) {
		if (name === "key") continue;
		const value = attributeValue(name, record[name]);
		if (value !== void 0) out[attributeName(name)] = value;
	}
	return out;
};
var opacityOrder = ([, a], [, b]) => {
	const hasOpacityA = a.opacity !== void 0;
	return b.opacity !== void 0 ? 1 : hasOpacityA ? -1 : 0;
};
var HugeiconsIcon = (h, { ref, color = "currentColor", size = 24, strokeWidth, absoluteStrokeWidth = false, className = "", altIcon, showAlt = false, icon, primaryColor, secondaryColor, disableSecondaryOpacity = false, ...rest }) => {
	const calculatedStrokeWidth = strokeWidth !== void 0 ? absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth : void 0;
	const strokeProps = calculatedStrokeWidth !== void 0 ? {
		strokeWidth: calculatedStrokeWidth,
		stroke: "currentColor"
	} : {};
	const attributes = attributesOf({
		...defaultAttributes,
		width: size,
		height: size,
		color: primaryColor || color,
		className,
		...strokeProps,
		...rest
	});
	const children = [...showAlt && altIcon ? altIcon : icon].sort(opacityOrder).map(([tag, attrs]) => {
		const isSecondaryPath = attrs.opacity !== void 0;
		const pathOpacity = isSecondaryPath && !disableSecondaryOpacity ? attrs.opacity : void 0;
		const fillProps = secondaryColor ? attrs.stroke !== void 0 ? { stroke: isSecondaryPath ? secondaryColor : primaryColor || color } : { fill: isSecondaryPath ? secondaryColor : primaryColor || color } : {};
		return h.el(tag).attrs(childAttributes({
			...attrs,
			...strokeProps,
			...fillProps,
			opacity: pathOpacity
		}));
	});
	let svg = h.svg.attrs(attributes);
	for (const name of Object.keys(eventNames)) {
		const handler = rest[name];
		if (handler !== void 0) svg = svg.on(eventNames[name], handler);
	}
	if (ref !== void 0) {
		if (typeof ref === "object") Equal.byReferenceUnsafe(ref);
		svg = svg.onMount(RefMount({ ref }));
	}
	return svg.children(children);
};
export { HugeiconsIcon };
