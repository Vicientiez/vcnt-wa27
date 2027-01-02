import type {SvgIconComponent} from "@mui/icons-material";

export interface FilterTimerType
{
    createTime: { from: number | null; to: number | null },
    updateTime: { from: number | null; to: number | null },
}
export interface TimerType
{
    createTime: number
    updateTime: number
}
export interface FilterMainType extends FilterTimerType
{
    search: string
}

export interface LabelType
{
    title?: string
    align: 'left' | 'center' | 'right'
    Icon: SvgIconComponent
}

export const PropertyTypeArray = ['createTime', 'updateTime']

