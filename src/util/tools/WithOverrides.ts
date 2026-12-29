/**
 * Proxy object to override properties without losing its prototype
 * (e.g. DOM element getters or React synthetic event methods)
 *
 * @param target - Target object to override
 * @param overrides - Properties to override on the target
 */
export function withOverrides<
  TargetType extends object,
  OverridesType extends Partial<Record<keyof TargetType, unknown>>
>(
  target: TargetType,
  overrides: OverridesType
): Omit<TargetType, keyof OverridesType> & OverridesType

export function withOverrides(target: object, overrides: object) {
  return new Proxy(target, {
    get(target, property) {
      const value: unknown = Object.prototype.hasOwnProperty.call(
        overrides,
        property
      )
        ? Reflect.get(overrides, property)
        : Reflect.get(target, property)

      if (typeof value === 'function') {
        return (...args: unknown[]): unknown =>
          Reflect.apply(value, target, args)
      }

      return value
    }
  })
}
