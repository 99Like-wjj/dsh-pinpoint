import type { AnnotationItem, PendingBatch, PinpointSaveResponse } from "../shared/protocol";
export { pendingItems, sessionRevision } from "./state";
import { createId, renumberItems } from "../shared/sanitize";
import type { SentSnapshot, SessionSyncState } from "./state";

export interface SessionMap { [sessionId: string]: SessionSyncState }

export function createEmptySession(sessionId: string): SessionSyncState {
  return {
    sessionId,
    loaded: false,
    loading: false,
    batch: null,
    confirmed: null,
    syncing: false,
    dirty: false,
    error: null,
    lastSent: null,
    chatSeqs: [],
  };
}

/** Load a server batch (or null) into a session, remembering a recently sent batch when pending emptied. */
export function reduceLoaded(
  session: SessionSyncState,
  batch: PendingBatch | null,
  options: { rememberSent?: boolean; now?: number } = {},
): SessionSyncState {
  const nextBatch = batch && batch.items.length > 0 ? { ...batch, items: renumberItems(batch.items) } : null;
  let lastSent = session.lastSent;
  if (nextBatch === null && session.batch && session.batch.items.length > 0 && options.rememberSent !== false) {
    lastSent = snapshotOf(session.sessionId, session.batch, options.now ?? Date.now());
  }
  return {
    ...session,
    loaded: true,
    loading: false,
    batch: nextBatch,
    confirmed: nextBatch,
    dirty: false,
    error: null,
    lastSent,
  };
}

export function snapshotOf(sessionId: string, batch: PendingBatch, now = Date.now()): SentSnapshot {
  return {
    sessionId,
    batchId: batch.id,
    items: batch.items.map((item) => ({ ...item })),
    seqs: batch.items.map((item, index) => item.seq || index + 1),
    at: now,
  };
}

/**
 * Apply local items optimistically (renumbered). Returns a new session with dirty=true.
 * Empty items clear the optimistic batch while keeping confirmed for the DELETE CAS.
 */
export function reduceLocalItems(
  session: SessionSyncState,
  items: AnnotationItem[],
  input: { now?: number; makeBatchId?: () => string } = {},
): SessionSyncState {
  const now = input.now ?? Date.now();
  const makeBatchId = input.makeBatchId ?? (() => createId("batch"));
  const renumbered = renumberItems(items.map((item, index) => ({ ...item, seq: index + 1 })));
  let batch: PendingBatch | null;
  if (renumbered.length === 0) {
    batch = null;
  } else {
    const base = session.batch ?? session.confirmed;
    batch = {
      version: 1,
      id: base?.id ?? makeBatchId(),
      sessionId: session.sessionId,
      revision: base?.revision ?? 0,
      createdAt: base?.createdAt ?? now,
      updatedAt: now,
      items: renumbered,
    };
  }
  return { ...session, batch, dirty: true, error: null };
}

export function reduceSaveSuccess(session: SessionSyncState, response: PinpointSaveResponse, snapshotItems: AnnotationItem[]): SessionSyncState {
  const serverBatch = response.batch ? { ...response.batch, items: renumberItems(response.batch.items) } : null;
  const revision = typeof response.revision === "number" ? response.revision : serverBatch?.revision ?? 0;
  const confirmed = serverBatch ? { ...serverBatch, revision } : null;
  // Only overwrite the optimistic view when no newer local change is waiting.
  const sentKey = JSON.stringify(snapshotItems.map((item) => [item.id, item.comment, item.tweaks, item.seq]));
  const viewKey = JSON.stringify((session.batch?.items ?? []).map((item) => [item.id, item.comment, item.tweaks, item.seq]));
  const inSync = sentKey === viewKey;
  let batch = inSync ? confirmed : session.batch;
  if (batch && !inSync && confirmed) {
    batch = { ...batch, id: confirmed.id || batch.id, revision: confirmed.revision };
  }
  let lastSent = session.lastSent;
  if (!inSync && confirmed) {
    // pending stayed non-empty
  } else if (confirmed === null && session.batch && session.batch.items.length > 0) {
    lastSent = snapshotOf(session.sessionId, session.batch);
  }
  return {
    ...session,
    batch,
    confirmed,
    dirty: !inSync,
    error: null,
    lastSent,
  };
}

