import type { IsRequired, RequiredMarker, Validator } from './base'

export type ValidatorShape = Readonly<Record<string, Validator<any>>>

export type InferShape<TSchema extends ValidatorShape> = {
  -readonly [K in keyof TSchema]: TSchema[K] extends Validator<infer TValue> ? TValue : never
}

/**
 * Like `InferShape`, but distinguishes `.required()` keys from optional keys
 * using `IsRequired<T>`.
 */
export type InferRequiredShape<TSchema extends ValidatorShape> = {
  -readonly [K in keyof TSchema as IsRequired<TSchema[K]> extends true ? K : never]:
    TSchema[K] extends Validator<infer TValue> ? TValue : never
} & {
  -readonly [K in keyof TSchema as IsRequired<TSchema[K]> extends true ? never : K]?:
    TSchema[K] extends Validator<infer TValue> ? TValue : never
}

export interface ObjectValidatorType<T extends Record<string, unknown>> extends Validator<T> {
  shape: <const TSchema extends ValidatorShape>(schema: TSchema) => this extends RequiredMarker ? ObjectValidatorType<InferShape<TSchema>> & RequiredMarker : ObjectValidatorType<InferShape<TSchema>>
  strict: (strict?: boolean) => this
}
