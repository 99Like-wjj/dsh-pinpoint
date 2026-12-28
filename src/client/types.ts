import type { ReactNode } from "react";

/** Minimal structural typings for the DSH 0.4.0-rc.1 client surfaces this plugin touches. */
export type Translate = (key: string, params?: Record<string, unknown>) => string;

export interface SlotsService {
  inject(name: string, callback: () => (() => void) | void): () => void;
  register(options: Record<string, unknown>, component: unknown): () => void;
}

export interface LocaleService {
  register(ns: string, dicts: Record<string, Record<string, string>>): () => void;
  bind(ns: string): Translate;
  subscribe?(listener: () => void): () => void;
}

/**
 * The subset of the Cordis client Context used by the plugin.
 * DSH services that are optional are read through ctx.get / ctx.inject and typed loosely.
 */
export interface PinpointContext {
  effect(fn: () => (() => void) | void, label?: string): (() => void) | void;
  inject(deps: string[], callback: (scope: PinpointContext) => void): () => void;
  slots: SlotsService;
  locale: LocaleService;
  get(name: string): unknown;
  sidebarRight?: SidebarRightLike;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface SnapshotSource<T> {
  getSnapshot(): T;
  subscribe(listener: () => void): () => void;
}

export interface SidebarTabLike {
  readonly id: string;
  readonly kind: string;
  readonly contentId: string;
  readonly title: string;
}

export interface SidebarRightLike {
  readonly mounted: SnapshotSource<string | undefined>;
  active(): SidebarTabLike | undefined;
  isExpanded(): boolean;
  openResource(address: string, options?: Record<string, unknown>): void;
  openTab(kind: string, options?: Record<string, unknown>): void;
  focus(tabId: string, options?: { reveal?: boolean }): void;
}

/** Electron webview element surface used by the browser adapter. */
export interface WebviewElementLike extends HTMLElement {
  loadURL?(url: string): Promise<void>;
  getURL?(): string;
  getTitle?(): string;
  reload?(): void;
  executeJavaScript?(code: string, userGesture?: boolean): Promise<unknown>;
  capturePage?(rect?: { x: number; y: number; width: number; height: number }): Promise<unknown>;
  isConnected: boolean;
}

export interface InterfaceToast {
  id: number;
  kind: "info" | "success" | "error";
  text: string;
}

export type UiNode = ReactNode;
