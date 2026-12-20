import { darken, emphasize, lighten } from '@mui/material/styles'
import type {PaletteCustom} from "../main/type.ts";


const color =
{
    primary     : '#8C0DCE',
    secondary     : '#72005F',
    success     : '#069D4A',
    warning     : '#DE8500',
    error     : '#E0115F',
    info     : '#206EC7',
}

const palette: PaletteCustom =
{
    mode : 'light',
    primary     :
    {
        main         : color.primary,
        light        : lighten(color.primary, 0.1),
        dark         : darken(color.primary, 0.1),
        contrastText : emphasize(color.primary, 0.9),
    },
    secondary   :
    {
        main         : color.secondary,
        light        : lighten(color.secondary, 0.1),
        dark         : darken(color.secondary, 0.1),
        contrastText : emphasize(color.secondary, 0.9),
    },
    success     :
    {
        main         : color.success,
        light        : lighten(color.success, 0.1),
        dark         : darken(color.success, 0.1),
        contrastText : emphasize(color.success, 0.9),
    },
    warning     :
    {
        main         : color.warning,
        light        : lighten(color.warning, 0.1),
        dark         : darken(color.warning, 0.1),
        contrastText : emphasize(color.warning, 0.9),
    },
    error       :
    {
        main         : color.error,
        light        : lighten(color.error, 0.1),
        dark         : darken(color.error, 0.1),
        contrastText : emphasize(color.error, 0.9),
    },
    info        :
    {
        main         : color.info,
        light        : lighten(color.info, 0.1),
        dark         : darken(color.info, 0.1),
        contrastText : emphasize(color.info, 0.9),
    },
    background:
    {
        default: '#E0E0E0',
        paper: '#B9AEC0'
    },
    text:
    {
        primary: '#1F1F1F',
        secondary: '#2D2B2F'
    }
}

export const shadow = { shadow: '#B3B3B3', highlight : '#FFFFFF' }
export default palette