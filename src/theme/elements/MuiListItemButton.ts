import {type Components, type Theme} from "@mui/material";
import {listItemIconClasses} from "@mui/material/ListItemIcon";
import {listItemTextClasses} from "@mui/material/ListItemText";
import {listItemButtonClasses} from "@mui/material/ListItemButton";

import { touchRippleClasses } from '@mui/material/ButtonBase'

import {shadow} from "../main";
import {lighten} from "@mui/material/styles";

const MuiListItemButton: Components<Theme>['MuiListItemButton'] =
{
    styleOverrides:
    {
        root: ({ theme, ownerState }) =>
        ({
            transition: theme.transitions.create(['box-shadow'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
            background: 'transparent',
            borderRadius: theme.spacing(3),

            [`& .${ listItemIconClasses.root }`]:
            {
                transition: theme.transitions.create(['filter', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                color: theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main,
                width: 40,
            },

            [`& .${ listItemTextClasses.primary }`]:
            {
                color: theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main,
                transition: theme.transitions.create(['text-shadow', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                fontWeight: theme.typography.fontWeightBold,
            },

            [`& .${touchRippleClasses.child}`]:
            {
                backgroundColor: `${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main } !important`
            },

            '&:hover':
            {
                background: 'transparent',
                boxShadow: shadow(theme, 2, true),
                ...(theme.palette.mode === 'dark' ?
                {
                    [`& .${ listItemTextClasses.primary }`]:
                    {
                        textShadow: `0 0 3px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main }`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.3)
                    },
                    [`& .${ listItemIconClasses.root }`]:
                    {
                        filter: `drop-shadow(0 0 3px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main })`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.3)
                    },
                }: {})
            },
            '&:active':
            {
                background: 'transparent',
                ...(theme.palette.mode === 'dark' ?
                {
                    [`& .${ listItemTextClasses.primary }`]:
                    {
                        textShadow: `0 0 5px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main }`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.5)
                    },
                    [`& .${ listItemIconClasses.root }`]:
                    {
                        filter: `drop-shadow(0 0 5px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main })`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.5)
                    },
                }: {})
            },

            [`&.${ listItemButtonClasses.selected }`]:
            {
                background: 'transparent',
                boxShadow: shadow(theme, 5, true),

                '&:hover':
                {
                    background: 'transparent',
                },
            }
        }),
    }
}

export default MuiListItemButton