import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";
import {svgIconClasses} from "@mui/material/SvgIcon";
import {lighten} from "@mui/material/styles";

const MuiIconButton: Components<Theme>['MuiIconButton'] =
{
    styleOverrides:
    {
        root: ({ theme, ownerState }) =>
        {
            type PaletteColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | undefined

            const getPaletteColor = (color?: string): PaletteColor => ['primary', 'secondary', 'success', 'warning', 'error', 'info'].includes(color || 'primary') ? color as PaletteColor : undefined

            const paletteColor = getPaletteColor(ownerState.color)

            return {
                borderRadius: theme.spacing(999),
                boxShadow:   shadow(theme, 5),
                transition: theme.transitions.create(['box-shadow'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),

                [`& .${ svgIconClasses.root }`]:
                {
                    transition: theme.transitions.create(['filter', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                    color: paletteColor ? theme.palette[paletteColor].main : theme.palette.text.primary,
                },

                '&:hover':
                {
                    boxShadow:   shadow(theme, 3),
                    background: 'transparent',
                    ...(theme.palette.mode === 'dark' ?
                    {
                        [`& .${ svgIconClasses.root }`]:
                        {
                            filter: `drop-shadow(0 0 3px ${ paletteColor ? theme.palette[paletteColor].main : theme.palette.text.primary })`,
                            color: lighten(paletteColor ? theme.palette[paletteColor].main : theme.palette.text.primary, 0.3)
                        }
                    }: {})
                },
                '&:active':
                {
                    boxShadow:   shadow(theme, 1),
                    ...(theme.palette.mode === 'dark' ?
                    {
                        [`& .${ svgIconClasses.root }`]:
                        {
                            filter: `drop-shadow(0 0 5px ${paletteColor ? theme.palette[paletteColor].main : theme.palette.text.primary })`,
                            color: lighten(paletteColor ? theme.palette[paletteColor].main : theme.palette.text.primary, 0.5)
                        }
                    }: {})
                },
            }
        },
        sizeSmall:
        {
            width: 24,
            height: 24,

            '& svg':
            {
                fontSize: 20
            }
        },
    }
}

export default MuiIconButton