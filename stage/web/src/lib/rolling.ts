// "Rolling": the stage has a roll that the roll window has not finished showing. What the roll did (HP) is held back until it ends.
import { useRef, useSyncExternalStore } from 'react'

import type { Roll } from '@/lib/stage'

let played = 0
const listeners = new Set<() => void>()

/** The roll window calls this when it has shown every roll up to `seq`. */
export function markPlayed(seq: number): void {
  if (seq <= played) return
  played = seq
  listeners.forEach((l) => l())
}

/** True from the moment a roll is in the state until its window has closed. Computed in the render, so HP and the roll arrive together. */
export function useRolling(rolls: { seq: number }[] | undefined): boolean {
  const done = useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => void listeners.delete(l)
    },
    () => played,
  )
  return (rolls?.at(-1)?.seq ?? 0) > done
}

/** The value as it was before the roll, while `rolling`. */
export function useHeld<T>(value: T, rolling: boolean): T {
  const held = useRef(value)
  if (!rolling) held.current = value
  return held.current
}

const finished = new Set<(roll: Roll) => void>()

/** The roll window calls this when it has closed on a roll (or at once with the window off). */
export function rollDone(roll: Roll): void {
  finished.forEach((f) => f(roll))
}

/** Listen for finished rolls. The board plays the blow of an attack here. Returns the way to stop. */
export function onRollDone(f: (roll: Roll) => void): () => void {
  finished.add(f)
  return () => void finished.delete(f)
}
