import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";

const MuiPaper: Components<Theme>['MuiPaper'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            borderRadius: theme.spacing(2),
            boxShadow:   shadow(theme, 5),
            background: theme.palette.background.default,
        }),
    }
}

export default MuiPaper