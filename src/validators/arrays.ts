import type { ArrayValidatorType, RequiredMarker, ValidationNames, Validator } from '../types'
import { BaseValidator } from './base'

export class ArrayValidator<T> extends BaseValidator<T[]> implements ArrayValidatorType<T> {
  public name: ValidationNames = 'array'

  constructor() {
    super()
    this.addRule({
      name: 'array',
      test: (value: unknown): value is T[] => Array.isArray(value),
      message: 'Must be an array',
    })
  }

  min(length: number): this {
    return this.addRule({
      name: 'min',
      test: (value: T[]) => {
        if (value === null || value === undefined)
          return false
        return value.length >= length
      },
      message: 'Must have at least {length} items',
      params: { length },
    })
  }

  max(length: number): this {
    return this.addRule({
      name: 'max',
      test: (value: T[]) => {
        if (value === null || value === undefined)
          return false
        return value.length <= length
      },
      message: 'Must have at most {length} items',
      params: { length },
    })
  }

  length(length: number): this {
    return this.addRule({
      name: 'length',
      test: (value: T[]) => {
        if (value === null || value === undefined)
          return false
        return value.length === length
      },
      message: 'Must have exactly {length} items',
      params: { length },
    })
  }

  each<U>(validator: Validator<U>): this extends RequiredMarker ? ArrayValidator<U> & RequiredMarker : ArrayValidator<U> {
    this.addRule({
      name: 'each',
      test: (value: T[]) => {
        if (value === null || value === undefined)
          return false
        return value.every(item => validator.test(item as unknown as U))
      },
      message: 'Each item in array is invalid',
    })
    return this as unknown as this extends RequiredMarker ? ArrayValidator<U> & RequiredMarker : ArrayValidator<U>
  }

  unique(): this {
    return this.addRule({
      name: 'unique',
      test: (value: T[]) => {
        if (value === null || value === undefined)
          return false
        const seen = new Set()
        return value.every((item) => {
          const key = JSON.stringify(item)
          if (seen.has(key))
            return false
          seen.add(key)
          return true
        })
      },
      message: 'Array must contain unique values',
    })
  }
}

export function array<T = unknown>(): ArrayValidator<T> {
  return new ArrayValidator<T>()
}
