import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";
import {lighten} from "@mui/material/styles";

const MuiButton: Components<Theme>['MuiButton'] =
{
    // defaultProps:
    // {
    //     disableRipple: true
    // },
    styleOverrides:
    {
        root: ({ theme, ownerState }) =>
        ({
            borderRadius: theme.spacing(999),
            fontWeight: theme.typography.fontWeightBold,
            padding: theme.spacing(1, 2),

            '&:hover':
            {
                background: 'transparent',
                ...(theme.palette.mode === 'dark' ?
                {
                    textShadow: `0 0 3px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main }`,
                    color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.3)
                }: {})
            },
            '&:active':
            {
                background: 'transparent',
                ...(theme.palette.mode === 'dark' ?
                {
                    textShadow: `0 0 5px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main }`,
                    color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.5)
                }: {})
            },
        }),
        text: ({ theme }) =>
        ({
            '&:hover':
            {
                boxShadow: shadow(theme, 1, true),
            },
            '&:active':
            {
                boxShadow:   shadow(theme, 3, true),
            },
        }),
        contained: ({ theme, ownerState }) =>
        ({
            boxShadow: shadow(theme, 5),
            background: 'transparent',
            color: theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main,

            '&:hover':
            {
                boxShadow: shadow(theme, 3),
            },
            '&:active':
            {
                boxShadow: shadow(theme, 1),
            },
        }),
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