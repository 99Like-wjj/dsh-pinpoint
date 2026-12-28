import React from "react";
import type { PinpointController } from "./controller";
import type { PinpointState } from "./state";

/** Subscribe a React component to the controller's external store. */
export function usePinpoint(controller: PinpointController): PinpointState {
  return React.useSyncExternalStore(controller.store.subscribe, controller.store.getSnapshot, controller.store.getSnapshot);
}

export function useStableCallback<T extends (...args: never[]) => unknown>(fn: T): T {
  const ref = React.useRef(fn);
  ref.current = fn;
  return React.useCallback(((...args: Parameters<T>) => ref.current(...args)) as T, []);
}
