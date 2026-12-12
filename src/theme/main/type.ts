import {type PaletteMode, type PaletteOptions, type SimplePaletteColorOptions} from '@mui/material/styles';

export interface PaletteCustom extends PaletteOptions
{
    primary: SimplePaletteColorOptions
    secondary: SimplePaletteColorOptions
}
export type PaletteType = Record<PaletteMode, PaletteCustom>