import { ValidationError } from '../ValidationError.ts'
import { ValidationErrors } from '../ValidationErrors.ts'
import { string } from '../schema/string.ts'

const makeValidationError = (value: unknown) =>
    new ValidationError({
        message: 'm',
        schema: (v: unknown): v is string => typeof v === 'string',
        value,
        name: undefined,
        parent: undefined,
        context: undefined as unknown as undefined,
    })

describe('ValidationErrors', () => {
    describe('generic constraint — tightened to ValidationError<unknown, unknown>', () => {
        it('accepts the default parameterization (ValidationError<unknown, unknown>)', () => {
            const e = makeValidationError('x')
            const errors = new ValidationErrors([e])
            expect(errors.errors).toEqual([e])
        })

        it('accepts same-declaration narrower parameterizations (consumer compat)', () => {
            const e = makeValidationError('x')
            const errors = new ValidationErrors<ValidationError<unknown, unknown>>([e])
            const [first] = errors.errors
            expect(first).toBe(e)
        })

        it('accepts narrower parameterizations pinned to a concrete schema guard', () => {
            const guard = string()
            const e = new ValidationError<string, string>({
                message: 'm',
                schema: guard,
                value: 'x',
                name: 'path.to.prop',
                parent: undefined,
                context: undefined as unknown as undefined,
            })
            const errors = new ValidationErrors<ValidationError<string, string>>([e])
            const [first] = errors.errors
            expect(first).toBe(e)
            expect(first?.path).toBe('path.to.prop')
        })

        it('accepts the iterator-based construction path with the tightened constraint', () => {
            const e = makeValidationError('x')
            const generator = (function* () {
                yield e
            })()
            const errors = new ValidationErrors(generator)
            expect(Array.from(errors)).toEqual([e])
        })

        it('rejects non-ValidationError error elements at compile time', () => {
            const plain = new TypeError('plain')
            expect(() => {
                // @ts-expect-error TypeError does not satisfy the ValidationError<unknown, unknown> constraint
                new ValidationErrors([plain])
            }).not.toThrow()
        })
    })
})