/** Server reports our revision is stale: adopt the latest server batch and surface a conflict. */
export function reduceConflict(session: SessionSyncState, latest: PendingBatch | null): SessionSyncState {
  return {
    ...session,
    batch: latest ? { ...latest, items: renumberItems(latest.items) } : null,
    confirmed: latest ? { ...latest, items: renumberItems(latest.items) } : null,
    dirty: false,
    error: { kind: "conflict", message: "conflict" },
  };
}

export function reduceSyncFailure(session: SessionSyncState, error: { kind: "load" | "save" | "delete" | "clear" | "conflict"; message: string }): SessionSyncState {
  return { ...session, batch: session.confirmed, dirty: false, error };
}

export function reduceLoadFailure(session: SessionSyncState, message: string): SessionSyncState {
  return { ...session, loading: false, loaded: false, error: { kind: "load", message } };
}

/** Snapshot passed into PUT: items + expectedRevision from the last confirmed state. */
export function buildSaveRequest(session: SessionSyncState): {
  sessionId: string;
  expectedRevision: number;
  id?: string;
  items: AnnotationItem[];
} {
  const batch = session.batch;
  const expectedRevision = session.confirmed?.revision ?? 0;
  const body: { sessionId: string; expectedRevision: number; id?: string; items: AnnotationItem[] } = {
    sessionId: session.sessionId,
    expectedRevision,
    items: batch ? batch.items : [],
  };
  const id = batch?.id ?? session.confirmed?.id;
  if (id) body.id = id;
  return body;
}

export function recordChatSeqs(session: SessionSyncState, seqs: number[]): SessionSyncState {
  const merged = Array.from(new Set([...session.chatSeqs, ...seqs])).sort((a, b) => a - b);
  return { ...session, chatSeqs: merged };
}

export function addLastSentSeqs(session: SessionSyncState, seqs: number[]): SessionSyncState {
  const existing = new Set(session.chatSeqs);
  for (const seq of seqs) existing.add(seq);
  return { ...session, chatSeqs: Array.from(existing).sort((a, b) => a - b) };
}

/** Valid reply-chip seqs: recently sent snapshot + seqs seen in sent chat cards for that session. */
export function validReplySeqs(session: SessionSyncState | undefined): number[] {
  if (!session) return [];
  const out = new Set<number>();
  for (const seq of session.lastSent?.seqs ?? []) out.add(seq);
  for (const seq of session.chatSeqs) out.add(seq);
  return Array.from(out).sort((a, b) => a - b);
}

/** Screenshot policy shared with Host: always -> everything with a screenshot; region-only -> region annotations only. */
export function shouldAttachScreenshot(kind: AnnotationItem["kind"], policy: "always" | "region-only"): boolean {
  if (policy === "region-only") return kind === "region";
  return true;
}

export function selectScreenshotItems(items: AnnotationItem[], policy: "always" | "region-only", maxImages = 5): AnnotationItem[] {
  const out: AnnotationItem[] = [];
  for (const item of items) {
    if (!item.screenshot) continue;
    if (!shouldAttachScreenshot(item.kind, policy)) continue;
    out.push(item);
    if (out.length >= maxImages) break;
  }
  return out;
}

export class ExternalStore<T> {
  private state: T;
  private readonly listeners = new Set<() => void>();
  constructor(initial: T) { this.state = initial; }

  readonly getSnapshot = (): T => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  setState(next: T): void {
    if (Object.is(next, this.state)) return;
    this.state = next;
    for (const listener of [...this.listeners]) {
      try { listener(); } catch { /* a broken React subscriber must not stop others */ }
    }
  }

  update(updater: (state: T) => T): void {
    this.setState(updater(this.state));
  }

  clearListenersForTests(): void { this.listeners.clear(); }
}
