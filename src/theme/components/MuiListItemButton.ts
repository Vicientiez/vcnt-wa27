import {type Components, type Theme} from "@mui/material";
import {listItemIconClasses} from "@mui/material/ListItemIcon";
import {listItemTextClasses} from "@mui/material/ListItemText";

import {shadow} from "../main";
import {darken, lighten} from "@mui/material/styles";

const MuiListItemButton: Components<Theme>['MuiListItemButton'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            transition: theme.transitions.create(['box-shadow'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
            background: 'transparent',
            borderRadius: theme.spacing(3),

            [`& .${ listItemIconClasses.root }`]:
            {
                transition: theme.transitions.create(['filter', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                color: theme.palette.primary.main,
                width: 40,
            },

            [`& .${ listItemTextClasses.primary }`]:
            {
                transition: theme.transitions.create(['text-shadow', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                fontWeight: theme.typography.fontWeightBold,
            },


            '&:hover':
            {
                background: 'transparent',
                boxShadow: shadow(theme, 2, true),

                [`& .${ listItemTextClasses.primary }`]:
                {
                    textShadow: `0 0 10px ${ theme.palette.primary.main }`,
                    color: theme.palette.mode === 'dark' ? lighten(theme.palette.primary.main, 0.3) : darken(theme.palette.primary.main, 0.3),
                },
                [`& .${ listItemIconClasses.root }`]:
                {
                    filter: `drop-shadow(0 0 10px ${ theme.palette.primary.main })`,
                    color: theme.palette.mode === 'dark' ? lighten(theme.palette.primary.main, 0.3) : darken(theme.palette.primary.main, 0.3),
                },

            },
            '&:active':
            {
                background: 'transparent',

                [`& .${ listItemTextClasses.primary }`]:
                {
                    textShadow: `0 0 15px ${ theme.palette.primary.main }`,
                    color: theme.palette.mode === 'dark' ? lighten(theme.palette.primary.main, 0.5) : darken(theme.palette.primary.main, 0.5),
                },
                [`& .${ listItemIconClasses.root }`]:
                {
                    filter: `drop-shadow(0 0 15px ${ theme.palette.primary.main })`,
                    color: theme.palette.mode === 'dark' ? lighten(theme.palette.primary.main, 0.5) : darken(theme.palette.primary.main, 0.5),
                },
            },

            '&.Mui-selected':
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