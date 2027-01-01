import {type Components, type Theme} from "@mui/material";

type PaletteColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | undefined

const getColor = (color: string) =>
{
    const getPaletteColor = (c?: string): PaletteColor => ['primary', 'secondary', 'success', 'warning', 'error', 'info'].includes(c || 'primary') ? c as PaletteColor : undefined
    return  getPaletteColor(color)
}

const MuiTypography: Components<Theme>['MuiTypography'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            color: theme.palette.text.primary,
            textDecoration: 'none',
            fontFamily: 'Montserrat',
        }),

        h1: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 800
        }),
        h2: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 800
        }),
        h3: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 800
        }),
        h4: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 700
        }),
        h5: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 700
        }),
        h6: ({ theme, ownerState }) =>
        ({
            color: theme.palette[getColor(ownerState.color as string) || 'primary'].main,
            fontWeight: 700
        }),
    }
}

export default MuiTypography