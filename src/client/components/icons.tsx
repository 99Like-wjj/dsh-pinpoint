import React from "react";

type IconProps = { size?: number; className?: string };

function base(size: number, className?: string) {
  return { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": true, focusable: false } as const;
}

export function PinIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M9.6 2.2l4.2 4.2-1.4 1.4-.7-.7-2.1 2.1.6 2.1-1.2 1.2-2.8-2.8-2.9 2.9-.9-.9 2.9-2.9L2.5 6.6l1.2-1.2 2.1.6 2.1-2.1-.7-.7 1.4-1.4z", fill: "currentColor" }));
}

export function CloseIcon({ size = 12, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3.5 3.5l9 9m0-9l-9 9", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" }));
}

export function GripIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("circle", { cx: 5, cy: 4, r: 1.2, fill: "currentColor" }),
    React.createElement("circle", { cx: 11, cy: 4, r: 1.2, fill: "currentColor" }),
    React.createElement("circle", { cx: 5, cy: 8, r: 1.2, fill: "currentColor" }),
    React.createElement("circle", { cx: 11, cy: 8, r: 1.2, fill: "currentColor" }),
    React.createElement("circle", { cx: 5, cy: 12, r: 1.2, fill: "currentColor" }),
    React.createElement("circle", { cx: 11, cy: 12, r: 1.2, fill: "currentColor" }));
}

export function TrashIcon({ size = 12, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.6 8h5.8l.6-8", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" }));
}

export function ChevronIcon({ size = 12, open, className }: IconProps & { open?: boolean }) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: open ? "M3.5 6l4.5 4.5L12.5 6" : "M6 3.5L10.5 8 6 12.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }));
}

export function AdjustIcon({ size = 12, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M2.5 5h11M2.5 11h11", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" }),
    React.createElement("circle", { cx: 5.5, cy: 5, r: 1.8, fill: "currentColor" }),
    React.createElement("circle", { cx: 10.5, cy: 11, r: 1.8, fill: "currentColor" }));
}

export function SettingsIcon({ size = 16, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M8 1.8l5.2 2.6v3.9c0 2.9-2 5-5.2 6-3.2-1-5.2-3.1-5.2-6V4.4L8 1.8z", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }),
    React.createElement("circle", { cx: 8, cy: 7.4, r: 1.7, stroke: "currentColor", strokeWidth: 1.3 }));
}

export function CommentIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3 3.8h10a1 1 0 0 1 1 1v6.1a1 1 0 0 1-1 1H7.4L4.6 13.8v-1.9H3a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }),
    React.createElement("path", { d: "M5 6.7h6M5 9h4", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" }));
}

export function MoreIcon({ size = 16, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("circle", { cx: 3.5, cy: 8, r: 1.15, fill: "currentColor" }),
    React.createElement("circle", { cx: 8, cy: 8, r: 1.15, fill: "currentColor" }),
    React.createElement("circle", { cx: 12.5, cy: 8, r: 1.15, fill: "currentColor" }));
}

export function EditIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3 13l.7-3.2L10.9 2a1.1 1.1 0 0 1 1.6 0l1.5 1.5a1.1 1.1 0 0 1 0 1.6L6.8 12.3 3.6 13H3Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    React.createElement("path", { d: "M9.5 3.6l2.9 2.9", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" }));
}

export function EyeIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M1.7 8s2.1-4 6.3-4 6.3 4 6.3 4-2.1 4-6.3 4S1.7 8 1.7 8Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    React.createElement("circle", { cx: 8, cy: 8, r: 1.9, stroke: "currentColor", strokeWidth: 1.25 }));
}

export function EyeOffIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M2.3 2.3l11.4 11.4M1.7 8s2.1-4 6.3-4c1 0 1.9.2 2.7.5M13.8 9.4c.3-.5.5-.9.5-.9s-2.1 4-6.3 4c-.8 0-1.5-.1-2.1-.3", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" }));
}

export function SelectIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M4.5 2.2l7.2 5.3-3.1.6-1.6 3L4.5 2.2Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    React.createElement("path", { d: "M8.8 8.7l3.2 3.2", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" }));
}

export function RegionIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3 5V2.8h2.2M10.8 2.8H13V5M13 11v2.2h-2.2M5.2 13.2H3V11", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" }),
    React.createElement("rect", { x: 5.2, y: 5.2, width: 5.6, height: 5.6, rx: 1, stroke: "currentColor", strokeWidth: 1.15 }));
}

export function TextModeIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M3 3.5h10M8 3.5v9M5.8 12.5h4.4", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" }));
}

export function PenIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("path", { d: "M10.8 2.2l3 3-7.6 7.6-3.7.7.7-3.7 7.6-7.6Z", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round" }),
    React.createElement("path", { d: "M9.5 3.5l3 3", stroke: "currentColor", strokeWidth: 1.25 }));
}

export function GlobeIcon({ size = 14, className }: IconProps) {
  return React.createElement("svg", base(size, className),
    React.createElement("circle", { cx: 8, cy: 8, r: 5.8, stroke: "currentColor", strokeWidth: 1.25 }),
    React.createElement("path", { d: "M2.4 8h11.2M8 2.2c1.6 1.5 2.4 3.4 2.4 5.8S9.6 12.3 8 13.8M8 2.2C6.4 3.7 5.6 5.6 5.6 8s.8 4.3 2.4 5.8", stroke: "currentColor", strokeWidth: 1.1, strokeLinecap: "round" }));
}
