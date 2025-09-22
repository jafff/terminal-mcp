/**
 * A type that can be either a string identifier or, when expanded,
 * an object of type T.
 */
export type Expandable<T> = T | string

export function isExpanded<T>(value: Expandable<T>): value is T {
  return typeof value === 'object'
}

export interface ExpandableRequest<T extends string> {
  expand?: T
}
