import {type LabelType, PropertyTypeArray, type TimerType} from "../../main/structure/DataType.ts";

export const PropertyTypeValues = ['name', 'mail', 'role', ...PropertyTypeArray] as const
export type PropertyType = typeof PropertyTypeValues[number]

export interface DataType extends TimerType
{
    id: string
    image: string
    name: string
}

export interface KeyType extends LabelType
{
    key: PropertyType
}