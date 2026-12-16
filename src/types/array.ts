import type { LengthValidator, RequiredMarker, Validator } from './base'

export interface ArrayValidatorType<T> extends Validator<T[]>, LengthValidator<ArrayValidatorType<T>> {
  each: <U>(validator: Validator<U>) => this extends RequiredMarker ? ArrayValidatorType<U> & RequiredMarker : ArrayValidatorType<U>
  unique: () => this
}
