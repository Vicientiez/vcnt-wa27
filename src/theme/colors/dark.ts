import { darken, emphasize, lighten } from '@mui/material/styles'
import type {PaletteCustom} from "../main/type.ts";

const color =
{
    primary     : '#9239f1',
    secondary     : '#bd34d2',
    success     : '#1BB761',
    warning     : '#EF9713',
    error     : '#EC216D',
    info     : '#39A6E1',
}

const palette: PaletteCustom =
{
    mode : 'dark',
    primary     :
    {
        main         : color.primary,
        light        : lighten(color.primary, 0.1),
        dark         : darken(color.primary, 0.1),
        contrastText : emphasize(color.primary, 0.7),
    },
    secondary   :
    {
        main         : color.secondary,
        light        : lighten(color.secondary, 0.1),
        dark         : darken(color.secondary, 0.1),
        contrastText : emphasize(color.secondary, 0.7),
    },
    success     :
    {
        main         : color.success,
        light        : lighten(color.success, 0.1),
        dark         : darken(color.success, 0.1),
        contrastText : emphasize(color.success, 0.7),
    },
    warning     :
    {
        main         : color.warning,
        light        : lighten(color.warning, 0.1),
        dark         : darken(color.warning, 0.1),
        contrastText : emphasize(color.warning, 0.7),
    },
    error       :
    {
        main         : color.error,
        light        : lighten(color.error, 0.1),
        dark         : darken(color.error, 0.1),
        contrastText : emphasize(color.error, 0.7),
    },
    info        :
    {
        main         : color.info,
        light        : lighten(color.info, 0.1),
        dark         : darken(color.info, 0.1),
        contrastText : emphasize(color.info, 0.7),
    },
    background:
    {
        default: '#1F1F1F',
        paper: '#2D2B2F'
    },
    text:
    {
        primary: '#E0E0E0',
        secondary: '#B9AEC0'
    }
}

export const shadow = { shadow: '#0C0C0C', highlight : '#323232' }
export default palette