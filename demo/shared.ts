import {
  AccessIcon,
  AirpodIcon,
  Alert01Icon,
  AngelIcon,
  ArchiveXIcon,
  ArrowBigRightDashIcon,
  BaseballBatIcon,
  Home01Icon
} from "@hugeicons/core-free-icons"

export const gallery = [
  { name: "home", icon: Home01Icon },
  { name: "alert", icon: Alert01Icon },
  { name: "two-tone", icon: ArrowBigRightDashIcon },
  { name: "filled", icon: AccessIcon },
  { name: "ellipse", icon: AngelIcon },
  { name: "rect", icon: AirpodIcon },
  { name: "transform", icon: BaseballBatIcon },
  { name: "fill rule", icon: ArchiveXIcon }
] as const

export const rows = [
  { label: "default", props: {} },
  { label: "size 32", props: { size: 32 } },
  { label: "stroke 2.5", props: { size: 32, strokeWidth: 2.5 } },
  { label: "absolute stroke", props: { size: 40, strokeWidth: 1, absoluteStrokeWidth: true } },
  { label: "colors", props: { size: 32, primaryColor: "#0b5fff", secondaryColor: "#ff8a00" } },
  { label: "no secondary opacity", props: { size: 32, primaryColor: "#0b5fff", secondaryColor: "#ff8a00", disableSecondaryOpacity: true } },
  { label: "styled", props: { size: 32, className: "tilt", style: { transform: "rotate(12deg)", opacity: 0.7, marginLeft: 4 } } },
  { label: "accessible", props: { size: 32, role: "img", "aria-label": "icon", "data-slot": "icon" } }
] as const

export const darkColors = { color: "#e6edf3", background: "#0d1117" }
export const lightColors = { color: "#1f2328", background: "#ffffff" }

export const pageCss = `
body { margin: 0; font: 14px/1.4 system-ui, sans-serif; }
.demo { padding: 12px; width: 620px; }
.demo button { font: inherit; margin-bottom: 8px; }
.row { display: flex; align-items: center; gap: 8px; margin: 4px 0; }
.row b { width: 140px; font-weight: 500; }
.tilt { background: #f3f4f6; }
`
