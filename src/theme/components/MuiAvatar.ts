import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";

const MuiAvatar: Components<Theme>['MuiAvatar'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            boxShadow: `${ shadow(theme, 2) }, ${ shadow(theme, 2, true) }`,
            border: `${ theme.spacing(0.3) } solid ${ theme.palette.background.default }`,
            boxSizing: 'border-box',
            background: theme.palette.background.default,
            color: theme.palette.text.primary
        }),
    }
}

export default MuiAvatar