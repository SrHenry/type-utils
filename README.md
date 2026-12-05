# Type Utils

[npm]: https://npmjs.com/package/@srhenry/type-utils

> Type utilities module for Typescript and also Javascript. It can secure your application from invalid data being pushed inside and breaking things as it can shape and model your data to prevent invalid data. Check out the documentation for further details.

<div align="center">

[![GitHub](https://badgen.net/badge/icon/github?icon=github&label)](https://github.com/SrHenry/type-utils)
[![Npm package version](https://badgen.net/npm/v/@srhenry/type-utils)][npm]
[![Npm package total downloads](https://badgen.net/npm/dt/@srhenry/type-utils)][npm]
[![Npm package license](https://badgen.net/npm/license/@srhenry/type-utils)][npm]
[![Biome](https://badgen.net/badge/lint/Biome/60a5fa?icon=techreport)](https://biomejs.dev)
[![Vitest](https://badgen.net/badge/tested%20with/Vitest/6da13f)](https://vitest.dev)

</div>

## Table of Contents

- [Installing](#installing)
- [Docs](#docs)
- [Schema types](#schema-types)
- [Schema helpers](#schema-helpers)
- [Validation rules](#validation-rules)
- [Standard Schema Interop](#standard-schema-interop)
- [Available validations](#available-validations)
- [Match Pattern](#match-pattern)
- [Util types](#util-types)
- [Experimental Features](#experimental-features)

## Installing

With NPM:

```bash
npm install @srhenry/type-utils --save
```

With Yarn:

```bash
yarn add @srhenry/type-utils
```

## Docs

> [See: API - Github Pages](https://srhenry.github.io/type-utils)

### Schema types

#### [`Schema.string`](https://srhenry.github.io/type-utils/variables/string.html)

It represents a string to typescript's type infers and runtime validation

```typescript
import { string } from '@srhenry/type-utils'

const isString = string() //any string
const isAvocadoString = string('avocado') //specific string
const isPatternString = string(/goo+gle/) //pattern/RegExp matched string
```

Supports the fluent `.max()`, `.min()`, `.regex()`, `.nonEmpty()`, `.url()`, `.email()`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.number`](https://srhenry.github.io/type-utils/variables/number.html)

It represents a number to typescript's type infers and runtime validation

```typescript
import { number } from '@srhenry/type-utils'

const isNumber = number()
```

Supports the fluent `.nonZero()`, `.max()`, `.min()`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.boolean`](https://srhenry.github.io/type-utils/variables/boolean.html)

It represents a number to typescript's type infers and runtime validation

```typescript
import { boolean } from '@srhenry/type-utils'

const isBoolean = boolean()
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.object`](https://srhenry.github.io/type-utils/variables/object.html)

It represents a well defined object to typescript's type infers and runtime validation, which its properties are also described using the Schema helpers

```typescript
import { object, string, number } from '@srhenry/type-utils'

const isMyObject = object({
    foo: string(),
    bar: number(),
})
```

Use `.strict()` to reject objects containing keys not declared in the tree:

```typescript
import { object, string, number } from '@srhenry/type-utils'

const isUser = object({
    id: number(),
    name: string(),
}).strict()

isUser({ id: 1, name: 'Alice' }) // true
isUser({ id: 1, name: 'Alice', age: 30 }) // false — 'age' is not declared
```

Supports the fluent `.strict()`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.array`](https://srhenry.github.io/type-utils/variables/array.html)

It represents an array to typescript's type infers and runtime validation, which its items can also be described using the Schema helpers

```typescript
import { array, string, object } from '@srhenry/type-utils'

const isArray = array() // array of anything
const isMyArray = array(string()) // array of strings
const isMyObjArray = array(object({ foo: string('bar') }))
const isMyObjArray2 = array({ foo: string('bar') })
```

Supports the fluent `.max()`, `.min()`, `.unique()`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.tuple`](https://srhenry.github.io/type-utils/variables/tuple.html)

It represents a fixed-length tuple to typescript's type infers and runtime validation. Each element is validated by its own schema.

```typescript
import { tuple, string, number } from '@srhenry/type-utils'

const isTuple = tuple(string(), number(), string())
// TypeGuard<[string, number, string]>

// Also accepts an array of schemas:
const isPoint = tuple([number(), number()])
// TypeGuard<[number, number]>
```

Tuples support `StandardSchemaV1` inputs as entries and the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.record`](https://srhenry.github.io/type-utils/variables/record.html)

It represents a record (key-value map) to typescript's type infers and runtime validation. Key and value guards can be specified for type-safe records.

```typescript
import { record, string, number } from '@srhenry/type-utils'

const isRecord = record() // Record<string, any>
const isStringMap = record(string(), string()) // Record<string, string>
const isNumKeyed = record(number(), number()) // Record<number, number>
```

Records support `string | number | symbol` key types, `StandardSchemaV1` inputs for key/value guards, and the fluent `.nonEmpty()`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.symbol`](https://srhenry.github.io/type-utils/variables/symbol.html)

It represents a symbol to typescript's type infers and runtime validation

```typescript
import { symbol } from '@srhenry/type-utils'

const isSymbol = symbol()
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.bigint`](https://srhenry.github.io/type-utils/variables/bigint.html)

It represents a `bigint` to typescript's type infers and runtime validation.

```typescript
import { bigint } from '@srhenry/type-utils'

const isBigint = bigint()
const isPositiveBigint = bigint().min(0n)
const isNonZeroBigint = bigint().nonZero()
```

Supports the fluent `.nonZero()`, `.max(n: bigint)`, `.min(n: bigint)`, `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.asEnum`](https://srhenry.github.io/type-utils/variables/asEnum.html)

It represents a closed switch values to typescript's type infers and runtime validation. It ensures your value is one of the values given in params.

```typescript
import { asEnum } from "@srhenry/type-utils"

enum Status {
  ready: 1,
  running: 2,
  stopped: 3,
}

const validStatus = [...Object.keys(Status)] as (keyof typeof Status)[]

const isStatus = asEnum(validStatus)
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.asNull`](https://srhenry.github.io/type-utils/variables/asNull.html)

It represents a null literal to typescript's type infers and runtime validation.

```typescript
import { asNull } from '@srhenry/type-utils'

const isNull = asNull()
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.asUndefined`](https://srhenry.github.io/type-utils/variables/asUndefined.html)

It represents an `undefined` literal to typescript's type infers and runtime validation.

```typescript
import { asUndefined } from '@srhenry/type-utils'

const isUndefined = asUndefined()
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.primitive`](https://srhenry.github.io/type-utils/variables/primitive.html)

It represents a primitive values (such as string, number, boolean, symbol, null, undefined) to typescript's type infers and runtime validation.

```typescript
import { primitive } from '@srhenry/type-utils'

const isSymbol = primitive()
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.any`](https://srhenry.github.io/type-utils/variables/any.html)

It represents a 'any' value to typescript's type infers and runtime validation. It does nothing to validate a narrowed type but can be useful to improve readability in more complex schemas.

```typescript
import { any, object } from '@srhenry/type-utils'

const isAny = any()
const objectHasFoo = object({ foo: isAny }) //it checks if is object and if has `foo` property but doesn't care checking its type
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### `Schema.optional`

> Since [`v0.5.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.5.0), this method was removed, but also embeded in all exported schemas.

> Since [`v0.6.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.6.0), this method was replaced to be a property in the returned type guard instead of a property of the schema.

It represents a optional value to typescript's type infers and runtime validation. You can access this schema by acessing the `.optional` property in the desired optional schema:

```typescript
import { object, string, number } from '@srhenry/type-utils'

const objectMaybeHasFoo = object({
    foo: string().optional(),
    bar: number().optional(),
})
// it checks if is object and if has `foo`.
// if it has `foo` then check if it is string or undefined,
// if it hasn't then pass anyway as it is optional property.
```

When using `object<T>({...})`, include every key from `T` in the schema tree. Optional
properties in `T` must still be present in the tree with `.optional()` so the runtime validator
knows which properties may be omitted:

```typescript
import { object, string } from '@srhenry/type-utils'

interface Item {
    id: string
    name?: string
}

const isItem = object<Item>({
    id: string(),
    name: string().optional(),
})

isItem({ id: 'item-1' }) // true
```

### Schema helpers

#### [`Schema.and`](https://srhenry.github.io/type-utils/variables/and.html)

It creates an intersection between two schemas.

```typescript
import { object, string, and } from '@srhenry/type-utils'

const hasFoo = object({ foo: string() })
const hasBar = object({ bar: string() })
const isSomething = and(hasFoo, hasBar)
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.or`](https://srhenry.github.io/type-utils/variables/or.html)

It creates an union between two schemas.

```typescript
import { string, boolean, or } from '@srhenry/type-utils'

const isString = string()
const isBool = boolean()
const isSomething = or(isString, isBool)
```

Supports the fluent `.optional()`, `.validator()`, `.use()`, and `.toStandardSchema()` APIs.

#### [`Schema.useSchema`](https://srhenry.github.io/type-utils/variables/useSchema.html)

It wraps a schema (just to improve readability).

```typescript
import { object, string, array, useSchema } from '@srhenry/type-utils'

const hasFoo = object({ foo: string() })
const isFooArray = array(useSchema(hasFoo))
```

### Validation rules

#### [`Number.nonZero`](https://srhenry.github.io/type-utils/variables/NumberRules.html#nonzero)

It constraints a number to be different from 0.

```typescript
import { number } from '@srhenry/type-utils'

const isNonZeroNumber = number().nonZero()
```

#### [`Number.max`](https://srhenry.github.io/type-utils/variables/NumberRules.html#max)

It constraints a number to be lesser than a given number.

```typescript
import { number } from '@srhenry/type-utils'

const isNonZeroNumber = number().max(255)
```

#### [`Number.min`](https://srhenry.github.io/type-utils/variables/NumberRules.html#min)

It constraints a number to be greater than a given number.

```typescript
import { number } from '@srhenry/type-utils'

const isNonZeroNumber = number().min(1)
```

#### [`Array.max`](https://srhenry.github.io/type-utils/variables/ArrayRules.html#max)

It constraints an array's size to be lesser than a given number.

```typescript
import { array, any } from '@srhenry/type-utils'

const isArray = array(any()).max(25)
```

#### [`Array.min`](https://srhenry.github.io/type-utils/variables/ArrayRules.html#min)

It constraints an array's size to be greater than a given number.

```typescript
import { array, any } from '@srhenry/type-utils'

const isArray = array(any()).min(2)
```

#### [`Array.unique`](https://srhenry.github.io/type-utils/variables/ArrayRules.html#unique)

It constraints an array to contain only distinct values, failling if a duplicate is found.

```typescript
import { array, string } from '@srhenry/type-utils'

const isArray = array(string()).unique()
```

#### [`String.max`](https://srhenry.github.io/type-utils/variables/StringRules.html#max)

It constraints a string's size to be lesser than a given number.

```typescript
import { string } from '@srhenry/type-utils'

const isString = string().max(60)
```

#### [`String.min`](https://srhenry.github.io/type-utils/variables/StringRules.html#min)

It constraints a string's size to be greater than a given number.

```typescript
import { string } from '@srhenry/type-utils'

const isString = string().min(10)
```

#### [`String.regex`](https://srhenry.github.io/type-utils/variables/StringRules.html#regex)

It constraints a string to match a given pattern (regular expression).

```typescript
import { string } from '@srhenry/type-utils'

const isNumericString = string(/[0-9]+/)
// or using fluent pattern:
const isNumericString2 = string().regex(/[0-9]+/)
```

#### [`String.nonEmpty`](https://srhenry.github.io/type-utils/variables/StringRules.html#nonEmpty)

It constraints a string's size to be greater than 0.

```typescript
import { string } from '@srhenry/type-utils'

const isString = string().nonEmpty()
```

#### [`String.url`](https://srhenry.github.io/type-utils/variables/StringRules.html#url)

It constraints a string to be a valid url representation.

```typescript
import { string } from '@srhenry/type-utils'

const isStringUrl = string().url()
```

#### [`String.email`](https://srhenry.github.io/type-utils/variables/StringRules.html#email)

It constraints a string to be a valid email representation.

```typescript
import { string } from '@srhenry/type-utils'

const isStringEmail = string().email()
```

#### [`Record.nonEmpty`](https://srhenry.github.io/type-utils/variables/RecordRules.html#nonEmpty)

It constrains a record to not be empty.

```typescript
import { record } from '@srhenry/type-utils'

const isNonEmptyRecord = record().nonEmpty()
```

#### [`BigInt.nonZero`](https://srhenry.github.io/type-utils/variables/BigIntRules.html#nonZero)

It constraints a bigint to be different from 0n.

```typescript
import { bigint } from '@srhenry/type-utils'

const isNonZeroBigint = bigint().nonZero()
```

#### [`BigInt.max`](https://srhenry.github.io/type-utils/variables/BigIntRules.html#max)

It constraints a bigint to be lesser than or equal to a given bigint.

```typescript
import { bigint } from '@srhenry/type-utils'

const isMaxBigint = bigint().max(100n)
```

#### [`BigInt.min`](https://srhenry.github.io/type-utils/variables/BigIntRules.html#min)

It constraints a bigint to be greater than or equal to a given bigint.

```typescript
import { bigint } from '@srhenry/type-utils'

const isMinBigint = bigint().min(1n)
```

#### `Schema.use`

> Since [`v0.6.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.6.0)

It allows you to create custom validation rules to be used in schemas.

```typescript
import { string, createRule } from '@srhenry/type-utils'

const StringNumber = createRule({
    name: 'Custom.StringNumber',
    message: 'number',
    handler: (value: string) => () => !Number.isNaN(Number(value)),
})

const isStringNumber = string().use(StringNumber())
```

#### `Schema.validator`

> Since [`v0.6.1`](https://github.com/SrHenry/type-utils/releases/tag/v0.6.1)

It allows you to get a validator instance to validate a value against the schema. By default, the validator throws on failure. Pass `false` to get a `Result<T, ValidationErrors>` tuple instead.

```typescript
import { string, object } from '@srhenry/type-utils'

const validator = object({ name: string().min(1) }).validator()
validator({ name: 'Alice' }) // { name: 'Alice' } — passes, returns the value
validator({ name: '' }) // throws ValidationErrors

const softValidator = object({ name: string().min(1) }).validator(false)
const [err, value] = softValidator({ name: 'Alice' }) // err=null, value={ name: 'Alice' }
const [err2, value2] = softValidator({ name: '' }) // err2=ValidationErrors(...), value2=null

// Also available as .validate on the validator (pass false to get a Result tuple
// even from the throwing validator):
const [err3, value3] = validator.validate({ name: 'Bob' }, false)
```

> Since [`v0.9.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.9.0), the no-throw branch returns a tuple `Result<T, ValidationErrors>` instead of `T | ValidationErrors`. Use the `isOk`/`isErr` helpers from `@srhenry/type-utils` to narrow the result ergonomically:

```typescript
import { string, isOk, isErr } from '@srhenry/type-utils'

const validate = string().min(3).validator(false)
const result = validate('ab')
if (isErr(result)) {
    console.error(result[0]) // ValidationErrors
} else {
    console.log(result[1]) // string
}
```

### Standard Schema Interop

> Since [`v0.7.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.7.0)

type-utils implements the [Standard Schema v1](https://github.com/standard-schema/standard-schema) specification for interoperability with other validation libraries (Zod, Valibot, ArkType, etc.).

```typescript
import {
    toStandardSchema,
    fromStandardSchema,
    normalizeSchema,
    isStandardSchema,
} from '@srhenry/type-utils/standard-schema'
import type { StandardSchemaV1, InferInput, InferOutput } from '@srhenry/type-utils/standard-schema'
```

#### [`toStandardSchema(guard)`](https://srhenry.github.io/type-utils/functions/toStandardSchema.html)

Converts a `TypeGuard<T>` into a `StandardSchemaV1<T, T>`. Also available as a fluent method on all schemas:

```typescript
import { string } from '@srhenry/type-utils'
import { toStandardSchema } from '@srhenry/type-utils/standard-schema'

const guard = string()
const standard = toStandardSchema(guard)
// or using the fluent API:
const standard2 = string().toStandardSchema()

const result = standard['~standard'].validate('hello')
// { success: true, value: 'hello' }
```

#### [`fromStandardSchema(schema)`](https://srhenry.github.io/type-utils/functions/fromStandardSchema.html)

Converts a `StandardSchemaV1<Input>` into a synchronous `TypeGuard<Input>`. Throws if the external schema's `validate()` returns a `Promise` (async schemas cannot be converted to synchronous type guards).

```typescript
import { fromStandardSchema } from '@srhenry/type-utils/standard-schema'
import { z } from 'zod'

const zodString = z.string()
const guard = fromStandardSchema(zodString)
// TypeGuard<string>
```

#### [`normalizeSchema(schema)`](https://srhenry.github.io/type-utils/functions/normalizeSchema.html)

Accepts either a `TypeGuard<T>` or a `StandardSchemaV1<T, T>` and returns a `TypeGuard<T>`. Useful when building APIs that accept both type-utils guards and external Standard Schema validators:

```typescript
import { normalizeSchema } from '@srhenry/type-utils/standard-schema'
import { object, string } from '@srhenry/type-utils'
import { z } from 'zod'

const schema = object({
    name: normalizeSchema(string()),
    age: normalizeSchema(z.number()),
})
```

#### [`isStandardSchema(value)`](https://srhenry.github.io/type-utils/functions/isStandardSchema.html)

Type guard that checks if a value implements the `StandardSchemaV1` interface (has the `'~standard'` property).

#### [`isNativeSchema(value)`](https://srhenry.github.io/type-utils/functions/isNativeSchema.html)

Type guard that checks if a value is a native type-utils `TypeGuard<T>` (has internal struct metadata). Useful for distinguishing type-utils guards from external Standard Schema validators:

```typescript
import { string, isNativeSchema } from '@srhenry/type-utils'
import { isStandardSchema } from '@srhenry/type-utils/standard-schema'

const guard = string()
isNativeSchema(guard) // true
isStandardSchema(guard) // true (type-utils guards also implement Standard Schema)

import { z } from 'zod'
isNativeSchema(z.string()) // false
isStandardSchema(z.string()) // true
```

#### [`StandardSchemaV1` type](https://srhenry.github.io/type-utils/types/StandardSchemaV1.html)

The core type representing a Standard Schema v1 compliant validator. Includes the `StandardSchemaV1` namespace with `Props`, `Result`, `SuccessResult`, `FailureResult`, `Issue`, and `Options` types. Utility types `InferInput<T>` and `InferOutput<T>` extract the input/output types from a `StandardSchemaV1`.

### Available validations

#### [`is`](https://srhenry.github.io/type-utils/functions/is.html)

It checks a given value against a given schema or validator and return true if schema matches the value, otherwise return false.

```typescript
import { string, is } from '@srhenry/type-utils'

//...
if (is(value, string())) {
    // value is string
} else {
    // value is not a string
}
```

#### [`ensureInterface`](https://srhenry.github.io/type-utils/functions/ensureInterface.html)

It checks a given value against a given schema or validator and returns the checked value with schema inferred type if schema matches the value or throws an error if schema didn't match the value. Pretty clean to use with destructuring pattern.

```typescript
import { object, number, string, ensureInterface } from '@srhenry/type-utils'

//...
const { foo, bar } = ensureInterface(value, object({
    foo: number(),
    bar: string(),
}) //It throws an error if validation fails!

console.log('foo', foo) // foo
console.log('bar', bar) // bar
```

_**NOTE:** You can use schema directly to validate a value._

```typescript
import { object, number } from "@srhenry/type-utils"

const hasFoo = object({ foo: number() }))

//...
if (hasFoo(obj)) {
  // obj is object and contains a string property named `foo`
} else {
  // obj don't have a `foo` property of type string
}
```

### Match Pattern

#### [`match()`](https://srhenry.github.io/type-utils/functions/match.html)

Create a new reusable pattern matcher object or an inline pattern matcher object for a given value.

Reusable matcher example:

```typescript
import { match, object, string, array, pick } from '@srhenry/type-utils'

const matcher = match()
    .with(object({ foo: string().min(3) }), obj => `Foo is valid: '${obj.foo}'`)
    .with(string().nonEmpty(), str => `String is valid: '${str}'`)
    .default(() => {
        throw new TypeError('😭')
    })

matcher.exec('foo') //String is valid: 'foo'
matcher.exec({ foo: 'bar' }) //Foo is valid: 'bar'
matcher.exec({ foo: 'ba' }) //TypeError: 😭
matcher.exec('') //TypeError: 😭
```

Inline matcher example:

```typescript
import { match, object, string, array, pick } from '@srhenry/type-utils'

//API endpoint processing example:
const { data } = payload

const responses = await Promise.allSettled(
    match(data)
        .with(object({ events: array() }), ({ events }) =>
            events.map(e =>
                match(e)
                    .with(
                        object({ type: string('USER_EVENT'), uid: string() }),
                        ({ type: _, uid, ...data }) => UserEvent.send({ from: uid, ...data })
                    )
                    .with(object({ type: string('SYSTEM_EVENT') }), ({ type: _, ...data }) =>
                        SystemEvent.process({ ...data })
                    )
                    .default(() => null)
                    .exec()
            )
        )
        .default(() => [])
        .exec()
        .filter(Boolean)
).then(results =>
    results.map(result =>
        match(result)
            .with(object({ status: string('fulfilled') }), ({ value }) => parseToResponse(value))
            .with(object({ status: string('rejected') }), ({ reason }) => {
                log.error('Event processing failed:', reason)

                // Guard arbitrary rejection values — Promise.allSettled rejects can be
                // undefined, null, or any primitive; safe-read .type only after type check.
                if (
                    reason === null ||
                    typeof reason !== 'object' ||
                    !('type' in (reason as Record<PropertyKey, unknown>))
                )
                    return reason

                switch ((reason as { type: PropertyKey }).type) {
                    case 'UserEventError':
                        //specific handling for user event errors
                        return UserEventError.from(reason)
                        break
                    case 'SystemError':
                        //specific handling for system event errors
                        return SystemError.from(reason)
                        break

                    default:
                        return reason
                }
            })
            .exec()
    )
)

return new JsonResponse({ success: true, event_responses: responses }) //formatted response
```

### `Util Types`

#### [`Fn`](https://srhenry.github.io/type-utils/types/Fn.html)

It represents a synchronous function type.
It has two type parameters: the first is a tuple representing the function parameters types, and the second is the return type of the function.

```typescript
import type { Fn } from '@srhenry/type-utils'

declare const fn: Fn<[number, number], number> // fn: (arg_0: number, arg_1: number) => number
```

#### [`AsyncFn`](https://srhenry.github.io/type-utils/types/AsyncFn.html)

It represents an asynchronous function type.
It has two type parameters: the first is a tuple representing the function parameters types, and the second is the resolved return type of the function.

```typescript
import type { AsyncFn } from '@srhenry/type-utils'

declare const fn: AsyncFn<[number, number], number> // fn: (arg_0: number, arg_1: number) => Promise<number>
```

#### [`Action`](https://srhenry.github.io/type-utils/types/Action.html)

It represents a synchronous function type that does not return any value (void).
It has one type parameter: a tuple representing the function parameters type.

```typescript
import type { Action } from '@srhenry/type-utils'

declare const fn: Action<[string]> // fn: (arg_0: string) => void
```

#### [`Predicate`](https://srhenry.github.io/type-utils/types/Predicate.html)

It represents a predicate function type.
It has one type parameter: a tuple representing the function parameters type.

```typescript
import type { Predicate } from '@srhenry/type-utils'

declare const fn: Predicate<[any]> // fn: (arg_0: any) => boolean
```

#### [`Result`](https://srhenry.github.io/type-utils/types/Result.html)

It represents an result type tuple.
It has two type parameters: the first is the success type, and the second is the failure type (optional, default `Error`).

```typescript
import type { Result } from '@srhenry/type-utils'

declare const res1: Result<number> // res1: [null, number] | [Error, null]
declare const res2: Result<string, TypeError> // res2: [null, string] | [TypeError, null]
```

##### `ok(value)` / `err(error)` / `isOk(result)` / `isErr(result)`

> Since [`v0.9.0`](https://github.com/SrHenry/type-utils/releases/tag/v0.9.0)

Result helpers shipped alongside the tuple type. `ok`/`err` construct results; `isOk`/`isErr` narrow them at runtime (with strict shape validation — `isOk`/`isErr` throw `TypeError` for malformed tuples, non-Error error slots, or violation of mutual exclusivity).

```typescript
import { ok, err, isOk, isErr, string } from '@srhenry/type-utils'

const r = ok(42) // [null, 42]
const e = err(new Error('boom')) // [Error('boom'), null]

const validate = string().min(3).validator(false)
const result = validate('ab')
if (isErr(result)) {
    // result[0] is ValidationErrors
    console.error(result[0].message)
}
```

#### [`AsyncResult`](https://srhenry.github.io/type-utils/types/AsyncResult.html)

It represents an asynchronous result type tuple.
It has two type parameters: the first is the success type, and the second is the failure type (optional, default `Error`).

```typescript
import type { AsyncResult } from '@srhenry/type-utils'

declare const res1: AsyncResult<number> // res1: [null, number] | [Error, null]
declare const res2: AsyncResult<string, TypeError> // res2: [null, string] | [TypeError, null]
```

#### [`TupleSlice`](https://srhenry.github.io/type-utils/types/TupleSlice.html)

It slices a tuple type.
It has three type parameters: the first is the tuple type to be sliced, the second is the start index (inclusive), and the third is the end index (exclusive, optional, default to tuple length).

```typescript
import type { TupleSlice } from '@srhenry/type-utils'

declare const res1: TupleSlice<[number, string, boolean], 1> // res1: [string, boolean]
declare const res2: TupleSlice<[number, string, boolean], 1, 2> // res2: [string]
```

#### [`Param`](https://srhenry.github.io/type-utils/types/Param.html)

It extracts the type of a function parameter by its index.
It has two type parameters: the first is the function type, and the second is the parameter index.

```typescript
import type { Param } from '@srhenry/type-utils'

declare const res1: Param<(a: number, b: string) => void, 0> // res1: number
declare const res2: Param<(a: number, b: string) => void, 1> // res2: string
```

#### [`Infer`](https://srhenry.github.io/type-utils/types/Infer.html)

It infers the type from a type guard function.
It has one type parameter: the type guard function type.

```typescript
import { type Infer, array } from '@srhenry/type-utils'

declare const isArray = array()

declare const res1: Infer<(a: unknown) => a is number> // res1: number
declare const res2: Infer<(a: unknown) => a is string[]> // res2: string[]
declare const res3: Infer<typeof isArray> // res3: any[]
```

#### [`GetSchema`](https://srhenry.github.io/type-utils/types/GetSchema.html)

Maps a TypeScript type `T` to the `FluentSchema` result type you'd get from calling the corresponding schema builder function. Useful for building generic utilities that need to know the schema shape from a type.

```typescript
import type { GetSchema } from '@srhenry/type-utils'

type T1 = GetSchema<string> // FluentSchema<string, StringSchemaRules>
type T2 = GetSchema<number> // FluentSchema<number, NumberSchemaRules>
type T3 = GetSchema<boolean> // FluentSchema<boolean>
type T4 = GetSchema<string[]> // FluentSchema<string[], ArraySchemaRules>
type T5 = GetSchema<{ foo: string }> // FluentSchema<{ foo: string }>
type T6 = GetSchema<never> // never
```

#### [`Tag`](https://srhenry.github.io/type-utils/types/Tag.html)

It creates a nominal/branded type by attaching a unique tag to a base type. Useful for distinguishing types that share the same underlying structure.

```typescript
import type { Tag } from '@srhenry/type-utils'

type UserId = Tag<string, 'UserId'>
type OrderId = Tag<string, 'OrderId'>

declare function getUser(id: UserId): void
declare function getOrder(id: OrderId): void

const userId = 'abc' as UserId
getUser(userId) // ok
// getOrder(userId) // type error — UserId is not OrderId
```

It has two required type parameters: the base type and the tag name (a `PropertyKey`). An optional third parameter `Metadata` defaults to `void`.

## Experimental Features

### [Lambda](https://srhenry.github.io/type-utils/functions/Experimental.lambda.html)

This was inspired in C# Lambdas, equivalent to arrow functions in Javascript/Typescript, but this helper adds `invoke()` method to a function instance. useful to improve readability when you have a function that returns another and you wanna call 'em all in a row, using fluent pattern.

```typescript
import { Experimental } from '@srhenry/type-utils'

const { lambda } = Experimental

function builder(locales: string | string[] = 'en-US') {
    function formatter(
        options: Intl.DateTimeFormatOptions = {
            dateStyle: 'short',
            timeStyle: 'short',
        }
    ) {
        function format(date: Date | string) {
            return new Intl.DateTimeFormat(locales, options).format(new Date(date))
        }

        return lambda(format)
    }

    return lambda(formatter)
}

console.log(
    '1970-01-01T00:00 =',
    builder('en-UK').invoke({ dateStyle: 'long' }).invoke('1970-01-01')
) // 01 January 1970
```

---

### [Function/Lambda Currying](https://srhenry.github.io/type-utils/functions/Experimental.curry.html)

This does type-wisely curries a function or lambda, in two flavors: allowing or not partial param applying (default is not allowed). The process of currying a function is traditionally a techique that allows you to call the refered function passing one parameter at a time, returning another function to further apply remaining parameters, then returning whatever the original function returns after all parameters were given to curried function. In Javascript this techinque usually allows partial apply, and in that way you can pass more than one parameter at a time, and everything else remains equal to the traditional currying.

```typescript
import { Experimental } from '@srhenry/type-utils'

const { lambda, curry } = Experimental

// lets reuse earlier example:
function builder(
    locales: string | string[],
    options: Intl.DateTimeFormatOptions,
    date: Date | string
) {
    return new Intl.DateTimeFormat(locales, options).format(new Date(date))
}

const curried = curry(builder)
const curriedLambda = curry(lambda(builder))

console.log(
    curried('en-GB')({ timeStyle: 'short', timeZone: 'Etc/Greenwich' })(
        new Date('2020-05-10T22:35:08Z')
    )
) // 22:35

console.log(
    curriedLambda('en-US')
        .invoke({ dateStyle: 'short', timeStyle: 'short', timeZone: 'America/New_York' })
        .invoke(new Date('2020-05-10T22:35:08Z'))
) // (EDT) 5/10/20, 6:35 PM
```

---

### [Pipelines/Pipes](https://srhenry.github.io/type-utils/functions/Experimental.pipe.html)

This is a fluent API to create sync/async function pipelines. Inspired in FP pipe operator while it does not comes to Javascript/Typescript yet. It allows only single param functions, piping the return as the parameter to the next function in pipeline.

> **Breaking changes** (experimental API):
>
> - `inject()` has been removed — use `callWith()` for reverse-apply or a plain transform `() => value` for value replacement
> - `.pipe(enpipe(value))` as reverse-apply is no longer idiomatic — use `.pipe(callWith(value))` instead
> - `.pipe(fn => fn(value))` lambda pattern is replaced by `.pipe(callWith(value))`
> - `.pipe(enpipe(fn, ...args))` is replaced by `.pipe(apply(fn, ...args))`
> - `GetPipeline<T>` type has been removed — use `Pipe<T>` instead
> - `PipelineBox` and `AsyncPipelineBox` are now standalone classes (not decorator-based)
> - `AsyncPipelineBox` no longer has `.catch()` — use `.depipe().catch()` on the promise

#### `pipe(value)` / `createPipeline(fn?)`

Creates a `PipelineBox<T>` (sync) or `AsyncPipelineBox<T>` (async) from a value or function:

```typescript
import { Experimental } from '@srhenry/type-utils'

const { pipe } = Experimental

const result = pipe('hello')
    .pipe(s => s.toUpperCase())
    .pipe(s => s.split(''))
    .depipe() // ['H', 'E', 'L', 'L', 'O']
```

When a `Promise` is passed, the pipeline becomes async:

```typescript
const result = await pipe(Promise.resolve(42))
    .pipe(n => n * 2)
    .depipe() // 84
```

#### `.pipe(transform)`

Applies a transform function to the boxed value. If the transform returns a `Promise`, the pipeline auto-promotes to `AsyncPipelineBox`:

```typescript
const result = pipe(5)
    .pipe(n => n * 10) // PipelineBox<number>
    .pipe(n => Promise.resolve(n + 1)) // AsyncPipelineBox<number>
    .depipe() // Promise<51>
```

#### `.pipe(callWith(...args))`

Reverse-apply: calls the boxed function with the given arguments. Replaces the `fn => fn(value)` lambda pattern:

```typescript
import { Experimental } from '@srhenry/type-utils'

const { pipe, callWith } = Experimental

const greet = (name: string) => `Hello, ${name}!`

const result = pipe(greet).pipe(callWith('World')).depipe() // 'Hello, World!'
```

With multi-arg functions:

```typescript
const add = (a: number, b: number) => a + b

const result = pipe(add).pipe(callWith(3, 4)).depipe() // 7
```

#### `.pipe(apply(fn, ...args))`

Partial application: curries `fn` with the given args, returning a transform that applies the next incoming value to the remaining parameters:

```typescript
import { Experimental } from '@srhenry/type-utils'

const { pipe, apply } = Experimental

const multiply = (a: number, b: number) => a * b

const result = pipe(5)
    .pipe(apply(multiply, 3)) // applies 3 as first arg, incoming 5 as second
    .depipe() // 15
```

#### `tap(fn, options?)` / `tapAsync(fn, options?)`

Side-effect factories that pass the value through unchanged. Errors are swallowed by default (`swallow: true`). Use `.catch(handler)` to route errors:

```typescript
const { pipe, tap } = Experimental

const result = pipe('hello')
    .pipe(tap(v => console.log(v)))
    .pipe(
        tap(
            () => {
                throw new Error('boom')
            },
            { catch: e => console.error(e) }
        )
    )
    .pipe(s => s.toUpperCase())
    .depipe() // 'HELLO'
```

Fluent `.tap()` / `.tapAsync()` are also available directly on the box:

```typescript
const result = pipe('hello')
    .tap(v => console.log(v))
    .pipe(s => s.toUpperCase())
    .depipe()
```

#### `enpipe(value)` / `enpipe(fn, ...args)`

> **Deprecated** since v0.8.0 — use [`callWith()`](#pipecallwithargs) and [`apply()`](#pipeapplyfn-args) instead for clearer, more type-safe transforms.

Creates a dual-callable `Pipe<T>` — works as both a standalone chainable and a `.pipe()` transform. When used in a pipeline, the boxed function is called with the incoming value (reverse-apply). When called standalone, it returns its boxed value:

```typescript
import { Experimental } from '@srhenry/type-utils'

const { enpipe, callWith } = Experimental

const p = enpipe('hello')
p.depipe() // 'hello'
p('unused') // 'hello' (callable)
p.pipe(s => s.toUpperCase()).depipe() // 'HELLO'
```

With partial application:

```typescript
const curried = enpipe(addUserFactory, db) // curries first arg
curried.depipe() // the curried function
```

#### Realistic async pipeline example

```typescript
import { Experimental } from '@srhenry/type-utils'

const { pipe, callWith, apply, tap } = Experimental

const addUserFactory = (db: Record<string, Record<string, any>[]>) => (user: Record<string, any>) =>
    new Promise<string>(resolve => {
        setTimeout(() => {
            const id = uuid()
            db['users'] ??= []
            db['users']?.push({ id, ...user })
            resolve(id)
        }, 200)
    })
const addPostFactory =
    (db: Record<string, Record<string, any>[]>) => (user_id: string, post: Record<string, any>) =>
        new Promise<boolean>(resolve => {
            setTimeout(() => {
                db['posts'] ??= []
                db['posts']?.push({ user_id, ...post })
                resolve(true)
            }, 300)
        })

const db = {
    users: [] as Record<string, any>[],
    posts: [] as Record<string, any>[],
} as Record<string, Record<string, any>[]>

const addPostCurried = (post: Record<string, any>) => (id: string) =>
    pipe(addPostFactory).pipe(callWith(db)).pipe(callWith(id, post)).depipe()

const result = await pipe(addUserFactory)
    .pipe(callWith(db))
    .pipe(callWith({ name: 'Marcus', email: 'example@email.com' }))
    .pipeAsync(
        addPostCurried({
            title: 'Hello World',
            content: 'Lorem ipsum dolor sit amet',
        })
    )
    .pipeAsync(() => {
        if (db['users']!.length === 0 || db['posts']!.length === 0) return false
        db['replies'] = []
        return true
    })
    .depipe() // true | false
```

---

### [Switch Expression](https://srhenry.github.io/type-utils/functions/Experimental._switch.html)

> [@deprecated](https://srhenry.github.io/type-utils/functions/Experimental._switch.html) since 0.6.2.
>
> Use the new [`match()`](#match) factory instead.

This helper enables you to build switch expressions as it is not available in Javascript vanilla. Each branch allows you to define the matchers or values ahead of time with literal values or inline expressions, or define with callbacks to customize handling of each branch, making it a powerful way to describe a complex switch without _if-else-if_ language syntax. It defines a lambda as the switch runner, so you can define and run it in the row with more readability.

#### [Reusable switcher](https://srhenry.github.io/type-utils/functions/Experimental._switch.html#switch)

```typescript
const switcher = $switch()
    .case(4, 'four')
    .case(3, 'three')
    .case(2, 'two')
    .case(1, 'one')
    .default('none of the above') // it does not run yet

console.log(switcher.invoke(1)) // one
console.log(switcher.invoke(3)) // three
console.log(switcher.invoke(10)) // none of the above
```

#### [Stored switcher](https://srhenry.github.io/type-utils/functions/Experimental._switch.html#switch-1)

```typescript
const switcher = $switch(5)
    .case(4, 'four')
    .case(3, 'three')
    .case(2, 'two')
    .case(1, 'one')
    .default('none of the above') // it does not run yet

console.log(switcher()) // none of the above
console.log(switcher.invoke()) // none of the above
console.log(switcher.invoke(1)) // none of the above
console.log(switcher(3)) // none of the above
```

#### [more complex matching logic / runtime branch evaluation](https://srhenry.github.io/type-utils/functions/Experimental._switch.html)

```typescript
const switcher = $switch<number>()
    .case(
        n => n % 2 === 0,
        () => Math.floor(Math.random() * 10_000) + 1
    )
    .default(n => n ** n)

console.log(switcher(1)) // 1 (1^1)
console.log(switcher(2)) // random number between 1-10000
console.log(switcher(3)) // 27 (3^3)
console.log(switcher(4)) // random number between 1-10000
console.log(switcher(5)) // 3125 (5^5)
console.log(switcher(6)) // random number between 1-10000
console.log(switcher(7)) // 823543 (7^7)
```
