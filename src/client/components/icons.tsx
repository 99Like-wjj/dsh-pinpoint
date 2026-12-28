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
