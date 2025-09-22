/**
 * DeepPartial is a type similar to Partial. but it makes all
 * properties of an object optional recursively.
 * @param T The type of the object to make partial.
 * @returns The partial object.
 */
export type DeepPartial<T> = T extends object ? {
  [P in keyof T]?: DeepPartial<T[P]>;
} : T
