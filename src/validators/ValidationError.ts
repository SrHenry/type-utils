import type { TypeGuard } from '../TypeGuards/types/index.ts'

import { TypeGuardError } from '../TypeGuards/TypeErrors.ts'
import { getValidatorMessageFormator } from '../TypeGuards/helpers/getValidatorMessageFormator.ts'
import { setValidatorMessageFormator } from '../TypeGuards/helpers/setValidatorMessageFormator.ts'
import { NonEnumerableProperty } from '../helpers/decorators/stage-2/index.ts'

export type ValidationArgs<
    Value,
    Schema,
    Name extends string = string,
    Parent = unknown,
    Context extends object | null = null,
> = {
    value: Value
    schema: TypeGuard<Schema>
    message: string
    name?: Name
    parent?: Parent
    context?: Context
}

const defaultMessageFormator = (path: string, message: string) => `[${path}] - ${message}`

export class ValidationError<
    Value = unknown,
    Schema = unknown,
    Path extends string = string,
    Parent = unknown,
    Context extends object = any,
> extends TypeGuardError<Value, TypeGuard<Schema>> {
    @NonEnumerableProperty()
    private readonly Path?: Path

    @NonEnumerableProperty()
    private readonly Parent?: Parent

    public readonly context: Context | null = null

    constructor({
        message,
        schema,
        value,
        name,
        parent,
        context,
    }: ValidationArgs<Value, Schema, Path, Parent, Context>) {
        super(message, value, schema)

        this.Path = name
        this.Parent = parent

        if (context) this.context = context

        setValidatorMessageFormator(defaultMessageFormator, this)
    }

    public get path(): Path | undefined {
        return this.Path
    }

    public get parent(): Parent | undefined {
        return this.Parent
    }

    public override toJSON() {
        return {
            ...super.toJSON(),

            path: this.path,
            parent: this.parent,
        }
    }

    public override toString() {
        const format = getValidatorMessageFormator(this) ?? defaultMessageFormator

        return format(this.path ?? '$', this.message)
    }

    public toPrimitive(hint: TypeOfTag) {
        if (hint === 'string') return this.toString()

        return
    }
}

export default ValidationError
