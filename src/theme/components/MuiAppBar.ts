import {type Components, type Theme} from "@mui/material";
import {shadow as dark} from "../colors/dark.ts";
import {shadow as light} from "../colors/light.ts";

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
            boxShadow:   theme.palette.mode === 'dark'
            ? `10px 10px 20px ${ dark.shadow }, -10px -10px 20px ${ dark.highlight }`
            : `10px 10px 20px ${ light.shadow }, -10px -10px 20px ${ light.highlight }`,
        }),


    }
}

export default MuiAppBar