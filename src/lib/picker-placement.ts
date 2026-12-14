import { safeAreaInsets } from "./safe-area";

export type Box = { left: number; right: number; top: number; bottom: number };
export type Size = { width: number; height: number };
export type Insets = { top: number; right: number; bottom: number; left: number };
export type Viewport = Size & { insets?: Insets };
export type PickerSide = { vertical: "below" | "above"; edge: "left" | "right" };

export interface PickerPlacement extends PickerSide {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
  origin: string;
}

export const PICKER_GAP = 6;
export const PICKER_MARGIN = 8;
export const PICKER_MAX_HEIGHT = 480;

export function pickerViewport(): Viewport {
  return { width: window.innerWidth, height: window.innerHeight, insets: safeAreaInsets() };
}

const NO_INSETS: Insets = { top: 0, right: 0, bottom: 0, left: 0 };

export function pickerPlacement(anchor: Box, menu: Size, viewport: Viewport, locked?: PickerSide, tallest = PICKER_MAX_HEIGHT): PickerPlacement {
  const inset = viewport.insets ?? NO_INSETS;
  const first = PICKER_MARGIN + inset.left;
  const last = viewport.width - PICKER_MARGIN - inset.right;
  const edge = locked?.edge ?? ((anchor.left + anchor.right) / 2 > viewport.width / 2 ? "right" : "left");
  const width = Math.max(0, Math.min(menu.width, last - first));
  const wanted = edge === "right" ? anchor.right - width : anchor.left;
  const left = Math.min(Math.max(wanted, first), Math.max(first, last - width));
  const below = viewport.height - inset.bottom - anchor.bottom - PICKER_GAP - PICKER_MARGIN;
  const above = anchor.top - inset.top - PICKER_GAP - PICKER_MARGIN;
  const vertical = locked?.vertical ?? (menu.height <= below || below >= above ? "below" : "above");
  const maxHeight = Math.max(0, Math.min(tallest, vertical === "below" ? below : above));
  const origin = `${vertical === "below" ? "top" : "bottom"} ${edge}`;
  return vertical === "below"
    ? { vertical, edge, left, width, top: anchor.bottom + PICKER_GAP, maxHeight, origin }
    : { vertical, edge, left, width, bottom: viewport.height - anchor.top + PICKER_GAP, maxHeight, origin };
}
