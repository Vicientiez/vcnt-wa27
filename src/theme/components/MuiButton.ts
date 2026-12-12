import { type Components, type Theme } from "@mui/material";
import { shadow as dark } from '../colors/dark'
import { shadow as light } from '../colors/light'

const MuiButton: Components<Theme>['MuiButton'] =
{
    defaultProps:
    {
        disableRipple: true
    },
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            borderRadius: theme.spacing(999),
            boxShadow:   theme.palette.mode === 'dark'
                ? `5px 5px 10px ${ dark.shadow }, -5px -5px 10px ${ dark.highlight }, 5px 5px 10px ${ dark.shadow }00 inset, -5px -5px 10px ${ dark.highlight }00 inset`
                : `5px 5px 10px ${ light.shadow }, -5px -5px 10px ${ light.highlight }, 5px 5px 10px ${ light.shadow }00 inset, -5px -5px 10px ${ light.highlight }00 inset`,
            fontWeight: theme.typography.fontWeightBold,
            '&:hover':
            {
                boxShadow: theme.palette.mode === 'dark'
                    ? `3px 3px 6px ${ dark.shadow }, -3px -3px 6px ${ dark.highlight }, 3px 3px 6px ${ dark.shadow }00 inset, -3px -3px 6px ${ dark.highlight }00 inset`
                    : `3px 3px 6px ${ light.shadow }, -3px -3px 6px ${ light.highlight }, 3px 3px 6px ${ light.shadow }00 inset, -3px -3px 6px ${ light.highlight }00 inset`,
            },
            '&:active':
            {
                boxShadow: theme.palette.mode === 'dark'
                    ? `3px 3px 6px ${ dark.shadow }00, -3px -3px 6px ${ dark.highlight }00, 3px 3px 6px ${ dark.shadow } inset, -3px -3px 6px ${ dark.highlight } inset`
                    : `3px 3px 6px ${ light.shadow }00, -3px -3px 6px ${ light.highlight }00, 3px 3px 6px ${ light.shadow } inset, -3px -3px 6px ${ light.highlight } inset`,
            },
        }),
        // text: ({ ownerState, theme }) =>
        //     ({
        //         color: theme.palette.grey[50],
        //         backgroundColor: 'transparent',
        //         border: `1px solid transparent`,
        //
        //         '&:hover':
        //             {
        //                 backgroundColor: alpha(theme.palette[ownerState.color]?.main, 0.3),
        //             },
        //     }),
        // contained: ({ ownerState, theme }) =>
        //     ({
        //         color: theme.palette.grey[50],
        //         border: `1px solid transparent`,
        //         backgroundColor: alpha(theme.palette[ownerState.color]?.main, 0.5),
        //         '&:hover':
        //             {
        //                 backgroundColor: alpha(theme.palette[ownerState.color]?.main, 0.8),
        //             },
        //     }),
        // outlined: ({ ownerState, theme }) =>
        //     ({
        //         borderColor: alpha(theme.palette.grey[50], 0.1),
        //         color: theme.palette.grey[50],
        //         backgroundColor: alpha(theme.palette.grey[50], 0.3),
        //
        //         '&:hover':
        //             {
        //                 backgroundColor: alpha(lighten(theme.palette[ownerState.color]?.main, 0.3), 0.3),
        //                 borderColor: alpha(theme.palette.grey[50], 0.3),
        //             },
        //     })
    }
}

export default MuiButton