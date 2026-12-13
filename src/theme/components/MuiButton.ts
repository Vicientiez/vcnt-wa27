import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";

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
            boxShadow:   shadow(theme, 5),
            fontWeight: theme.typography.fontWeightBold,

            '&:hover':
            {
                boxShadow:   shadow(theme, 3),
            },
            '&:active':
            {
                boxShadow:   shadow(theme, 1),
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