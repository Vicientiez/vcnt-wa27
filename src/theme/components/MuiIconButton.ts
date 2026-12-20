import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";
import {svgIconClasses} from "@mui/material/SvgIcon";
import {lighten} from "@mui/material/styles";

const MuiIconButton: Components<Theme>['MuiIconButton'] =
{
    styleOverrides:
    {
        root: ({ theme, ownerState }) =>
        ({
            borderRadius: theme.spacing(999),
            boxShadow:   shadow(theme, 5),
            transition: theme.transitions.create(['box-shadow'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),

            [`& .${ svgIconClasses.root }`]:
            {
                transition: theme.transitions.create(['filter', 'color'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
                color: theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main,
            },

            '&:hover':
            {
                boxShadow:   shadow(theme, 3),
                background: 'transparent',
                ...(theme.palette.mode === 'dark' ?
                {
                    [`& .${ svgIconClasses.root }`]:
                    {
                        filter: `drop-shadow(0 0 3px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main })`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.3)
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
                        filter: `drop-shadow(0 0 5px ${ theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main })`,
                        color: lighten(theme.palette[(ownerState.color ? ownerState.color : 'primary') as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'].main, 0.5)
                    }
                }: {})
            },
        }),
    }
}

export default MuiIconButton