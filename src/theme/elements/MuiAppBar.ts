import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";

const MuiAppBar: Components<Theme>['MuiAppBar'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            margin: theme.spacing(2),
            borderRadius: theme.spacing(2),
            width: `calc(100% - ${theme.spacing(4)})`,
            background: theme.palette.background.default,
            boxShadow:   shadow(theme, 5)
        }),
    }
}

export default MuiAppBar