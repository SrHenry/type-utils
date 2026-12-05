import type ValidationError from './ValidationError.ts'

import { createDefaultGenerator } from '../helpers/createDefaultGenerator.ts'
import { getIterableObjectOrDefault } from '../helpers/getIterableObjectOrDefault.ts'
import { stringifyErrors } from './helpers/stringifyErrors.ts'

export class ValidationErrors<
    T extends ValidationError<unknown, unknown> = ValidationError<unknown, unknown>,
> extends Error {
    readonly #generator: IterableIterator<T>
    readonly #errors: T[]

    public constructor(errors: T[])
    public constructor(generator: IterableIterator<T>)
    public constructor(iterator: Iterator<T>)

    public constructor(errors: Iterator<T> | IterableIterator<T> | T[]) {
        if (!Array.isArray(errors)) {
            super()
            this.#errors = []
            this.#generator = getIterableObjectOrDefault(errors)

            return
        }

        super(stringifyErrors(errors))
        this.#generator = createDefaultGenerator()
        this.#errors = errors
    }

    public get errors(): T[] {
        Array.from(this.#generator).forEach(error => {
            this.#errors.push(error)
        })
        return this.#errors
    }

    public [Symbol.iterator](): ArrayIterator<T> {
        return this.errors[Symbol.iterator]()
    }

    public toJSON() {
        return this.errors.map(e => e.toJSON())
    }
    public override toString(): string {
        return stringifyErrors(this.errors)
    }
    // biome-ignore lint/suspicious/noConfusingVoidType: Symbol.toPrimitive requires string | void return
    public toPrimitive(hint: TypeOfTag): string | void {
        if (hint === 'string') return this.toString()
    }
}
